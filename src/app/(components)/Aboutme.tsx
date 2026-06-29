"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HiCode, HiLightningBolt, HiAcademicCap } from "react-icons/hi";

const stats = [
  {
    icon: <HiCode className="text-xl" />,
    value: "3+",
    label: "Projects Built",
  },
  {
    icon: <HiLightningBolt className="text-xl" />,
    value: "6+",
    label: "Technologies",
  },
  {
    icon: <HiAcademicCap className="text-xl" />,
    value: "SE",
    label: "Engineering Student",
  },
];

const Aboutme: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="section" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <p className="text-[#e8c47c] text-sm font-medium uppercase tracking-widest mb-3">
          Get to know me
        </p>
        <h2 className="section-title">About Me</h2>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3 bg-[#141414] border border-[#252525] rounded-xl p-8 sm:p-10"
        >
          <h3 className="font-display text-xl font-semibold text-[#e5e5e5] mb-4">
            A passionate developer crafting the web
          </h3>
          <p className="text-[#737373] leading-relaxed mb-4">
            I am a final-year Software Engineering student at Government Boys
            Polytechnic Institute with expertise in Front-End React Web
            Development. I specialize in building dynamic, responsive, and
            visually compelling user interfaces.
          </p>
          <p className="text-[#737373] leading-relaxed">
            I am well-equipped to adapt to industry trends effectively and am
            actively seeking opportunities to apply my skills and knowledge to
            real-world projects. I believe in writing clean, maintainable code
            and delivering exceptional user experiences.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-2 flex flex-col gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              className="bg-[#141414] border border-[#252525] rounded-xl p-6 flex items-center gap-5 hover:border-[#333] transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-[#1c1c1c] border border-[#252525] flex items-center justify-center text-[#e8c47c]">
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold font-display text-[#e5e5e5]">
                  {stat.value}
                </p>
                <p className="text-[#737373] text-sm">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Aboutme;
