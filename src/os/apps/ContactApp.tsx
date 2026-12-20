"use client";

import React, { useState, FormEvent } from "react";
import { HiPhone, HiEnvelope } from "react-icons/hi2";
import { AiOutlineGithub, AiOutlineInstagram, AiOutlineLinkedin } from "react-icons/ai";

const EMAIL = "mehtabmughal688@gmail.com";

export default function ContactApp() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const send = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${f.name}`);
    const body = encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`);
    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_self");
  };
  const field = "w-full bg-transparent outline-none text-[14px] placeholder:text-black/35";
  return (
    <form onSubmit={send} className="flex flex-col h-full text-sm">
      <div className="px-5 py-2.5 border-b border-black/10 flex gap-3"><span className="text-black/45 w-14">To</span>Mehtab Hussain</div>
      <label className="px-5 py-2.5 border-b border-black/10 flex gap-3"><span className="text-black/45 w-14">From</span><input required className={field} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
      <label className="px-5 py-2.5 border-b border-black/10 flex gap-3"><span className="text-black/45 w-14">Email</span><input required type="email" className={field} placeholder="you@company.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      <textarea required className={`${field} flex-1 min-h-[140px] px-5 py-4 resize-none`} placeholder="Tell me about your project: what it should do, and by when." value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      <div className="px-5 py-4 border-t border-black/10 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-lg bg-[#059669] text-white px-5 py-2.5 font-semibold hover:bg-[#047857]">Send</button>
        <a href="tel:+923273366851" className="inline-flex items-center gap-1.5 text-black/70 hover:text-black"><HiPhone /> 0327-3366851</a>
        <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 text-black/70 hover:text-black"><HiEnvelope /> Email</a>
        <div className="ml-auto flex gap-3 text-black/60">
          <a href="https://github.com/mehtabhussain12" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-black"><AiOutlineGithub size={20} /></a>
          <a href="https://www.linkedin.com/in/mehtab-hussain12" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-black"><AiOutlineLinkedin size={20} /></a>
          <a href="https://www.instagram.com/mehtabunfiltered/" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-black"><AiOutlineInstagram size={20} /></a>
        </div>
      </div>
    </form>
  );
}
