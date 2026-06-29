"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center">
      <div className="section flex flex-col items-center text-center pt-32 pb-20">

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="mb-8 px-4 py-2 rounded-full text-sm font-medium text-[#e8c47c] border border-[#252525] bg-[#141414] flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#e8c47c]" />
          Available for Work
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight mb-4 text-[#e5e5e5]">
            Mehtab Hussain
          </h1>
          <p className="text-xl sm:text-2xl text-[#737373] font-medium">
            Developer & IT Pro
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-[#737373] text-base sm:text-lg max-w-2xl leading-relaxed"
        >
          I build software products and manage IT systems. Currently running two live SaaS products serving Pakistani schools and retail businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline"
          >
            Get in Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 pt-8 border-t border-[#252525] flex flex-wrap justify-center gap-8 sm:gap-16 w-full max-w-3xl"
        >
          <div className="text-center">
            <span className="block font-display text-4xl text-[#e5e5e5] font-bold mb-1">2+</span>
            <span className="text-[#737373] text-sm uppercase tracking-wider">Years Experience</span>
          </div>
          <div className="text-center">
            <span className="block font-display text-4xl text-[#e5e5e5] font-bold mb-1">2</span>
            <span className="text-[#737373] text-sm uppercase tracking-wider">Live SaaS Products</span>
          </div>
          <div className="text-center">
            <span className="block font-display text-4xl text-[#e5e5e5] font-bold mb-1">4+</span>
            <span className="text-[#737373] text-sm uppercase tracking-wider">Roles & Projects</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
