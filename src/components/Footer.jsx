"use client";
import React from "react";
import { ArrowUp, Terminal } from "lucide-react";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-[rgba(255,49,49,0.1)] py-8 px-4 md:px-8 mt-16 relative bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-zinc-500">
        
        {/* Left Info */}
        <div className="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} GHOURI SOHEL KHAN. ALL RIGHTS RESERVED.</span>
          <span className="text-[10px] text-[rgba(255,49,49,0.4)] tracking-wide">
            DESIGNED WITH AI-AUGMENTED DECISION SYSTEM [VIBE_OS]
          </span>
        </div>

        {/* Center Diagnostics */}
        <div className="hidden md:flex items-center gap-2 text-[10px]">
          <span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
          <span className="text-zinc-400">GSK_NODE_STATUS: ONLINE [LATENCY: 14ms]</span>
        </div>

        {/* Right Scroll Top */}
        <button
          onClick={handleScrollTop}
          className="p-2 border border-[#ff3131]/20 rounded-sm hover:border-[#ff3131] hover:text-[#ff3131] hover:bg-[#ff3131]/5 transition-all group"
          title="Scroll to system top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
