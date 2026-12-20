import React from "react";

const groups: [string, string[]][] = [
  ["Frontend", ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion", "Three.js", "shadcn/ui"]],
  ["Backend & data", ["Firebase", "Supabase", "PostgreSQL", "Node.js", "Express", "REST APIs", "Multi-tenant data"]],
  ["Apps", ["Electron (Windows)", "Capacitor (Android)", "PWA", "Offline sync", "Auto-updates", "Thermal printing"]],
  ["AI workflow", ["Claude", "ChatGPT", "Cursor", "v0", "AI agents", "WhatsApp automation"]],
  ["Shipping", ["Git & GitHub", "Vercel", "Play Store", "Testing", "Code review"]],
];

export default function SkillsApp() {
  return (
    <div className="p-6 text-sm">
      <div className="flex items-center gap-4 pb-5 border-b border-black/10">
        <div className="w-14 h-14 rounded-xl bg-[#1b1b1b] text-white grid place-items-center font-extrabold text-lg">MH</div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-[13px]">
          <dt className="text-black/45">Developer</dt><dd>Mehtab Hussain</dd>
          <dt className="text-black/45">Location</dt><dd>Pakistan, remote</dd>
          <dt className="text-black/45">Education</dt><dd>Diploma in Software Engineering</dd>
        </dl>
      </div>
      <div className="mt-5 space-y-5">
        {groups.map(([g, items]) => (
          <div key={g}>
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-black/45 mb-2">{g}</h3>
            <div className="flex flex-wrap gap-1.5">
              {items.map((t) => <span key={t} className="rounded-md border border-black/10 px-2.5 py-1 text-[13px]">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
