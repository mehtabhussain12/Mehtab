const EMAIL = "mehtabmughal688@gmail.com";

export default function Contact() {
  return (
    <footer id="contact" className="px-5 sm:px-10 lg:px-16 pt-24 sm:pt-32 pb-10 border-t border-white/15">
      <p className="font-display uppercase text-[13px] tracking-wider text-[#ff4d2e]">Open for freelance work</p>
      <a href={`mailto:${EMAIL}`} className="group block mt-4 font-display font-bold uppercase leading-[0.86] tracking-[-0.05em] text-[clamp(64px,13vw,190px)]">
        Let&apos;s <span className="text-[#ff4d2e] group-hover:text-white transition-colors">build.</span>
      </a>
      <div className="mt-12 grid gap-6 sm:grid-cols-3 border-t border-white/15 pt-6 text-[17px]">
        <a href={`mailto:${EMAIL}`} className="hover:text-[#ff4d2e]">{EMAIL}</a>
        <a href="tel:+923273366851" className="hover:text-[#ff4d2e]">0327-3366851</a>
        <div className="flex gap-6 sm:justify-end font-display uppercase text-[14px] tracking-wider">
          <a href="https://github.com/mehtabhussain12" target="_blank" rel="noreferrer" className="hover:text-[#ff4d2e]">GitHub</a>
          <a href="https://www.linkedin.com/in/mehtab-hussain12" target="_blank" rel="noreferrer" className="hover:text-[#ff4d2e]">LinkedIn</a>
          <a href="https://www.instagram.com/mehtabunfiltered/" target="_blank" rel="noreferrer" className="hover:text-[#ff4d2e]">Instagram</a>
        </div>
      </div>
      <p className="mt-16 font-display uppercase text-[12px] tracking-wider text-white/30">© {new Date().getFullYear()} Mehtab Hussain</p>
    </footer>
  );
}
