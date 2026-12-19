"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-40 h-40 rounded-full bg-[#e8c47c]/10 blur-2xl animate-pulse" />
    </div>
  ),
});

const words = ["school ERPs", "POS systems", "CRMs", "3D games", "SaaS products"];

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [word, setWord] = useState(0);

  useEffect(() => {
    setMobile(window.innerWidth < 768);
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
    const t = setInterval(() => setWord((w) => (w + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  // Parallax layers: each moves at its own speed
  const gridY = useTransform(smooth, [0, 1], ["0%", "35%"]);
  const sceneY = useTransform(smooth, [0, 1], ["0%", "15%"]);
  const textY = useTransform(smooth, [0, 1], ["0%", "-60%"]);
  const textOpacity = useTransform(smooth, [0, 0.6], [1, 0]);
  const statsY = useTransform(smooth, [0, 1], ["0%", "-110%"]);
  const blob1 = useTransform(smooth, [0, 1], ["0%", "60%"]);
  const blob2 = useTransform(smooth, [0, 1], ["0%", "-40%"]);

  return (
    <div ref={ref} className="relative h-[120vh] min-h-[720px] overflow-hidden noise">
      {/* Layer 0: glow blobs */}
      <motion.div style={{ y: blob1 }} className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#a78bfa]/20 blur-[120px]" />
      <motion.div style={{ y: blob2 }} className="absolute top-1/3 -right-40 w-[560px] h-[560px] rounded-full bg-[#e8c47c]/15 blur-[130px]" />

      {/* Layer 1: grid */}
      <motion.div style={{ y: gridY }} className="absolute inset-0 grid-bg" />

      {/* Layer 2: 3D scene */}
      <motion.div style={{ y: sceneY }} className="absolute inset-0">
        {webgl ? (
          <HeroScene scroll={scrollYProgress} mobile={mobile} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-[#e8c47c] via-[#a78bfa] to-[#22d3ee] opacity-40 blur-2xl" />
          </div>
        )}
      </motion.div>

      {/* Soft dark halo so the text reads over the 3D scene */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_45%_32%_at_50%_50%,rgba(7,7,10,0.72),transparent_70%)]" />

      {/* Layer 3: text */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="mb-7 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-[#e8c47c] glass flex items-center gap-2 pointer-events-auto"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full w-2 h-2 bg-[#4ade80]" />
          </span>
          Available for freelance & remote work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#f2f2f2] drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
        >
          Mehtab <span className="text-gradient">Hussain</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-5 text-lg sm:text-2xl text-[#cfcfcf] font-medium"
        >
          Software developer. I build{" "}
          <span className="inline-block min-w-[9ch] text-left">
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 14, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-block text-[#e8c47c]"
            >
              {words[word]}
            </motion.span>
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-4 text-[#8a8a8a] text-sm sm:text-base max-w-xl leading-relaxed"
        >
          Real products for real businesses — shipped fast, with AI as my co-pilot.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-9 pointer-events-auto"
        >
          <a href="#work" className="btn-primary">See my work</a>
          <a href="#ai-lab" className="btn-outline glass">How I build with AI</a>
        </motion.div>
      </motion.div>

      {/* Layer 4: stats, moves fastest */}
      <motion.div
        style={{ y: statsY }}
        className="absolute z-10 bottom-[22vh] left-0 right-0 flex justify-center px-6 pointer-events-none"
      >
        <div className="glass rounded-2xl px-6 sm:px-10 py-5 flex gap-8 sm:gap-14">
          {[
            ["7+", "Products built"],
            ["50+", "Repos on GitHub"],
            ["3", "Platforms: web, desktop, mobile"],
          ].map(([v, l]) => (
            <div key={l} className="text-center">
              <span className="block font-display text-2xl sm:text-4xl text-[#f2f2f2] font-bold">{v}</span>
              <span className="text-[#8a8a8a] text-[10px] sm:text-xs uppercase tracking-wider">{l}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute z-10 bottom-[12vh] left-1/2 -translate-x-1/2 text-[#737373] flex flex-col items-center gap-1 text-xs"
      >
        scroll <HiArrowDown />
      </motion.div>
    </div>
  );
};

export default Hero;
