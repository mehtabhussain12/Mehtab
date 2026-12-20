import React from "react";
import { featured } from "@/data/projects";
import type { OpenFn, AppId } from "../types";

export default function AboutApp({ open }: { open: OpenFn }) {
  return (
    <div className="min-h-full bg-[#fffef7] p-6 sm:p-7 font-mono text-[14px] leading-[1.75] text-[#2b2b2b]">
      <h1 className="font-sans text-[30px] sm:text-[34px] font-extrabold tracking-tight leading-[1.05] mb-5">
        Hi, I&apos;m Mehtab. I build software people use every day.
      </h1>
      <p>Software developer from Pakistan, working remotely.</p>
      <p className="mt-3">
        I build the tools that schools, shops and small businesses run on: school management, POS systems,
        installment tracking, mobile apps and websites. Web, Windows desktop and Android.
      </p>
      <p className="mt-3">
        I plan and write with AI tools like Claude, ChatGPT and Cursor, then review and test every change myself.
        That is how one developer ships products this size.
      </p>
      <p className="mt-3">I also teach full stack web development at Learnify Academy.</p>
      <p className="mt-5 text-black/50">## Things I&apos;ve shipped</p>
      <ul className="mt-1">
        {featured.map((p) => (
          <li key={p.slug}>
            -{" "}
            <button onClick={() => open(`p:${p.slug}` as AppId)} className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
              {p.name}
            </button>{" "}
            <span className="text-black/50">{p.tagline.toLowerCase()}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5">
        Open for freelance work.{" "}
        <button onClick={() => open("contact")} className="font-bold underline underline-offset-4">Send me a message</button>
      </p>
    </div>
  );
}
