import { HiCommandLine, HiDocumentText, HiEnvelope, HiFolder, HiCpuChip } from "react-icons/hi2";
import { featured, archive } from "@/data/projects";
import type { AppId } from "./types";

export interface AppMeta {
  id: AppId;
  title: string;
  label: string; // icon caption
  w: number;
  h: number;
  icon: React.ReactNode;
  color: string;
}

const glyph = (t: string) => <span className="font-bold tracking-tight">{t}</span>;

export const systemApps: AppMeta[] = [
  { id: "about", title: "about-me.txt", label: "about-me.txt", w: 480, h: 420, icon: <HiDocumentText size={28} />, color: "#a16207" },
  { id: "terminal", title: "terminal: how I build with AI", label: "Terminal", w: 660, h: 420, icon: <HiCommandLine size={28} />, color: "#1f2937" },
  { id: "archive", title: `Archive: ${archive.length} more builds`, label: "Archive", w: 900, h: 580, icon: <HiFolder size={30} />, color: "#2563eb" },
  { id: "skills", title: "System info: skills", label: "Skills", w: 560, h: 500, icon: <HiCpuChip size={28} />, color: "#475569" },
  { id: "contact", title: "New message to Mehtab", label: "Contact", w: 540, h: 560, icon: <HiEnvelope size={28} />, color: "#059669" },
];

export const projectApps: AppMeta[] = featured.map((p) => ({
  id: `p:${p.slug}` as AppId,
  title: p.live ? p.live.replace("https://", "") : p.name,
  label: p.name,
  w: 900,
  h: 620,
  icon: glyph(p.icon),
  color: p.iconColor,
}));

export const allApps = [...projectApps, ...systemApps];
export const metaOf = (id: AppId) => allApps.find((a) => a.id === id)!;
