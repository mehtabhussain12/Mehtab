"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import type { FeaturedProject } from "@/data/projects";
import Mockup from "../Mockups";

const CubeScene = dynamic(() => import("./CubeScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full grid place-items-center text-sm text-white/50 bg-[#0e1726]">Loading 3D scene…</div>,
});

export default function ProjectApp({ p }: { p: FeaturedProject }) {
  const shots = [p.image, ...(p.gallery ?? [])].filter(Boolean) as string[];
  const [shot, setShot] = useState(0);

  let media: React.ReactNode;
  if (p.slug === "cube-games") media = <CubeScene />;
  else if (p.video && shot === 0) media = <video src={p.video} poster={p.image} autoPlay muted loop playsInline className="w-full h-full object-cover object-top" />;
  else if (shots.length && p.imageFit === "contain" && shot === 0)
    media = (
      <div className="w-full h-full grid place-items-center p-4 sm:p-8 bg-[#dfe3ea]">
        <img src={shots[0]} alt={`${p.name} screenshot`} className="max-w-full max-h-full rounded-lg shadow-[0_20px_50px_-15px_rgba(0,0,0,0.4)]" />
      </div>
    );
  else if (shots.length) media = <img src={shots[shot]} alt={`${p.name} screenshot`} className="w-full h-full object-cover object-top" />;
  else media = <div className="w-full h-full p-4 sm:p-8 bg-[#1a1a1a]"><Mockup kind={p.mock} accent={p.accent} /></div>;

  return (
    <div className="min-h-full">
      <div className="relative aspect-[16/9] max-h-[50vh] md:max-h-[360px] w-full bg-[#ecebe7] overflow-hidden">{media}</div>
      <div className="p-5 sm:p-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-[12px] font-mono uppercase tracking-wider text-black/45">{p.tagline}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">{p.name}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-black/70">{p.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.live ? (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#1b1b1b] text-white px-4 py-2.5 text-sm font-semibold hover:bg-black">
                {p.liveLabel ?? "Visit"} <HiArrowTopRightOnSquare />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-black/15 px-4 py-2.5 text-sm text-black/60">{p.note}</span>
            )}
          </div>
          {shots.length > 1 && (
            <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
              {shots.map((s, i) => (
                <button key={s} onClick={() => setShot(i)} className={`shrink-0 w-28 aspect-video rounded-md overflow-hidden border-2 ${i === shot ? "border-[#1b1b1b]" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={s} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>
        <aside className="space-y-6 text-sm">
          <div>
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-black/45 mb-2">Highlights</h3>
            <ul className="space-y-1.5">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2"><span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.iconColor }} />{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-black/45 mb-2">Built with</h3>
            <div className="flex flex-wrap gap-1.5">
              {p.tech.map((t) => <span key={t} className="rounded-md bg-black/[0.05] px-2 py-1 text-[12px]">{t}</span>)}
            </div>
          </div>
          {p.aiBuilt && <p className="text-[13px] text-black/55 border-l-2 border-black/15 pl-3">Planned and built with AI tools, reviewed and shipped by me.</p>}
        </aside>
      </div>
    </div>
  );
}
