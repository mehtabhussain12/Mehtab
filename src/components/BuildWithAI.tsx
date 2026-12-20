"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const script: [string, string][] = [
  ["$", 'claude "add WhatsApp fee reminders to School Sahulat"'],
  ["·", "reading the codebase"],
  ["·", "plan: 1. due-fee job  2. message template  3. on/off switch in settings"],
  ["✓", "6 files changed, 12 tests written, all passing"],
  ["$", "npm run build && vercel --prod"],
  ["✓", "live on schoolsahulat.com"],
];

const steps = [
  ["Plan", "I describe the feature. The AI reads the codebase and drafts a plan, and I fix what's wrong with it."],
  ["Build", "The AI writes the code and the tests. I read every change before it goes in."],
  ["Ship", "Build, test and deploy to web, Windows or Android, often on the same day."],
];

export default function BuildWithAI() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const [done, setDone] = useState<number>(0);
  const [typing, setTyping] = useState("");
  useEffect(() => {
    if (!seen) return;
    let alive = true;
    (async () => {
      for (let l = 0; l < script.length && alive; l++) {
        const [mark, text] = script[l];
        const step = mark === "$" ? 1 : 5;
        for (let i = 0; i <= text.length && alive; i += step) {
          setTyping(text.slice(0, i));
          await new Promise((r) => setTimeout(r, mark === "$" ? 26 : 12));
        }
        setTyping("");
        setDone(l + 1);
        await new Promise((r) => setTimeout(r, 350));
      }
    })();
    return () => { alive = false; };
  }, [seen]);
  const color = (m: string) => (m === "$" ? "text-[#ff4d2e]" : m === "✓" ? "text-[#7bd389]" : "text-white/40");
  return (
    <section id="ai" className="px-5 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-white/15">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
        <div>
          <p className="font-display uppercase text-[13px] tracking-wider text-[#ff4d2e]">How I build</p>
          <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.03em] leading-[0.92] text-[clamp(40px,6vw,84px)]">
            One developer.<br />AI tools.<br />Real products.
          </h2>
          <div className="mt-10 grid gap-0">
            {steps.map(([t, b], i) => (
              <div key={t} className="border-t border-white/15 py-5 grid grid-cols-[48px_1fr] gap-3">
                <span className="font-display text-[#ff4d2e]">{String(i + 1).padStart(2, "0")}</span>
                <div><b className="font-display uppercase text-lg">{t}</b><p className="text-white/60 mt-1 leading-relaxed">{b}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div ref={ref} className="lg:sticky lg:top-28 border border-white/15 bg-[#0f0f0f]">
          <div className="flex justify-between px-4 h-10 items-center border-b border-white/15 font-display uppercase text-[12px] tracking-wider text-white/40">
            <span>Terminal</span><span>Example session</span>
          </div>
          <pre className="font-mono text-[13px] sm:text-[14px] leading-[1.9] p-5 min-h-[300px] whitespace-pre-wrap">
            {script.slice(0, done).map(([m, t], i) => (
              <div key={i}><span className={color(m)}>{m} </span>{t}</div>
            ))}
            {done < script.length && (
              <div><span className={color(script[done][0])}>{script[done][0]} </span>{typing}<span className="inline-block w-2 h-4 bg-white/80 align-middle animate-pulse" /></div>
            )}
          </pre>
        </div>
      </div>
    </section>
  );
}
