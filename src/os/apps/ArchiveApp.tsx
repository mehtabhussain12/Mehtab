"use client";

import React, { useState } from "react";
import { HiFolder, HiMagnifyingGlass } from "react-icons/hi2";
import { archive, type ArchiveCategory } from "@/data/projects";

const cats: ("All" | ArchiveCategory)[] = ["All", "Websites", "Web apps", "UI clones", "Practice"];
const initials = (n: string) => n.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

export default function ArchiveApp() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [q, setQ] = useState("");
  const list = archive.filter((a) => (cat === "All" || a.category === cat) && `${a.name} ${a.description} ${a.tech.join(" ")}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="flex h-full text-sm">
      <nav className="hidden sm:block w-44 shrink-0 border-r border-black/10 bg-[#f7f7f5] p-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left ${cat === c ? "bg-black/[0.08] font-semibold" : "hover:bg-black/[0.04]"}`}>
            <HiFolder className="text-[#2563eb]" /> {c}
            <span className="ml-auto text-black/40 text-xs">{c === "All" ? archive.length : archive.filter((a) => a.category === c).length}</span>
          </button>
        ))}
      </nav>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="p-2.5 border-b border-black/10 flex gap-2">
          <select value={cat} onChange={(e) => setCat(e.target.value as typeof cat)} className="sm:hidden rounded-md border border-black/10 px-2">
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label className="flex-1 flex items-center gap-2 rounded-md bg-black/[0.05] px-3 py-1.5">
            <HiMagnifyingGlass className="text-black/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search builds" className="bg-transparent outline-none w-full" />
          </label>
        </div>
        <div className="flex-1 overflow-auto p-3 grid gap-3 grid-cols-[repeat(auto-fill,minmax(190px,1fr))] content-start">
          {list.map((a) => (
            <article key={a.name} className="rounded-lg border border-black/10 overflow-hidden hover:shadow-md transition-shadow bg-white">
              <div className="aspect-video bg-[#ecebe7] overflow-hidden">
                {a.image ? <img src={a.image} alt="" loading="lazy" className="w-full h-full object-cover object-top" /> : <div className="w-full h-full grid place-items-center text-2xl font-extrabold text-black/25">{initials(a.name)}</div>}
              </div>
              <div className="p-3">
                <h3 className="font-semibold">{a.name}</h3>
                <p className="text-[12px] text-black/55 mt-0.5 line-clamp-2">{a.description}</p>
                <div className="mt-2 flex gap-3 text-[12px] font-semibold">
                  {a.live && <a href={a.live} target="_blank" rel="noreferrer" className="text-[#2563eb] hover:underline">Live</a>}
                  {a.repo && <a href={a.repo} target="_blank" rel="noreferrer" className="text-black/60 hover:underline">Code</a>}
                </div>
              </div>
            </article>
          ))}
          {!list.length && <p className="text-black/50 p-4">Nothing matches that search.</p>}
        </div>
      </div>
    </div>
  );
}
