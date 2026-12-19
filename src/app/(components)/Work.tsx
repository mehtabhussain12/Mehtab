"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HiArrowUpRight, HiSparkles, HiLockClosed } from "react-icons/hi2";
import { featured, type FeaturedProject } from "@/data/projects";
import Mockup from "./Mockups";
import TiltCard from "./TiltCard";

const ProjectRow: React.FC<{ p: FeaturedProject; i: number }> = ({ p, i }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mockY = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const numY = useTransform(scrollYProgress, [0, 1], [160, -160]);
  const rotate = useTransform(scrollYProgress, [0, 1], [i % 2 ? -4 : 4, i % 2 ? 4 : -4]);
  const thumbY1 = useTransform(scrollYProgress, [0, 1], [180, -180]);
  const thumbY2 = useTransform(scrollYProgress, [0, 1], [260, -260]);
  const flip = i % 2 === 1;

  return (
    <div ref={ref} className="relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 sm:py-24">
      {/* giant background number, slowest-feeling layer */}
      <motion.span
        style={{ y: numY }}
        className={`pointer-events-none select-none absolute -z-0 font-display font-black text-[9rem] sm:text-[14rem] leading-none text-white/[0.03] ${flip ? "left-0" : "right-0"} top-0`}
      >
        {String(i + 1).padStart(2, "0")}
      </motion.span>

      <motion.div style={{ y: mockY, rotate }} className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div className="absolute -inset-8 rounded-full blur-3xl opacity-30" style={{ background: p.accent }} />
        <TiltCard glow={p.accent} className="rounded-2xl">
          <div className="relative rounded-2xl p-2 glass" style={{ transform: "translateZ(30px)" }}>
            {p.video || p.image ? (
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#141518]">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 text-[10px] font-mono text-white/40 truncate">{p.liveLabel ?? p.name}</span>
                  {p.video && <span className="ml-auto text-[10px] font-mono text-[#ff5f57]">● LIVE</span>}
                </div>
                {p.video ? (
                  <video className="w-full aspect-[16/10] object-cover" src={p.video} poster={p.image} autoPlay muted loop playsInline preload="metadata" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="w-full aspect-[16/10] object-cover object-top" src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
                )}
              </div>
            ) : (
              <div className="aspect-[16/11]">
                <Mockup kind={p.mock} accent={p.accent} />
              </div>
            )}
          </div>
        </TiltCard>
        {/* extra real screenshots float on their own parallax layers */}
        {p.gallery?.slice(0, 2).map((g, k) => (
          <motion.img
            key={g}
            src={g}
            alt=""
            loading="lazy"
            style={{ y: k ? thumbY2 : thumbY1 }}
            className={`hidden md:block absolute w-[42%] rounded-lg border border-white/10 shadow-2xl ${k ? "-bottom-10 -left-8" : "-top-10 -right-8"}`}
          />
        ))}
      </motion.div>

      <motion.div style={{ y: textY }} className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-mono" style={{ color: p.accent }}>
              {String(i + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
            </span>
            {p.aiBuilt && (
              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#34d399]/40 text-[#6ee7b7]">
                <HiSparkles /> AI-assisted build
              </span>
            )}
          </div>
          <h3 className="font-display text-3xl sm:text-5xl font-bold text-[#f2f2f2] tracking-tight">{p.name}</h3>
          <p className="mt-2 text-lg font-medium" style={{ color: p.accent }}>{p.tagline}</p>
          <p className="mt-5 text-[#9a9a9a] leading-relaxed max-w-xl">{p.description}</p>

          <ul className="mt-6 grid sm:grid-cols-3 gap-2 max-w-xl">
            {p.highlights.map((h) => (
              <li key={h} className="text-sm text-[#d4d4d4] glass rounded-lg px-3 py-2">{h}</li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 text-xs font-mono rounded bg-white/[0.04] text-[#a3a3a3] border border-white/10">{t}</span>
            ))}
          </div>

          <div className="mt-8">
            {p.live ? (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg text-black"
                style={{ background: p.accent }}
              >
                {p.liveLabel ?? "Visit"}
                <HiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-[#8a8a8a]">
                <HiLockClosed /> {p.note}
              </span>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

const Work: React.FC = () => (
  <div className="section">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-6"
    >
      <p className="text-[#e8c47c] text-sm font-medium uppercase tracking-widest mb-3">Selected work</p>
      <h2 className="section-title">Products I&apos;ve built & shipped</h2>
      <p className="section-subtitle">
        Software running in real schools, shops and businesses — designed, coded and deployed end to end.
      </p>
    </motion.div>
    {featured.map((p, i) => (
      <ProjectRow key={p.slug} p={p} i={i} />
    ))}
  </div>
);

export default Work;
