"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { featured, type FeaturedProject } from "@/data/projects";
import { Shot } from "./Art";

const bySlug = (s: string) => featured.find((f) => f.slug === s)!;

export default function Hero({ onOpen }: { onOpen: (p: FeaturedProject) => void }) {
  const deck = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  // screens open up from a stack into a flat row as you scroll
  const rot = useTransform(p, [0.2, 0.6], [32, 0]);
  const spread = useTransform(p, [0.2, 0.6], [0, 1]);
  const lx = useTransform(spread, (s) => `${-4 - s * 6}%`);
  const rx = useTransform(spread, (s) => `${4 + s * 6}%`);
  const y = useTransform(p, [0, 1], [30, -30]);
  // mouse tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 60, damping: 15 });
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 60, damping: 15 });

  const cards: [FeaturedProject, "l" | "c" | "r"][] = [
    [bySlug("ht-pos"), "l"],
    [bySlug("school-sahulat"), "c"],
    [bySlug("installment-tracker"), "r"],
  ];

  return (
    <header id="top" className="pt-28 sm:pt-32">
      <div className="px-5 sm:px-10 lg:px-16">
        <h1 className="font-display font-bold uppercase leading-[0.86] tracking-[-0.05em] text-[clamp(64px,13vw,190px)]">
          {["Software", "that"].map((w, i) => (
            <motion.span key={w} className="inline-block mr-[0.18em]" initial={{ y: "60%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
              {w}
              {i === 0 && <br />}
            </motion.span>
          ))}
          <motion.span className="inline-block text-[#ff4d2e]" initial={{ y: "60%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.28, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            works.
          </motion.span>
        </h1>
        <div className="mt-8 sm:mt-10 border-t border-white/15 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="text-[18px] sm:text-[21px] leading-[1.45] text-white/70 max-w-[620px]">
            I&apos;m a software developer in Pakistan. I design and build school ERPs, POS systems, installment software and mobile apps that people use every day.
          </p>
          <div className="sm:text-right font-display uppercase text-[13px] tracking-wider text-white/50">
            <b className="block text-white text-[44px] leading-none mb-1">{featured.length}</b>products shipped
          </div>
        </div>
      </div>

      <div
        ref={deck}
        className="relative mt-12 sm:mt-14 h-[74vw] sm:h-[38vw] max-h-[560px] [perspective:1800px] overflow-hidden sm:overflow-visible"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}
      >
        <motion.div style={{ y, rotateY: tx, rotateX: ty }} className="absolute inset-0 [transform-style:preserve-3d]">
          {cards.map(([c, pos]) => (
            <motion.button
              key={c.slug}
              onClick={() => onOpen(c)}
              aria-label={`Open ${c.name}`}
              style={{
                rotateY: rot,
                x: pos === "l" ? lx : pos === "r" ? rx : 0,
                z: pos === "c" ? 90 : 0,
              }}
              className={`group absolute top-[10%] w-[64%] sm:w-[46%] aspect-[16/10] overflow-hidden rounded-md bg-black shadow-[0_40px_80px_rgba(0,0,0,0.7)] ${
                pos === "l" ? "left-[-6%] sm:left-[4%]" : pos === "c" ? "left-[18%] sm:left-[27%] z-10" : "left-[42%] sm:left-[50%]"
              }`}
            >
              <div className={`w-full h-full transition duration-500 ${pos === "c" ? "" : "grayscale group-hover:grayscale-0"}`}>
                <Shot p={c} video={pos === "c"} />
              </div>
              <span className={`absolute left-0 bottom-0 bg-[#ff4d2e] text-black font-display font-bold uppercase text-[11px] sm:text-[14px] px-3 sm:px-4 py-1.5 sm:py-2 transition ${pos === "c" ? "" : "opacity-0 group-hover:opacity-100"}`}>
                {pos === "c" ? "School Sahulat · live" : `Open ${c.name}`}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </header>
  );
}
