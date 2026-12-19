"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const rows = [
  ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "Framer Motion", "Three.js", "shadcn/ui", "HTML", "CSS"],
  ["Firebase", "Firestore", "Supabase", "PostgreSQL", "Row-Level Security", "REST APIs", "Node.js", "Express", "Electron", "Capacitor", "PWA"],
  ["Claude", "ChatGPT", "Cursor", "v0", "Prompt Engineering", "AI Agents", "WhatsApp Bots", "Multi-Tenancy", "Offline Sync", "Vercel", "Git"],
];

const groups = [
  { title: "Frontend", body: "Fast, animated interfaces in React and Next.js.", c: "#e8c47c" },
  { title: "Backend & data", body: "Firebase, Supabase and Postgres with secure multi-tenant data.", c: "#ff7849" },
  { title: "AI workflow", body: "Claude, ChatGPT and Cursor as daily co-pilots.", c: "#34d399" },
  { title: "Ship everywhere", body: "Web, Windows desktop (Electron) and Android (Capacitor).", c: "#4ade80" },
];

const Row: React.FC<{ items: string[]; dir: 1 | -1; progress: ReturnType<typeof useScroll>["scrollYProgress"] }> = ({ items, dir, progress }) => {
  const x = useTransform(progress, [0, 1], dir === 1 ? ["-10%", "-35%"] : ["-35%", "-10%"]);
  const all = [...items, ...items, ...items];
  return (
    <motion.div style={{ x }} className="flex gap-3 w-max">
      {all.map((t, i) => (
        <span key={i} className="whitespace-nowrap px-5 py-3 rounded-xl glass font-display text-lg sm:text-2xl text-[#d4d4d4]">
          {t}
        </span>
      ))}
    </motion.div>
  );
};

const Skills: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <div ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="section !py-0">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
          <p className="text-[#e8c47c] text-sm font-medium uppercase tracking-widest mb-3">Stack</p>
          <h2 className="section-title">What I work with</h2>
        </motion.div>
      </div>

      <div className="space-y-3 -rotate-2">
        {rows.map((r, i) => (
          <Row key={i} items={r} dir={i % 2 ? -1 : 1} progress={scrollYProgress} />
        ))}
      </div>

      <div className="section !pb-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-6"
          >
            <div className="w-8 h-1 rounded-full mb-4" style={{ background: g.c }} />
            <h3 className="font-display font-semibold text-[#ededed] mb-1">{g.title}</h3>
            <p className="text-sm text-[#8a8a8a]">{g.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
