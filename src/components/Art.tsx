import React from "react";
import type { FeaturedProject } from "@/data/projects";

/** Stand-in art for projects that have no public screenshot yet. */
export default function Art({ p, small = false }: { p: FeaturedProject; small?: boolean }) {
  if (small)
    return (
      <div className="w-full h-full grid place-items-center font-display font-bold text-white text-[18px] tracking-tight" style={{ background: `linear-gradient(135deg, ${p.iconColor}, #0b0b0b)` }}>
        {p.icon}
      </div>
    );
  if (p.slug === "battery-shop-app") {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#3a1010,#0b0b0b_70%)]">
        <div className="h-[86%] aspect-[9/19] rounded-[22px] bg-black p-[5px] shadow-[0_30px_60px_rgba(0,0,0,.6)]">
          <div className="h-full rounded-[18px] bg-[#f6f6f4] overflow-hidden">
            <div className="px-2.5 pt-5 pb-2.5 text-white text-[10px] font-bold" style={{ background: p.iconColor }}>
              A. Battery Zone
              <div className="mt-1.5 h-3 rounded bg-white/90" />
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="rounded-md bg-white p-1.5">
                  <div className="h-7 rounded bg-black/10 mb-1" />
                  <div className="h-1 w-3/4 rounded bg-black/15" />
                  <div className="mt-1 text-[7px] font-bold" style={{ color: p.iconColor }}>Rs {12 + i * 3},500</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-end p-[7%] text-white" style={{ background: `linear-gradient(135deg, ${p.iconColor}, #0b0b0b 75%)` }}>
      <span className="absolute right-[6%] top-[6%] font-display font-bold leading-none tracking-[-0.05em] text-white/15 text-[clamp(40px,9vw,140px)]">{p.icon}</span>
      <b className="font-display text-[clamp(18px,2.6vw,36px)] leading-[1.05] tracking-tight">{p.name}</b>
      <span className="mt-1.5 text-[clamp(11px,1.1vw,15px)] text-white/70">{p.tagline}</span>
    </div>
  );
}

export function Shot({ p, video = false, small = false, className = "" }: { p: FeaturedProject; video?: boolean; small?: boolean; className?: string }) {
  if (video && p.video) return <video src={p.video} poster={p.image} autoPlay muted loop playsInline className={`w-full h-full object-cover object-top ${className}`} />;
  if (p.image && p.imageFit === "contain")
    return (
      <div className={`w-full h-full grid place-items-center bg-[#1c1f26] p-[4%] ${className}`}>
        <img src={p.image} alt={`${p.name} screenshot`} className="max-w-full max-h-full rounded-md" />
      </div>
    );
  if (p.image) return <img src={p.image} alt={`${p.name} screenshot`} className={`w-full h-full object-cover object-top ${className}`} />;
  return <Art p={p} small={small} />;
}

export const status = (p: FeaturedProject) =>
  p.live ? "Live" : p.slug === "battery-shop-app" ? "Android app" : p.note && /client/i.test(p.note) ? "Client software" : p.note && /private/i.test(p.note) ? "Private build" : "Demo on request";
