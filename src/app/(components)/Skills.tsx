"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  {
    category: "Web Development",
    items: ["React", "Next.js", "JavaScript", "HTML/CSS", "Vite", "Tailwind"],
  },
  {
    category: "Backend & Database",
    items: ["Firebase", "Supabase", "PostgreSQL", "Firestore", "REST APIs"],
  },
  {
    category: "AI & Automation",
    items: ["ChatGPT", "Claude", "Cursor", "v0", "WhatsApp Bots", "Prompt Engineering"],
  },
  {
    category: "IT Support",
    items: ["Hardware Troubleshooting", "OS Installation", "Networking", "System Config"],
  },
  {
    category: "SaaS Architecture",
    items: ["Multi-Tenancy", "Offline Sync", "PWA", "Row-Level Security"],
  },
];

const Skills: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="section" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-[#e8c47c] text-sm font-medium uppercase tracking-widest mb-3">
          Skills
        </p>
        <h2 className="section-title">What I Work With</h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        {skills.map((skillGroup, i) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
            className="bg-[#141414] border border-[#252525] rounded-xl p-8 hover:border-[#333] transition-colors"
          >
            <p className="text-[#e8c47c] text-xs font-bold uppercase tracking-widest mb-6">
              {skillGroup.category}
            </p>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 text-sm font-medium rounded bg-[#1c1c1c] text-[#aaa] border border-[#252525]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
