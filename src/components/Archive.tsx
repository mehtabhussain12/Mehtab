"use client";

import React, { useState } from "react";
import { archive, type ArchiveCategory } from "@/data/projects";

const cats: ("All" | ArchiveCategory)[] = ["All", "Websites", "Web apps", "UI clones", "Practice"];

export default function Archive() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = archive.filter((a) => cat === "All" || a.category === cat);
  return (
    <section id="more" className="px-5 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-white/15">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <h2 className="font-display font-bold uppercase tracking-[-0.03em] leading-none text-[clamp(40px,6vw,84px)]">More builds</h2>
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`font-display uppercase text-[12px] tracking-wider px-3 py-2 border ${cat === c ? "bg-white text-black border-white" : "border-white/20 text-white/60 hover:text-white"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
        {list.map((a) => (
          <li key={a.name} className="border-t border-white/15 py-5 flex gap-4">
            {a.image ? (
              <img src={a.image} alt="" loading="lazy" className="w-24 aspect-[16/10] object-cover object-top shrink-0 grayscale hover:grayscale-0 transition" />
            ) : (
              <span className="w-24 aspect-[16/10] shrink-0 grid place-items-center bg-white/[0.04] font-display font-bold text-white/25">{a.name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}</span>
            )}
            <div className="min-w-0">
              <b className="font-display text-[17px]">{a.name}</b>
              <p className="text-white/50 text-[14px] mt-0.5">{a.description}</p>
              <div className="mt-2 flex gap-4 font-display uppercase text-[12px] tracking-wider">
                {a.live && <a href={a.live} target="_blank" rel="noreferrer" className="text-[#ff4d2e] hover:text-white">Live ↗</a>}
                {a.repo && <a href={a.repo} target="_blank" rel="noreferrer" className="text-white/50 hover:text-white">Code ↗</a>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
