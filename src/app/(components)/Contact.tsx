"use client";

import React, { useRef, useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlinePaperAirplane,
} from "react-icons/hi";
import {
  AiOutlineGithub,
  AiOutlineInstagram,
  AiOutlineLinkedin,
} from "react-icons/ai";

const socials = [
  {
    icon: <AiOutlineInstagram size={20} />,
    href: "https://www.instagram.com/mehtabunfiltered/",
    label: "Instagram",
  },
  {
    icon: <AiOutlineLinkedin size={20} />,
    href: "https://www.linkedin.com/in/mehtab-hussain12",
    label: "LinkedIn",
  },
  {
    icon: <AiOutlineGithub size={20} />,
    href: "https://github.com/mehtabhussain12",
    label: "GitHub",
  },
];

const Contact: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact: ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(
      `mailto:mehtabmughal688@gmail.com?subject=${subject}&body=${body}`,
      "_self"
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="section" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="text-[#e8c47c] text-sm font-medium uppercase tracking-widest mb-3">
          Contact
        </p>
        <h2 className="section-title">Let&apos;s Work Together</h2>
        <p className="section-subtitle mt-4">
          Available for part-time, remote, or freelance opportunities.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#141414] border border-[#252525] rounded-xl p-8 sm:p-10 flex flex-col justify-between"
        >
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#e5e5e5] mb-2">
              Contact Information
            </h3>
            <p className="text-[#737373] text-sm mb-8">
              Feel free to reach out. I&apos;ll try my best to respond as soon
              as possible.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1c1c1c] border border-[#252525] flex items-center justify-center text-[#e8c47c]">
                  <HiOutlinePhone size={18} />
                </div>
                <div>
                  <p className="text-[#737373] text-xs uppercase tracking-wider">
                    Phone
                  </p>
                  <p className="text-[#e5e5e5] font-medium text-sm">
                    0327-3366851
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1c1c1c] border border-[#252525] flex items-center justify-center text-[#e8c47c]">
                  <HiOutlineMail size={18} />
                </div>
                <div>
                  <p className="text-[#737373] text-xs uppercase tracking-wider">
                    Email
                  </p>
                  <a
                    href="mailto:mehtabmughal688@gmail.com"
                    className="text-[#e5e5e5] font-medium text-sm hover:text-[#e8c47c] transition-colors"
                  >
                    mehtabmughal688@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1c1c1c] border border-[#252525] flex items-center justify-center text-[#e8c47c]">
                  <span className="font-bold text-sm">W</span>
                </div>
                <div>
                  <p className="text-[#737373] text-xs uppercase tracking-wider">
                    Website
                  </p>
                  <a
                    href="https://schoolsahulat.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e5e5e5] font-medium text-sm hover:text-[#e8c47c] transition-colors"
                  >
                    schoolsahulat.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-[#737373] text-xs uppercase tracking-wider mb-4">
              Find me on
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-lg bg-[#1c1c1c] border border-[#252525] flex items-center justify-center text-[#737373] hover:text-[#e5e5e5] hover:border-[#333] transition-all duration-200"
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-[#141414] border border-[#252525] rounded-xl p-8 sm:p-10"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="text-[#737373] text-sm font-medium mb-2 block"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c1c] border border-[#252525] text-[#e5e5e5] placeholder-[#444] text-sm focus:outline-none focus:border-[#e8c47c] transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="text-[#737373] text-sm font-medium mb-2 block"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c1c] border border-[#252525] text-[#e5e5e5] placeholder-[#444] text-sm focus:outline-none focus:border-[#e8c47c] transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="text-[#737373] text-sm font-medium mb-2 block"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c1c] border border-[#252525] text-[#e5e5e5] placeholder-[#444] text-sm focus:outline-none focus:border-[#e8c47c] transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="btn-primary justify-center mt-2"
            >
              {submitted ? (
                "Opening mail client..."
              ) : (
                <>
                  Send Message
                  <HiOutlinePaperAirplane />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="text-center mt-20 pt-8 border-t border-[#252525]"
      >
        <p className="text-[#444] text-sm">
          &copy; {new Date().getFullYear()} Mehtab Hussain
        </p>
      </motion.div>
    </div>
  );
};

export default Contact;
