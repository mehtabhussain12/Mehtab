"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { AiOutlineGithub } from "react-icons/ai";
import { archive, type ArchiveCategory } from "@/data/projects";

const tint: Record<ArchiveCategory, string> = {
  Websites: "#e8c47c",
  "Web apps": "#ff7849",
  "UI clones": "#34d399",
  Practice: "#f2c14e",
};

const filters: ("All" | ArchiveCategory)[] = ["All", "Websites", "Web apps", "UI clones", "Practice"];

const Archive: React.FC = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = useMemo(() => (filter === "All" ? archive : archive.filter((p) => p.category === filter)), [filter]);

  return (
    <div className="section">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-[#ff7849] text-sm font-medium uppercase tracking-widest mb-3">Archive</p>
        <h2 className="section-title">Everything else I&apos;ve built</h2>
        <p className="section-subtitle">Client websites, web apps, UI clones and the practice projects that got me here.</p>
      </motion.div>

      <div className="flex flex-wrap gap-2 mt-10 mb-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === f ? "text-black" : "text-[#a3a3a3] hover:text-white glass"}`}
          >
            {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-[#e8c47c]" />}
            <span className="relative">
              {f} {f !== "All" && <span className="opacity-60">· {archive.filter((p) => p.category === f).length}</span>}
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              layout
              key={p.name}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="group card glass rounded-xl overflow-hidden hover:-translate-y-1 transition-transform"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                {p.video && <span className="absolute z-10 top-2 right-2 text-[10px] font-mono px-2 py-0.5 rounded bg-black/60 text-white/80">▶ hover</span>}
                {p.video ? (
                  <video
                    src={p.video}
                    poster={p.image}
                    muted
                    loop
                    playsInline
                    preload="none"
                    onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                    onMouseLeave={(e) => e.currentTarget.pause()}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                ) : p.image ? (
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-700"
                    style={{ background: `radial-gradient(circle at 30% 20%, ${tint[p.category]}55, transparent 60%), linear-gradient(135deg, #15151c, #0b0b10)` }}
                  >
                    <span className="font-display font-black text-5xl tracking-tight" style={{ color: `${tint[p.category]}cc` }}>
                      {p.name.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join("").slice(0, 3)}
                    </span>
                    <div className="absolute inset-0 grid-bg opacity-60" />
                  </div>
                )}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-[#ededed]">{p.name}</h3>
                  <div className="flex gap-2 text-[#737373] shrink-0">
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`} className="hover:text-white">
                        <AiOutlineGithub size={18} />
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name}`} className="hover:text-[#e8c47c]">
                        <HiArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm text-[#8a8a8a] mt-1.5">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#9a9a9a]">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Archive;
