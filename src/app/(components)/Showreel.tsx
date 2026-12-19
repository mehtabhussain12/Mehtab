"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Big cinematic reel of real project screens. Tilts flat and grows as it scrolls in. */
const Showreel: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const glow = useTransform(scrollYProgress, [0, 1], [0, 0.5]);

  return (
    <div ref={ref} className="section !pt-10">
      <div className="text-center mb-10">
        <p className="text-[#e8c47c] text-sm font-medium uppercase tracking-widest mb-3">Showreel</p>
        <h2 className="section-title">13 seconds of things I shipped</h2>
      </div>
      <div className="[perspective:1400px]">
        <motion.div style={{ rotateX, scale, y }} className="relative mx-auto max-w-5xl origin-bottom">
          <motion.div style={{ opacity: glow }} className="absolute -inset-10 rounded-[40px] bg-[#e8c47c]/30 blur-3xl" />
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141518] shadow-2xl">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-4 text-xs font-mono text-white/40">mehtab.dev / showreel</span>
            </div>
            <video
              className="w-full aspect-[16/10] object-cover"
              src="/media/showreel.mp4"
              poster="/media/school-sahulat-01.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Showreel;
