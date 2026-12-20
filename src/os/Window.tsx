"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { HiMinus, HiXMark, HiStop, HiChevronLeft } from "react-icons/hi2";
import type { WinState } from "./types";

interface Props {
  win: WinState;
  title: string;
  active: boolean;
  mobile: boolean;
  bounds: { w: number; h: number };
  dark?: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMin: () => void;
  onMax: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}

export default function Window({ win, title, active, mobile, bounds, dark, onFocus, onClose, onMin, onMax, onMove, children }: Props) {
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

  const down = (e: React.PointerEvent) => {
    if (mobile || win.max || (e.target as HTMLElement).closest("button")) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: win.x, oy: win.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const x = Math.min(Math.max(d.ox + e.clientX - d.sx, -win.w + 120), bounds.w - 120);
    const y = Math.min(Math.max(d.oy + e.clientY - d.sy, 0), bounds.h - 40);
    onMove(x, y);
  };
  const up = () => (drag.current = null);

  const full = mobile || win.max;
  const style: React.CSSProperties = full
    ? { left: 0, top: 0, width: "100%", height: "100%", zIndex: win.z }
    : { left: win.x, top: win.y, width: Math.min(win.w, bounds.w - 16), height: Math.min(win.h, bounds.h - 16), zIndex: win.z };

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      onPointerDown={onFocus}
      initial={{ opacity: 0, scale: 0.9, rotateX: 10, y: 30 }}
      animate={win.min ? { opacity: 0, scale: 0.6, y: 300, rotateX: 0, pointerEvents: "none" } : { opacity: 1, scale: 1, rotateX: 0, y: 0, pointerEvents: "auto" }}
      exit={{ opacity: 0, scale: 0.92, rotateX: -8, y: 20 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      style={{ ...style, transformPerspective: 1400 }}
      className={`absolute flex flex-col overflow-hidden ${full && mobile ? "" : "rounded-xl"} ${
        dark ? "bg-[#141414] text-[#e6e6e6]" : "bg-white text-[#1b1b1b]"
      } ${active ? "shadow-[0_40px_90px_-20px_rgba(0,0,0,0.6),0_0_0_1px_rgba(0,0,0,0.12)]" : "shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45),0_0_0_1px_rgba(0,0,0,0.08)]"}`}
    >
      <header
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onDoubleClick={() => !mobile && onMax()}
        className={`h-11 shrink-0 flex items-center gap-2 px-3 select-none ${mobile ? "" : "cursor-grab active:cursor-grabbing"} ${
          dark ? "bg-[#1f1f1f] border-b border-white/10" : "bg-[#f3f3f1] border-b border-black/[0.07]"
        }`}
      >
        {mobile && (
          <button onClick={onClose} aria-label="Back" className="p-1 -ml-1">
            <HiChevronLeft size={20} />
          </button>
        )}
        <span className={`text-[13px] truncate ${active ? "font-semibold" : "opacity-60"}`}>{title}</span>
        {!mobile && (
          <div className="ml-auto flex items-center gap-1">
            <button onClick={onMin} aria-label="Minimize" className="w-8 h-7 grid place-items-center rounded hover:bg-black/10"><HiMinus size={15} /></button>
            <button onClick={onMax} aria-label="Maximize" className="w-8 h-7 grid place-items-center rounded hover:bg-black/10"><HiStop size={14} /></button>
            <button onClick={onClose} aria-label="Close" className="w-8 h-7 grid place-items-center rounded hover:bg-[#e81123] hover:text-white"><HiXMark size={16} /></button>
          </div>
        )}
      </header>
      <div className="flex-1 min-h-0 overflow-auto">{children}</div>
    </motion.section>
  );
}
