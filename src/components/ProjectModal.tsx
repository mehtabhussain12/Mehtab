"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { FeaturedProject } from "@/data/projects";
import { Shot, status } from "./Art";

export default function ProjectModal({ p, onClose }: { p: FeaturedProject | null; onClose: () => void }) {
  const [shot, setShot] = useState(0);
  useEffect(() => {
    setShot(0);
    if (!p) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [p, onClose]);
  const shots = p ? ([p.image, ...(p.gallery ?? [])].filter(Boolean) as string[]) : [];
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog"
            aria-label={p.name}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, rotateX: 8, opacity: 0 }}
            animate={{ y: 0, rotateX: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            style={{ transformPerspective: 1200 }}
            className="w-full sm:max-w-5xl max-h-[92vh] overflow-auto bg-[#111] border border-white/10 sm:rounded-lg"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 h-12 bg-[#111]/95 border-b border-white/10 text-[13px] uppercase tracking-wider font-display">
              <span className="text-white/60">{p.live ? p.live.replace("https://", "") : p.name}</span>
              <button onClick={onClose} className="text-white/70 hover:text-[#ff4d2e]">Close ✕</button>
            </div>
            <div className="aspect-[16/9] max-h-[55vh] w-full bg-black overflow-hidden">
              {shot === 0 ? <Shot p={p} video /> : <img src={shots[shot]} alt="" className="w-full h-full object-cover object-top" />}
            </div>
            {shots.length > 1 && (
              <div className="flex gap-2 px-5 pt-4 overflow-x-auto">
                {shots.map((s, i) => (
                  <button key={s} onClick={() => setShot(i)} className={`shrink-0 w-28 aspect-video overflow-hidden border-2 ${shot === i ? "border-[#ff4d2e]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={s} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
            <div className="p-5 sm:p-8 grid gap-8 md:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="font-display uppercase text-[13px] tracking-wider text-[#ff4d2e]">{status(p)} · {p.tagline}</p>
                <h2 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl tracking-[-0.03em] leading-[0.95]">{p.name}</h2>
                <p className="mt-5 text-[16px] leading-relaxed text-white/70">{p.description}</p>
                <div className="mt-7">
                  {p.live ? (
                    <a href={p.live} target="_blank" rel="noreferrer" className="inline-block bg-[#ff4d2e] text-black font-display font-bold uppercase text-sm px-5 py-3 hover:bg-white">{p.liveLabel ?? "Visit"} ↗</a>
                  ) : (
                    <span className="inline-block border border-white/20 text-white/60 font-display uppercase text-sm px-5 py-3">{p.note}</span>
                  )}
                </div>
              </div>
              <div className="space-y-6 text-sm">
                <div>
                  <h3 className="font-display uppercase text-[12px] tracking-wider text-white/40 mb-3">Highlights</h3>
                  <ul className="space-y-2">{p.highlights.map((h) => <li key={h} className="border-t border-white/10 pt-2">{h}</li>)}</ul>
                </div>
                <div>
                  <h3 className="font-display uppercase text-[12px] tracking-wider text-white/40 mb-3">Built with</h3>
                  <div className="flex flex-wrap gap-1.5">{p.tech.map((t) => <span key={t} className="border border-white/15 px-2 py-1 text-[12px]">{t}</span>)}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
