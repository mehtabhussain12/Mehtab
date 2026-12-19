"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import TiltCard from "./TiltCard";

const steps = [
  { tag: "idea", text: "A school owner says: “I want fee reminders on WhatsApp.”" },
  { tag: "plan", text: "I break it down with Claude & ChatGPT: data model, edge cases, UI flow." },
  { tag: "build", text: "Cursor + Claude write the first draft. I review every line and shape it." },
  { tag: "test", text: "Real users try it the same week. Bugs found → fixed → redeployed." },
  { tag: "ship", text: "Live on web, desktop and Android. Idea to production in days, not months." },
];

const builds = [
  { title: "3D browser games", body: "Cube Island and Cube Blasters — 3D worlds that run in the browser, built with AI agents and published on itch.io.", accent: "#fb923c", icon: "🎮" },
  { title: "This portfolio", body: "WebGL scene, parallax layers and smooth scrolling — designed and coded together with Claude.", accent: "#34d399", icon: "🌀" },
  { title: "WhatsApp automation", body: "Attendance and fee alerts that reach parents automatically from School Sahulat.", accent: "#25d366", icon: "💬" },
  { title: "One codebase, 3 platforms", body: "The same React app ships to web, a Windows desktop app and Android.", accent: "#ff7849", icon: "📦" },
];

type Demo = { prompt: string; reply: string[]; preview: "cube" | "chat" | "chart" };
const demos: Demo[] = [
  {
    prompt: "make a 3D spinning logo",
    reply: ["→ creating scene…", "→ adding lights + rotation", "✓ done in 1.8s"],
    preview: "cube",
  },
  {
    prompt: "send fee reminder to parents",
    reply: ["→ finding unpaid fees…", "→ writing message in Urdu + English", "✓ 48 reminders queued"],
    preview: "chat",
  },
  {
    prompt: "build a sales dashboard",
    reply: ["→ reading sales table…", "→ grouping by month", "✓ chart ready"],
    preview: "chart",
  },
];

const Preview: React.FC<{ kind: Demo["preview"] }> = ({ kind }) => {
  if (kind === "cube")
    return (
      <div className="h-full flex items-center justify-center [perspective:500px]">
        <motion.div
          animate={{ rotateX: 360, rotateY: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          className="relative w-20 h-20 [transform-style:preserve-3d]"
        >
          {[
            "rotateY(0deg)",
            "rotateY(90deg)",
            "rotateY(180deg)",
            "rotateY(-90deg)",
            "rotateX(90deg)",
            "rotateX(-90deg)",
          ].map((t, i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center font-display font-black text-2xl text-black border border-black/20"
              style={{ transform: `${t} translateZ(40px)`, background: ["#e8c47c", "#34d399", "#ff7849", "#f2c14e", "#4ade80", "#fb923c"][i] }}
            >
              M
            </div>
          ))}
        </motion.div>
      </div>
    );
  if (kind === "chat")
    return (
      <div className="h-full flex flex-col justify-center gap-2 px-3">
        {["Assalam o Alaikum! Ahmed ki November fee pending hai.", "Shukriya, aaj jama kar dein gay 👍"].map((m, i) => (
          <motion.div
            key={m}
            initial={{ opacity: 0, x: i ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.6 }}
            className={`text-[11px] max-w-[85%] px-3 py-2 rounded-xl ${i ? "self-end bg-white/10 text-white/80" : "self-start bg-[#25d366] text-black"}`}
          >
            {m}
          </motion.div>
        ))}
      </div>
    );
  return (
    <div className="h-full flex items-end gap-2 px-4 pb-4">
      {[35, 55, 45, 70, 62, 88, 76].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: i * 0.08, type: "spring" }}
          className="flex-1 rounded-t bg-gradient-to-t from-[#34d399] to-[#ff7849]"
        />
      ))}
    </div>
  );
};

const Playground: React.FC = () => {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState(0);
  const demo = demos[active];

  useEffect(() => {
    setTyped("");
    setLines(0);
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(demo.prompt.slice(0, i));
      if (i >= demo.prompt.length) {
        clearInterval(t);
        demo.reply.forEach((_, k) => setTimeout(() => setLines(k + 1), 450 * (k + 1)));
      }
    }, 38);
    return () => clearInterval(t);
  }, [active, demo]);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <span className="text-xs font-mono text-white/50">mehtab@ai-lab ~</span>
        <span className="text-[10px] uppercase tracking-wider text-white/30">scripted demo</span>
      </div>
      <div className="grid sm:grid-cols-2">
        <div className="p-4 font-mono text-[13px] min-h-[200px]">
          <div className="text-[#e8c47c]">
            <span className="text-[#4ade80]">❯</span> <span className={lines === 0 ? "caret" : ""}>{typed}</span>
          </div>
          {demo.reply.slice(0, lines).map((l) => (
            <motion.div key={l} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={l.startsWith("✓") ? "text-[#4ade80] mt-1" : "text-white/55 mt-1"}>
              {l}
            </motion.div>
          ))}
        </div>
        <div className="border-t sm:border-t-0 sm:border-l border-white/5 h-[200px] bg-black/20">
          <AnimatePresence mode="wait">
            {lines >= demo.reply.length && (
              <motion.div key={active} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="h-full">
                <Preview kind={demo.preview} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 p-4 border-t border-white/5">
        {demos.map((d, i) => (
          <button
            key={d.prompt}
            onClick={() => setActive(i)}
            className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-colors ${i === active ? "border-[#e8c47c] text-[#e8c47c] bg-[#e8c47c]/10" : "border-white/10 text-white/50 hover:text-white/80"}`}
          >
            {d.prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

const AILab: React.FC = () => {
  const story = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: story, offset: ["start 60%", "end 70%"] });
  const [shown, setShown] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setShown(Math.max(1, Math.ceil(v * steps.length))));
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const orbY = useTransform(scrollYProgress, [0, 1], [-80, 120]);

  return (
    <div className="relative overflow-x-clip">
      <motion.div style={{ y: orbY }} className="absolute top-20 right-[-10%] w-[480px] h-[480px] rounded-full bg-[#34d399]/15 blur-[120px] pointer-events-none" />
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-[#34d399] text-sm font-medium uppercase tracking-widest mb-3 flex items-center gap-2">
            <HiSparkles /> AI Lab
          </p>
          <h2 className="section-title">
            Me <span className="text-gradient">×</span> AI = things that shouldn&apos;t be possible solo
          </h2>
          <p className="section-subtitle">
            AI doesn&apos;t replace the developer — it multiplies one. Here&apos;s how I go from an idea to a shipped product.
          </p>
        </motion.div>

        {/* Scroll-driven workflow story */}
        <div ref={story} className="relative mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-10">
          <div className="lg:sticky lg:top-28 self-start">
            <div className="glass rounded-2xl p-5 font-mono text-sm">
              <div className="flex gap-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              {steps.map((s, i) => (
                <div key={s.tag} className={`py-1 transition-all duration-500 ${i < shown ? "opacity-100" : "opacity-15 blur-[1px]"}`}>
                  <span className="text-[#4ade80]">❯ </span>
                  <span className="text-[#e8c47c]">{s.tag}</span>
                  <span className="text-white/40"> --step {i + 1}</span>
                  {i < shown && i === shown - 1 && <span className="caret" />}
                </div>
              ))}
              <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div style={{ width: lineH }} className="h-full bg-gradient-to-r from-[#e8c47c] via-[#34d399] to-[#ff7849]" />
              </div>
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-white/10" />
            <motion.div style={{ height: lineH }} className="absolute left-2 top-0 w-px bg-gradient-to-b from-[#e8c47c] via-[#34d399] to-[#ff7849]" />
            {steps.map((s, i) => (
              <motion.div
                key={s.tag}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-35% 0px -35% 0px" }}
                transition={{ duration: 0.5 }}
                className="relative mb-14 last:mb-0 min-h-[18vh]"
              >
                <span className="absolute -left-[30px] top-1 w-3 h-3 rounded-full bg-[#e8c47c] shadow-[0_0_14px_#e8c47c]" />
                <p className="text-xs font-mono uppercase tracking-widest text-[#34d399] mb-2">Step {i + 1} · {s.tag}</p>
                <p className="text-xl sm:text-2xl font-display text-[#e5e5e5] leading-snug">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Crazy builds */}
        <h3 className="mt-28 mb-8 font-display text-2xl sm:text-3xl font-bold text-[#f2f2f2]">Crazy things I&apos;ve built with AI</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {builds.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 50, rotateX: 25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <TiltCard glow={b.accent} className="rounded-2xl h-full">
                <div className="glass rounded-2xl p-6 h-full">
                  <div className="text-3xl mb-4" style={{ transform: "translateZ(40px)" }}>{b.icon}</div>
                  <h4 className="font-display text-lg font-semibold mb-2" style={{ color: b.accent }}>{b.title}</h4>
                  <p className="text-sm text-[#9a9a9a] leading-relaxed">{b.body}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Interactive playground */}
        <h3 className="mt-24 mb-3 font-display text-2xl sm:text-3xl font-bold text-[#f2f2f2]">Try the vibe</h3>
        <p className="text-[#8a8a8a] mb-8 max-w-xl">Tap a prompt to see the kind of thing I build every day, in seconds.</p>
        <Playground />
      </div>
    </div>
  );
};

export default AILab;
