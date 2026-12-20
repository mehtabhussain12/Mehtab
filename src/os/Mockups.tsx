"use client";

import React from "react";
import type { MockKind } from "@/data/projects";

/**
 * Illustrated product mockups drawn in code (not screenshots).
 * They show the idea of each product without exposing any real data.
 */

const Window: React.FC<{ title: string; accent: string; children: React.ReactNode }> = ({ title, accent, children }) => (
  <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 bg-[#0d0d12] shadow-2xl">
    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-white/[0.02]">
      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      <span className="ml-3 text-[10px] font-mono text-white/40">{title}</span>
      <span className="ml-auto w-2 h-2 rounded-full" style={{ background: accent }} />
    </div>
    <div className="p-3 h-[calc(100%-33px)]">{children}</div>
  </div>
);

const Bar: React.FC<{ w: string; c?: string; h?: string }> = ({ w, c = "rgba(255,255,255,0.12)", h = "h-2" }) => (
  <div className={`${h} rounded-full`} style={{ width: w, background: c }} />
);

const SchoolMock = ({ accent }: { accent: string }) => (
  <Window title="schoolsahulat / dashboard" accent={accent}>
    <div className="grid grid-cols-4 gap-2 h-full">
      <div className="col-span-1 rounded-lg bg-white/[0.03] p-2 space-y-2">
        {["Students", "Attendance", "Fees", "Exams", "ID Cards", "Hifz"].map((x, i) => (
          <div key={x} className={`text-[9px] px-2 py-1 rounded ${i === 1 ? "text-black font-semibold" : "text-white/50"}`} style={i === 1 ? { background: accent } : {}}>
            {x}
          </div>
        ))}
      </div>
      <div className="col-span-3 flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {[["Present", "94%"], ["Fees in", "Rs 2.4L"], ["Alerts", "312"]].map(([l, v]) => (
            <div key={l} className="rounded-lg bg-white/[0.04] p-2">
              <div className="text-[8px] text-white/40 uppercase">{l}</div>
              <div className="text-sm font-bold text-white/90">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-lg bg-white/[0.03] p-2 flex items-end gap-1.5">
          {[40, 65, 52, 80, 72, 90, 68, 95, 84, 76, 88, 70].map((h, i) => (
            <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i === 7 ? accent : "rgba(255,255,255,0.12)" }} />
          ))}
        </div>
        <div className="rounded-lg bg-[#25d366]/10 border border-[#25d366]/20 p-2 flex items-center gap-2">
          <span className="w-4 h-4 rounded-full bg-[#25d366]" />
          <div className="space-y-1 flex-1"><Bar w="70%" c="rgba(37,211,102,0.5)" /><Bar w="45%" /></div>
        </div>
      </div>
    </div>
  </Window>
);

const PosMock = ({ accent }: { accent: string }) => (
  <Window title="pos / new sale" accent={accent}>
    <div className="grid grid-cols-5 gap-2 h-full">
      <div className="col-span-3 grid grid-cols-3 gap-2 content-start">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="aspect-square rounded-lg bg-white/[0.04] p-1.5 flex flex-col justify-end">
            <div className="w-5 h-5 rounded mb-auto" style={{ background: i % 3 === 0 ? accent : "rgba(255,255,255,0.1)" }} />
            <Bar w="80%" />
          </div>
        ))}
      </div>
      <div className="col-span-2 rounded-lg bg-white p-2 flex flex-col text-black">
        <div className="text-[9px] font-bold text-center mb-1">RECEIPT</div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex justify-between text-[8px] py-0.5 border-b border-dashed border-black/20">
            <span className="w-1/2 h-1.5 bg-black/20 rounded" /> <span className="w-1/5 h-1.5 bg-black/40 rounded" />
          </div>
        ))}
        <div className="mt-auto flex gap-[2px] h-6 items-end justify-center">
          {Array.from({ length: 26 }).map((_, i) => (
            <span key={i} className="bg-black" style={{ width: i % 3 ? 1 : 2, height: "100%" }} />
          ))}
        </div>
        <div className="text-[8px] mt-1 text-center font-semibold" style={{ color: "#16a34a" }}>● synced offline</div>
      </div>
    </div>
  </Window>
);

const TrackerMock = ({ accent }: { accent: string }) => (
  <Window title="tracker / installments" accent={accent}>
    <div className="space-y-2">
      {[
        ["Paid", 100],
        ["Paid", 100],
        ["Due today", 60],
        ["Upcoming", 20],
        ["Upcoming", 0],
      ].map(([s, p], i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-2">
          <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[9px] text-white/60">{i + 1}</span>
          <div className="flex-1 space-y-1">
            <Bar w={`${50 + i * 8}%`} />
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${p}%`, background: accent }} />
            </div>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded-full" style={{ color: s === "Due today" ? "#000" : accent, background: s === "Due today" ? accent : "transparent", border: `1px solid ${accent}55` }}>
            {s}
          </span>
        </div>
      ))}
    </div>
  </Window>
);

const LmsMock = ({ accent }: { accent: string }) => (
  <Window title="learnify / course" accent={accent}>
    <div className="grid grid-cols-3 gap-2 h-full">
      <div className="col-span-2 rounded-lg bg-gradient-to-br from-white/10 to-white/[0.02] flex items-center justify-center relative">
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: accent }}>
          <span className="ml-1 w-0 h-0 border-y-[7px] border-y-transparent border-l-[11px] border-l-black" />
        </div>
        <div className="absolute bottom-2 left-2 right-2 h-1 rounded bg-white/10"><div className="h-full w-2/5 rounded" style={{ background: accent }} /></div>
      </div>
      <div className="space-y-1.5">
        {["HTML", "CSS", "JavaScript", "React", "Node", "Deploy"].map((l, i) => (
          <div key={l} className="text-[9px] rounded px-2 py-1 bg-white/[0.04] flex justify-between text-white/60">
            {l} <span style={{ color: i < 3 ? accent : "rgba(255,255,255,0.3)" }}>{i < 3 ? "✓" : "○"}</span>
          </div>
        ))}
      </div>
    </div>
  </Window>
);

const QuestMock = ({ accent }: { accent: string }) => (
  <Window title="life-quest / today" accent={accent}>
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-black" style={{ background: accent }}>12</div>
      <div className="flex-1">
        <div className="text-[9px] text-white/50 mb-1">LEVEL 12 · 2,340 XP</div>
        <div className="h-2 rounded-full bg-white/10"><div className="h-full w-3/4 rounded-full" style={{ background: accent }} /></div>
      </div>
      <div className="text-[10px] font-mono" style={{ color: accent }}>7 day streak</div>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {["Morning run", "Read 20 pages", "Ship a feature", "Drink water"].map((q, i) => (
        <div key={q} className="rounded-lg p-2 bg-white/[0.04] text-[9px] text-white/70 flex justify-between">
          {q} <span style={{ color: accent }}>+{(i + 2) * 10}xp</span>
        </div>
      ))}
    </div>
  </Window>
);

/** CSS 3D isometric cubes, a nod to the cube games. */
const GamesMock = ({ accent }: { accent: string }) => (
  <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 bg-gradient-to-b from-[#1b2a4a] to-[#0d0d12] relative flex items-center justify-center [perspective:700px]">
    <div className="absolute top-3 left-3 text-[10px] font-mono text-white/60">SCORE 004280</div>
    <div className="absolute top-3 right-3 flex gap-1">{[1, 2, 3].map((i) => <span key={i} className="w-2.5 h-2.5 rounded-sm bg-[#ff5f57]" />)}</div>
    <div className="[transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(45deg)] grid grid-cols-5 gap-1">
      {Array.from({ length: 25 }).map((_, i) => {
        const tall = [6, 8, 12, 16, 18].includes(i);
        return (
          <div
            key={i}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-sm"
            style={{
              background: tall ? accent : i % 2 ? "#3b8f5a" : "#46a66a",
              transform: tall ? "translateZ(18px)" : "none",
              boxShadow: tall ? `0 0 18px ${accent}` : "inset 0 0 0 1px rgba(0,0,0,0.15)",
            }}
          />
        );
      })}
    </div>
  </div>
);


/** Phone frame with a shop app layout, for the mobile app. */
const MobileMock = ({ accent }: { accent: string }) => (
  <div className="w-full h-full rounded-xl bg-[#0d0d12] border border-white/10 flex items-center justify-center gap-6 p-4">
    {[0, 1].map((k) => (
      <div key={k} className={`relative w-[150px] sm:w-[170px] aspect-[9/19] rounded-[28px] bg-black p-2 shadow-2xl ${k ? "hidden sm:block translate-y-6" : ""}`}>
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-4 rounded-full bg-black z-10" />
        <div className="w-full h-full rounded-[22px] bg-[#f6f6f4] overflow-hidden flex flex-col text-black">
          <div className="px-3 pt-7 pb-2" style={{ background: accent }}>
            <div className="text-[9px] font-bold text-white/90">{k ? "My order" : "Batteries"}</div>
            <div className="mt-1.5 h-4 rounded-md bg-white/90" />
          </div>
          {k === 0 ? (
            <div className="grid grid-cols-2 gap-1.5 p-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-lg bg-white p-1.5 shadow-sm">
                  <div className="h-8 rounded-md bg-black/10 mb-1" />
                  <Bar w="80%" c="rgba(0,0,0,0.25)" h="h-1.5" />
                  <div className="mt-1 text-[7px] font-bold" style={{ color: accent }}>Rs {12 + i * 3},500</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-2 space-y-1.5">
              {["Order placed", "Packed", "Rider on the way", "Delivered"].map((t, i) => (
                <div key={t} className="flex items-center gap-1.5 rounded-lg bg-white p-1.5 text-[7px]">
                  <span className="w-3 h-3 rounded-full" style={{ background: i < 3 ? accent : "rgba(0,0,0,0.15)" }} />
                  {t}
                </div>
              ))}
              <div className="rounded-lg bg-white p-1.5 text-[7px]">Cash on delivery</div>
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
);

export default function Mockup({ kind, accent }: { kind: MockKind; accent: string }) {
  switch (kind) {
    case "school":
      return <SchoolMock accent={accent} />;
    case "pos":
      return <PosMock accent={accent} />;
    case "tracker":
      return <TrackerMock accent={accent} />;
    case "lms":
      return <LmsMock accent={accent} />;
    case "quest":
      return <QuestMock accent={accent} />;
    case "games":
      return <GamesMock accent={accent} />;
    case "mobile":
      return <MobileMock accent={accent} />;
  }
}
