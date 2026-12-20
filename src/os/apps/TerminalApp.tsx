"use client";

import React, { useEffect, useRef, useState } from "react";
import { featured } from "@/data/projects";
import type { AppId, OpenFn } from "../types";

type Line = { t: string; k: "cmd" | "out" | "ok" | "dim" };

const script: { cmd: string; out: Line[] }[] = [
  {
    cmd: 'claude "add WhatsApp fee reminders to School Sahulat"',
    out: [
      { t: "reading the codebase: 214 files", k: "dim" },
      { t: "plan: 1. due-fee job  2. WhatsApp message template  3. on/off switch in settings", k: "out" },
      { t: "6 files changed, 12 tests written, all passing", k: "ok" },
    ],
  },
  { cmd: "npm run build && vercel --prod", out: [{ t: "compiled in 21s, 0 errors", k: "ok" }, { t: "live on schoolsahulat.com", k: "ok" }] },
];

const help: Line[] = [
  { t: "help              list commands", k: "out" },
  { t: "projects          list my products", k: "out" },
  { t: "open <name>       open a project, e.g. open ht-pos", k: "out" },
  { t: "about | skills | archive | contact", k: "out" },
  { t: "ai                how I work with AI tools", k: "out" },
  { t: "hire              start a project with me", k: "out" },
  { t: "clear             clear the screen", k: "out" },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function TerminalApp({ open }: { open: OpenFn }) {
  const [lines, setLines] = useState<Line[]>([{ t: "An example session: how I build with AI tools. Type help when it finishes.", k: "dim" }]);
  const [typing, setTyping] = useState("");
  const [ready, setReady] = useState(false);
  const [input, setInput] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const inp = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      await sleep(500);
      for (const s of script) {
        for (let i = 1; i <= s.cmd.length && alive; i++) {
          setTyping(s.cmd.slice(0, i));
          await sleep(28);
        }
        if (!alive) return;
        setTyping("");
        setLines((l) => [...l, { t: s.cmd, k: "cmd" }]);
        for (const o of s.out) {
          await sleep(550);
          if (!alive) return;
          setLines((l) => [...l, o]);
        }
        await sleep(500);
      }
      if (alive) setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [lines, typing]);

  const run = (raw: string) => {
    const c = raw.trim();
    const [cmd, ...rest] = c.split(/\s+/);
    const arg = rest.join("-").toLowerCase();
    const out: Line[] = [{ t: c, k: "cmd" }];
    const go = (id: AppId, label: string) => {
      open(id);
      out.push({ t: `opening ${label}`, k: "ok" });
    };
    switch (cmd?.toLowerCase()) {
      case "":
        break;
      case "help":
        out.push(...help);
        break;
      case "projects":
      case "ls":
        featured.forEach((p) => out.push({ t: `${p.slug.padEnd(22)}${p.tagline}`, k: "out" }));
        break;
      case "open": {
        const p = featured.find((f) => f.slug === arg || f.slug.startsWith(arg) || f.name.toLowerCase().replace(/\s+/g, "-").startsWith(arg));
        if (p && arg) go(`p:${p.slug}` as AppId, p.name);
        else out.push({ t: "which one? type projects to see the names", k: "dim" });
        break;
      }
      case "about":
      case "whoami":
        go("about", "about-me.txt");
        break;
      case "skills":
        go("skills", "skills");
        break;
      case "archive":
        go("archive", "the archive");
        break;
      case "contact":
      case "hire":
        go("contact", "a new message");
        break;
      case "ai":
        out.push(
          { t: "1. I describe the feature and let AI read the codebase and draft a plan", k: "out" },
          { t: "2. I review the plan, change what's wrong, then let it write code and tests", k: "out" },
          { t: "3. I read every diff, run it, and ship only what I understand", k: "out" },
        );
        break;
      case "clear":
        setLines([]);
        setInput("");
        return;
      case "sudo":
        out.push({ t: "permission denied. try: hire", k: "dim" });
        break;
      default:
        out.push({ t: `command not found: ${cmd}. type help`, k: "dim" });
    }
    setLines((l) => [...l, ...out]);
    setInput("");
  };

  const color = { cmd: "text-[#e6e6e6]", out: "text-[#c9c9c9]", ok: "text-[#7bd389]", dim: "text-[#8a8a8a]" };
  return (
    <div ref={box} onClick={() => inp.current?.focus()} className="h-full overflow-auto bg-[#141414] p-4 sm:p-5 font-mono text-[13px] sm:text-[14px] leading-[1.8]">
      {lines.map((l, i) => (
        <div key={i} className={`${color[l.k]} whitespace-pre-wrap break-words`}>
          {l.k === "cmd" && <span className="text-[#e8b04b]">mehtab@os ~ $ </span>}
          {l.k === "ok" && <span>✓ </span>}
          {l.t}
        </div>
      ))}
      {!ready && (
        <div className="text-[#e6e6e6]">
          <span className="text-[#e8b04b]">mehtab@os ~ $ </span>
          {typing}
          <span className="inline-block w-2 h-4 align-middle bg-[#e6e6e6] animate-pulse ml-0.5" />
        </div>
      )}
      {ready && (
        <form onSubmit={(e) => { e.preventDefault(); run(input); }} className="flex text-[#e6e6e6]">
          <span className="text-[#e8b04b] shrink-0">mehtab@os ~ $&nbsp;</span>
          <input ref={inp} value={input} onChange={(e) => setInput(e.target.value)} autoCapitalize="off" autoComplete="off" spellCheck={false} aria-label="Terminal command" className="flex-1 bg-transparent outline-none caret-[#e8b04b]" />
        </form>
      )}
      {ready && (
        <div className="mt-3 flex flex-wrap gap-2">
          {["help", "projects", "ai", "hire"].map((c) => (
            <button key={c} onClick={(e) => { e.stopPropagation(); run(c); }} className="rounded border border-white/15 px-2 py-0.5 text-[12px] text-[#c9c9c9] hover:bg-white/10">{c}</button>
          ))}
        </div>
      )}
    </div>
  );
}
