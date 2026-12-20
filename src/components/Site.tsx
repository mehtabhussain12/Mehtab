"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { FeaturedProject } from "@/data/projects";
import Hero from "./Hero";
import Work from "./Work";
import Gallery from "./Gallery";
import BuildWithAI from "./BuildWithAI";
import Archive from "./Archive";
import About from "./About";
import Contact from "./Contact";
import ProjectModal from "./ProjectModal";

const links = [["Work", "#work"], ["How I build", "#ai"], ["About", "#about"], ["Contact", "#contact"]];

export default function Site() {
  const [open, setOpen] = useState<FeaturedProject | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(null), []);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <motion.div style={{ scaleX: bar }} className="fixed left-0 right-0 top-0 h-[3px] bg-[#ff4d2e] origin-left z-[60]" />
      <nav className={`fixed left-0 right-0 top-0 z-50 transition-colors ${scrolled ? "bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/10" : ""}`}>
        <div className="px-5 sm:px-10 lg:px-16 h-16 sm:h-20 flex items-center justify-between font-display uppercase text-[13px] sm:text-[15px] tracking-wider">
          <a href="#top" className="font-bold text-white">Mehtab Hussain</a>
          <div className="hidden md:flex gap-10 text-white/55">
            {links.map(([l, h]) => <a key={h} href={h} className="hover:text-white">{l}</a>)}
          </div>
          <a href="#contact" className="flex items-center gap-2 text-white/80 hover:text-[#ff4d2e]">
            <span className="w-2 h-2 rounded-full bg-[#7bd389]" /> Available for work
          </a>
        </div>
      </nav>
      <main>
        <Hero onOpen={setOpen} />
        <Work onOpen={setOpen} />
        <Gallery onOpen={setOpen} />
        <BuildWithAI />
        <Archive />
        <About />
      </main>
      <Contact />
      <ProjectModal p={open} onClose={close} />
    </>
  );
}
