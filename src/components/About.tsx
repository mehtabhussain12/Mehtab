const groups: [string, string[]][] = [
  ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"]],
  ["Backend & data", ["Firebase", "Supabase", "PostgreSQL", "Node.js", "Express", "REST APIs"]],
  ["Apps", ["Electron (Windows)", "Capacitor (Android)", "PWA", "Offline sync", "Thermal printing"]],
  ["AI tools", ["Claude", "ChatGPT", "Cursor", "v0", "AI agents"]],
];

export default function About() {
  return (
    <section id="about" className="px-5 sm:px-10 lg:px-16 py-24 sm:py-32 border-t border-white/15 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p className="font-display uppercase text-[13px] tracking-wider text-[#ff4d2e]">About</p>
        <p className="mt-5 text-[24px] sm:text-[32px] leading-[1.25] tracking-[-0.01em]">
          I&apos;m Mehtab Hussain, a software developer from Pakistan. I build software for schools, shops and small businesses, and I ship it to web, Windows and Android.
        </p>
        <p className="mt-6 text-white/60 text-[17px] leading-relaxed max-w-xl">
          I studied software engineering and I teach full stack web development at Learnify Academy. I take freelance projects from clients in Pakistan and abroad.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-10">
        {groups.map(([g, items]) => (
          <div key={g} className="border-t border-white/15 py-5">
            <h3 className="font-display uppercase text-[13px] tracking-wider text-white/40">{g}</h3>
            <p className="mt-2 text-[16px] leading-relaxed">{items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
