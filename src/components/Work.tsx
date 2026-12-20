"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { featured, type FeaturedProject } from "@/data/projects";
import { Shot, status } from "./Art";

export default function Work({ onOpen }: { onOpen: (p: FeaturedProject) => void }) {
  const [hover, setHover] = useState<FeaturedProject | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24 });
  const sy = useSpring(y, { stiffness: 220, damping: 24 });
  return (
    <section id="work" className="px-5 sm:px-10 lg:px-16 pt-16 pb-24 sm:pt-20 sm:pb-32" onPointerMove={(e) => { x.set(e.clientX + 24); y.set(e.clientY - 110); }}>
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-none text-[clamp(44px,7vw,96px)]">Selected work</h2>
        <p className="hidden sm:block font-display uppercase text-[13px] tracking-wider text-white/40">Click a project to open it</p>
      </div>
      <ul className="mt-10 border-b border-white/15">
        {featured.map((p, i) => (
          <li key={p.slug}>
            <button
              onClick={() => onOpen(p)}
              onPointerEnter={() => setHover(p)}
              onPointerLeave={() => setHover(null)}
              className="group w-full grid grid-cols-[44px_1fr_88px] sm:grid-cols-[80px_1.2fr_1fr_170px] items-center gap-3 border-t border-white/15 py-6 sm:py-7 text-left transition-colors hover:bg-white/[0.03]"
            >
              <span className="font-display text-[#ff4d2e] text-lg">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-display font-bold text-[26px] sm:text-[36px] leading-tight tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2">{p.name}</span>
                <span className="sm:hidden block text-white/50 text-[14px] mt-1">{p.tagline}</span>
              </span>
              <span className="hidden sm:block text-[18px] text-white/80">{p.tagline}</span>
              <span className="hidden sm:block text-right text-white/45 text-[16px]">{status(p)}</span>
              <span className="sm:hidden w-[88px] aspect-[16/10] overflow-hidden rounded-sm bg-black"><Shot p={p} small /></span>
            </button>
          </li>
        ))}
      </ul>
      {/* floating preview that follows the cursor on desktop */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.85, rotate: hover ? -3 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block w-[360px] aspect-[16/10] overflow-hidden rounded-md shadow-[0_30px_60px_rgba(0,0,0,0.6)] bg-black"
      >
        {hover && <Shot p={hover} />}
      </motion.div>
    </section>
  );
}
