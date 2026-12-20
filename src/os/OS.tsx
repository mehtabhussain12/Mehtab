"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { featured } from "@/data/projects";
import { allApps, metaOf, projectApps, systemApps, type AppMeta } from "./registry";
import type { AppId, WinState } from "./types";
import Window from "./Window";
import ProjectApp from "./apps/ProjectApp";
import AboutApp from "./apps/AboutApp";
import TerminalApp from "./apps/TerminalApp";
import ArchiveApp from "./apps/ArchiveApp";
import SkillsApp from "./apps/SkillsApp";
import ContactApp from "./apps/ContactApp";

const TASKBAR = 56;

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const fmtTime = (d: Date) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const fmtDate = (d: Date) => d.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });

function AppIcon({ app, size = 56, onOpen, light }: { app: AppMeta; size?: number; onOpen: () => void; light?: boolean }) {
  return (
    <button onClick={onOpen} className="group flex flex-col items-center gap-1.5 w-[92px] p-1.5 rounded-lg hover:bg-white/10 focus-visible:bg-white/15 outline-none">
      <span
        className="grid place-items-center rounded-[14px] text-white text-[17px] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.45)] transition-transform group-hover:-translate-y-0.5 group-active:scale-95"
        style={{ width: size, height: size, background: app.color }}
      >
        {app.icon}
      </span>
      <span className={`text-[12px] leading-tight text-center line-clamp-2 ${light ? "text-[#1b1b1b]" : "text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]"}`}>{app.label}</span>
    </button>
  );
}

function Boot({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1300);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-[9999] bg-[#0f1a17] grid place-items-center">
      <div className="flex flex-col items-center gap-6">
        <motion.div initial={{ rotateY: -90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.6 }} style={{ transformPerspective: 600 }} className="w-20 h-20 rounded-2xl bg-white text-[#1d3630] grid place-items-center text-3xl font-extrabold tracking-tight">
          MH
        </motion.div>
        <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.1, ease: "easeInOut" }} className="h-full bg-white/80" />
        </div>
        <p className="font-mono text-[12px] text-white/40">starting Mehtab OS</p>
      </div>
    </motion.div>
  );
}

export default function OS() {
  const [wins, setWins] = useState<WinState[]>([]);
  const [top, setTop] = useState(10);
  const [size, setSize] = useState({ w: 1280, h: 800 });
  const [ready, setReady] = useState(false);
  const [booting, setBooting] = useState(false);
  const [start, setStart] = useState(false);
  const now = useClock();
  const mobile = size.w < 768;
  const desk = { w: size.w, h: size.h - (mobile ? 0 : TASKBAR) };

  // parallax wallpaper
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const wallX = useTransform(sx, (v) => v * -18);
  const wallY = useTransform(sy, (v) => v * -12);
  const markX = useTransform(sx, (v) => v * -40);
  const markY = useTransform(sy, (v) => v * -26);
  const iconX = useTransform(sx, (v) => v * 6);
  const iconY = useTransform(sy, (v) => v * 4);

  const zRef = useRef(10);
  const nextZ = () => {
    zRef.current += 1;
    setTop(zRef.current);
    return zRef.current;
  };

  const open = useCallback(
    (id: AppId) => {
      setStart(false);
      setWins((ws) => {
        const z = nextZ();
        const ex = ws.find((w) => w.id === id);
        if (ex) return ws.map((w) => (w.id === id ? { ...w, min: false, z } : w));
        const m = metaOf(id);
        const n = ws.length;
        const w = Math.min(m.w, desk.w - 140);
        const h = Math.min(m.h, desk.h - 40);
        const x = Math.max(8, Math.min(250 + ((n * 36) % 240), desk.w - w - 8));
        const y = Math.max(8, Math.min(24 + ((n * 30) % 180), desk.h - h - 8));
        return [...ws, { id, x, y, w, h, z, min: false, max: false }];
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [desk.w, desk.h],
  );

  const patch = (id: AppId, p: Partial<WinState>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)));
  const close = (id: AppId) => setWins((ws) => ws.filter((w) => w.id !== id));
  const focus = (id: AppId) => {
    const w = wins.find((x) => x.id === id);
    if (w && w.z !== top) patch(id, { z: nextZ() });
  };

  // size + first layout
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    const seen = sessionStorage.getItem("mh-booted");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduce) setBooting(true);
    sessionStorage.setItem("mh-booted", "1");
    setReady(true);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!ready || mobile) return;
    const W = window.innerWidth;
    const H = window.innerHeight - TASKBAR;
    const left = 232; // keep the first two icon columns visible
    const aw = Math.min(460, Math.max(380, W * 0.3));
    const pw = Math.max(520, Math.min(800, W - left - aw - 24));
    const ph = Math.min(600, H - 60);
    const layout: WinState[] = [
      { id: "p:school-sahulat", x: left, y: 24, w: pw, h: ph, z: 11, min: false, max: false },
      { id: "about", x: W - aw - 24, y: 48, w: aw, h: Math.min(470, H - 100), z: 12, min: false, max: false },
      { id: "terminal", x: Math.min(W - 640, left + pw * 0.45), y: Math.max(300, H - 380), w: Math.min(620, W - left - 20), h: 340, z: 13, min: false, max: false },
    ];
    zRef.current = 13;
    setTop(13);
    setWins(layout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (start) return setStart(false);
      const act = [...wins].filter((w) => !w.min).sort((a, b) => b.z - a.z)[0];
      if (act) close(act.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wins, start]);

  const render = (id: AppId) => {
    if (id.startsWith("p:")) {
      const p = featured.find((f) => `p:${f.slug}` === id);
      return p ? <ProjectApp p={p} /> : null;
    }
    switch (id) {
      case "about":
        return <AboutApp open={open} />;
      case "terminal":
        return <TerminalApp open={open} />;
      case "archive":
        return <ArchiveApp />;
      case "skills":
        return <SkillsApp />;
      case "contact":
        return <ContactApp />;
    }
  };

  const visible = wins.filter((w) => !w.min);
  const activeId = visible.length ? [...visible].sort((a, b) => b.z - a.z)[0].id : null;

  return (
    <div
      className="fixed inset-0 overflow-hidden select-none bg-[#1d3630]"
      onPointerMove={(e) => {
        if (mobile) return;
        mx.set(e.clientX / size.w - 0.5);
        my.set(e.clientY / size.h - 0.5);
      }}
    >
      {/* wallpaper */}
      <motion.div style={{ x: wallX, y: wallY }} className="absolute -inset-10 bg-[linear-gradient(160deg,#3f7464_0%,#28493f_50%,#18302a_100%)]" />
      <motion.div aria-hidden style={{ x: markX, y: markY }} className="absolute right-[4vw] bottom-[6vh] font-extrabold tracking-[-0.06em] leading-none text-white/[0.05] text-[34vw] md:text-[26vw] pointer-events-none">
        MH
      </motion.div>

      {/* desktop */}
      {!mobile && (
        <motion.div style={{ x: iconX, y: iconY, height: desk.h }} className="absolute left-3 top-0 py-4 grid grid-flow-col auto-cols-max gap-x-1 gap-y-1 content-start" >
          <div className="grid gap-1 content-start" style={{ gridTemplateRows: `repeat(${Math.max(4, Math.floor((desk.h - 32) / 104))}, auto)`, gridAutoFlow: "column" }}>
            {allApps.map((a) => <AppIcon key={a.id} app={a} onOpen={() => open(a.id)} />)}
          </div>
        </motion.div>
      )}

      {/* phone home screen */}
      {mobile && (
        <div className="absolute inset-0 overflow-y-auto pb-28">
          <div className="px-5 pt-5 flex justify-between text-white/80 text-[13px] font-semibold">
            <span>{now ? fmtTime(now) : ""}</span>
            <span>Mehtab OS</span>
          </div>
          <div className="mx-4 mt-5 rounded-2xl bg-white/90 backdrop-blur p-5 text-[#1b1b1b]">
            <p className="text-[12px] font-mono uppercase tracking-wider text-black/45">Software developer · Pakistan</p>
            <h1 className="mt-2 text-[28px] font-extrabold tracking-tight leading-[1.05]">Hi, I&apos;m Mehtab. I build software people use every day.</h1>
            <p className="mt-2 text-[14px] text-black/60">Tap an app to open a project.</p>
          </div>
          <p className="px-5 mt-6 mb-2 text-white/60 text-[12px] font-semibold uppercase tracking-wider">Projects</p>
          <div className="grid grid-cols-4 gap-y-3 px-2 justify-items-center">
            {projectApps.map((a) => <AppIcon key={a.id} app={a} size={58} onOpen={() => open(a.id)} />)}
          </div>
          <p className="px-5 mt-5 mb-2 text-white/60 text-[12px] font-semibold uppercase tracking-wider">More</p>
          <div className="grid grid-cols-4 gap-y-3 px-2 justify-items-center">
            {systemApps.map((a) => <AppIcon key={a.id} app={a} size={58} onOpen={() => open(a.id)} />)}
          </div>
          <div className="fixed left-3 right-3 bottom-3 rounded-[26px] bg-white/20 backdrop-blur-md py-2 flex justify-around">
            {(["contact", "terminal", "about"] as AppId[]).map((id) => {
              const a = metaOf(id);
              return (
                <button key={id} onClick={() => open(id)} aria-label={a.label} className="grid place-items-center rounded-[14px] text-white w-14 h-14" style={{ background: a.color }}>
                  {a.icon}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* windows */}
      <div className="absolute left-0 top-0" style={{ width: desk.w, height: desk.h }}>
        <AnimatePresence>
          {wins.map((w) => (
            <Window
              key={w.id}
              win={w}
              title={metaOf(w.id).title}
              active={w.id === activeId}
              mobile={mobile}
              bounds={desk}
              dark={w.id === "terminal"}
              onFocus={() => focus(w.id)}
              onClose={() => close(w.id)}
              onMin={() => patch(w.id, { min: true })}
              onMax={() => patch(w.id, { max: !w.max, z: nextZ() })}
              onMove={(x, y) => patch(w.id, { x, y })}
            >
              {render(w.id)}
            </Window>
          ))}
        </AnimatePresence>
      </div>

      {/* taskbar */}
      {!mobile && (
        <footer className="absolute left-0 right-0 bottom-0 h-14 bg-[#101c19]/90 backdrop-blur-md border-t border-white/10 flex items-center px-3 z-[5000]">
          <button onClick={() => setStart((s) => !s)} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-white ${start ? "bg-white/15" : "hover:bg-white/10"}`}>
            <span className="w-8 h-8 rounded-lg bg-white text-[#1d3630] grid place-items-center text-[13px] font-extrabold">MH</span>
            <span className="text-[14px] font-semibold">Mehtab</span>
          </button>
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            {allApps
              .filter((a) => ["terminal", "about", "contact"].includes(a.id) || wins.some((w) => w.id === a.id))
              .map((a) => {
                const w = wins.find((x) => x.id === a.id);
                return (
                  <button
                    key={a.id}
                    title={a.label}
                    onClick={() => (w && !w.min && w.id === activeId ? patch(a.id, { min: true }) : open(a.id))}
                    className={`relative w-11 h-11 grid place-items-center rounded-lg ${w?.id === activeId ? "bg-white/15" : "hover:bg-white/10"}`}
                  >
                    <span className="w-8 h-8 rounded-md grid place-items-center text-white text-[11px] [&_svg]:w-[18px] [&_svg]:h-[18px]" style={{ background: a.color }}>{a.icon}</span>
                    {w && <span className={`absolute bottom-0.5 h-[3px] rounded-full bg-white ${w.id === activeId ? "w-4" : "w-1.5 opacity-60"}`} />}
                  </button>
                );
              })}
          </div>
          <div className="ml-auto flex items-center gap-4 text-white">
            <button onClick={() => open("contact")} className="hidden lg:flex items-center gap-2 rounded-full bg-[#7bd389]/15 text-[#a8e6b4] px-3 py-1.5 text-[13px] font-semibold hover:bg-[#7bd389]/25">
              <span className="w-2 h-2 rounded-full bg-[#7bd389]" /> Open for work
            </button>
            {now && (
              <div className="text-right text-[12px] leading-tight text-white/85">
                <div>{fmtTime(now)}</div>
                <div className="text-white/55">{fmtDate(now)}</div>
              </div>
            )}
          </div>
        </footer>
      )}

      {/* start menu */}
      <AnimatePresence>
        {start && !mobile && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.18 }}
            className="absolute left-3 bottom-[64px] w-[380px] rounded-xl bg-white text-[#1b1b1b] shadow-2xl z-[6000] overflow-hidden"
          >
            <div className="p-5 border-b border-black/10">
              <p className="font-bold text-lg">Mehtab Hussain</p>
              <p className="text-sm text-black/55">Software developer, Pakistan. Open for freelance work.</p>
            </div>
            <div className="p-2 grid grid-cols-2 gap-1 max-h-[50vh] overflow-auto">
              {allApps.map((a) => (
                <button key={a.id} onClick={() => open(a.id)} className="flex items-center gap-2.5 rounded-lg p-2 hover:bg-black/[0.05] text-left">
                  <span className="w-8 h-8 shrink-0 rounded-md grid place-items-center text-white text-[11px] [&_svg]:w-[18px] [&_svg]:h-[18px]" style={{ background: a.color }}>{a.icon}</span>
                  <span className="text-[13px] truncate">{a.label}</span>
                </button>
              ))}
            </div>
            <div className="p-3 border-t border-black/10">
              <button onClick={() => open("contact")} className="w-full rounded-lg bg-[#1b1b1b] text-white py-2.5 text-sm font-semibold">Start a project with me</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {start && <div className="absolute inset-0 z-[5500]" onClick={() => setStart(false)} />}

      <AnimatePresence>{booting && <Boot onDone={() => setBooting(false)} />}</AnimatePresence>
    </div>
  );
}
