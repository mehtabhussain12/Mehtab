"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { featured, type FeaturedProject } from "@/data/projects";

const school = featured.find((f) => f.slug === "school-sahulat")!;
const frames: { src: string; caption: string; p: FeaturedProject }[] = [
  ...[school.image!, ...(school.gallery ?? [])].map((src) => ({ src, caption: "School Sahulat", p: school })),
  ...featured.filter((f) => f.image && f.slug !== "school-sahulat").map((f) => ({ src: f.image!, caption: f.name, p: f })),
];

/** Pinned section: screens slide sideways and tilt as you scroll down. */
export default function Gallery({ onOpen }: { onOpen: (p: FeaturedProject) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", `-${(frames.length - 1) * 62}vw`]);
  return (
    <section ref={ref} className="relative" style={{ height: `${frames.length * 70}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="px-5 sm:px-10 lg:px-16 mb-8 flex items-end justify-between">
          <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-none text-[clamp(36px,5.5vw,72px)]">Inside the work</h2>
          <span className="font-display uppercase text-[13px] tracking-wider text-white/40">Keep scrolling →</span>
        </div>
        <motion.div style={{ x }} className="flex gap-[4vw] pl-5 sm:pl-10 lg:pl-16 [perspective:1600px]">
          {frames.map((f, i) => (
            <Frame key={f.src + i} i={i} n={frames.length} progress={scrollYProgress} {...f} onOpen={onOpen} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Frame({ src, caption, p, i, n, progress, onOpen }: { src: string; caption: string; p: FeaturedProject; i: number; n: number; progress: ReturnType<typeof useScroll>["scrollYProgress"]; onOpen: (p: FeaturedProject) => void }) {
  const c = i / Math.max(1, n - 1);
  const rotateY = useTransform(progress, [c - 0.35, c, c + 0.35], [-24, 0, 24]);
  const scale = useTransform(progress, [c - 0.35, c, c + 0.35], [0.88, 1, 0.88]);
  return (
    <motion.figure style={{ rotateY, scale }} className="shrink-0 w-[80vw] sm:w-[58vw] cursor-pointer" onClick={() => onOpen(p)}>
      <div className="aspect-[16/10] overflow-hidden rounded-md bg-[#1c1f26] shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
        <img src={src} alt={caption} loading="lazy" className={`w-full h-full ${p.imageFit === "contain" && src === p.image ? "object-contain p-[3%]" : "object-cover object-top"}`} />
      </div>
      <figcaption className="mt-4 flex justify-between font-display uppercase text-[13px] tracking-wider text-white/50">
        <span>{caption}</span>
        <span className="text-[#ff4d2e]">{String(i + 1).padStart(2, "0")}</span>
      </figcaption>
    </motion.figure>
  );
}
