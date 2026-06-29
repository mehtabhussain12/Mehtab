"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    id: 1,
    name: "School Sahulat",
    sub: "School Management ERP",
    description:
      "Full-featured school management system — fees, attendance, student records, report cards, WhatsApp parent notifications, and Hifz tracking for madrasas. Deployed to live schools in Pakistan.",
    tech: ["React", "Vite", "Firebase", "PWA", "WhatsApp Bot"],
    live: "https://schoolsahulat.com",
  },
  {
    id: 2,
    name: "Universal POS",
    sub: "Point of Sale Platform",
    description:
      "Multi-tenant SaaS POS and inventory management for Pakistani retail businesses. Works offline, supports barcode scanning, multi-branch, WhatsApp daily sales reports, and runs as a PWA.",
    tech: ["Next.js", "Supabase", "PostgreSQL", "Offline Sync", "PWA"],
    live: "#contact",
  },
];

const Projects: React.FC = () => {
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
          Projects
        </p>
        <h2 className="section-title">Things I&apos;ve Built</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
            className="card p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-[#e5e5e5] mb-1">
              {project.name}
            </h3>
            <p className="text-[#e8c47c] text-sm font-medium mb-4">{project.sub}</p>

            <p className="text-[#737373] text-base leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-medium rounded bg-[#1c1c1c] text-[#999] border border-[#252525]"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={project.live}
              target={project.live.startsWith("http") ? "_blank" : undefined}
              rel={project.live.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-[#e8c47c] font-medium text-sm hover:text-[#d4a85a] transition-colors"
            >
              {project.live.startsWith("http") ? "Visit Site" : "Get in Touch"} &rarr;
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
