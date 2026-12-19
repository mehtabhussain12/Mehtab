"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0b0c0e]" />,
});

const words = ["school ERPs", "POS systems", "CRMs", "3D games", "client websites"];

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

  // Parallax layers: the 3D scene drifts slowly, the text moves faster and fades
  const sceneY = useTransform(smooth, [0, 1], ["0%", "25%"]);
  const sceneScale = useTransform(smooth, [0, 1], [1, 1.15]);
  const textY = useTransform(smooth, [0, 1], ["0%", "-45%"]);
  const textOpacity = useTransform(smooth, [0, 0.55], [1, 0]);

  return (
    <div ref={ref} className="relative h-[115vh] min-h-[720px] overflow-hidden bg-[#0b0c0e]">
      <motion.div style={{ y: sceneY, scale: sceneScale }} className="absolute inset-0">
        {webgl ? (
          <HeroScene scroll={scrollYProgress} mobile={mobile} />
        ) : (
          <div className="absolute inset-0 bg-[url('/media/school-sahulat-01.jpg')] bg-cover bg-center opacity-20" />
        )}
      </motion.div>

      {/* readability: dark fade behind the text column */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t md:bg-gradient-to-r from-[#0b0c0e] from-40% md:from-0% via-[#0b0c0e]/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none bg-gradient-to-t from-[#0b0c0e] to-transparent" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 h-screen max-w-7xl mx-auto px-6 flex flex-col justify-end md:justify-center pb-24 md:pb-0 pointer-events-none"
      >
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-[#e8c47c] glass items-center gap-2 pointer-events-auto"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full w-2 h-2 bg-[#34d399]" />
            </span>
            Available for freelance & remote work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#f4f1ea] leading-[1.02]"
          >
            Mehtab
            <br />
            <span className="text-gradient">Hussain</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-5 text-lg sm:text-2xl text-[#d6d3cc] font-medium"
          >
            Software developer. I build{" "}
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-block text-[#e8c47c]"
            >
              {words[word]}
            </motion.span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-4 text-[#9b9890] text-sm sm:text-base max-w-md leading-relaxed"
          >
            Real products for real businesses, shipped fast with AI as my co-pilot. Every screen in the 3D ring is a real project of mine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95 }}
            className="flex flex-wrap items-center gap-3 mt-8 pointer-events-auto"
          >
            <a href="#work" className="btn-primary">See my work</a>
            <a href="#reel" className="btn-outline glass">▶ Watch the reel</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-10 flex gap-8 sm:gap-12"
          >
            {[
              ["7+", "Products built"],
              ["50+", "GitHub repos"],
              ["3", "Web · Desktop · Mobile"],
            ].map(([v, l]) => (
              <div key={l}>
                <span className="block font-display text-2xl sm:text-3xl text-[#f4f1ea] font-bold">{v}</span>
                <span className="text-[#8a877f] text-[11px] sm:text-xs uppercase tracking-wider">{l}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute z-10 bottom-[10vh] right-8 hidden md:flex text-[#8a877f] flex-col items-center gap-1 text-xs"
      >
        scroll <HiArrowDown />
      </motion.div>
    </div>
  );
};

export default Hero;
