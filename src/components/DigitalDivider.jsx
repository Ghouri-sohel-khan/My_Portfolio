"use client";
import React from "react";

export default function DigitalDivider() {
  return (
    <div className="relative w-full py-8 md:py-12 overflow-hidden flex items-center justify-center pointer-events-none select-none">
      {/* Laser horizontal energy scan divider */}
      <div className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff3131]/35 to-transparent flex items-center justify-center">
        {/* Glowing pulse indicator */}
        <div className="w-16 h-[2px] bg-[#ff3131] shadow-neon animate-pulse" />
      </div>

      {/* Decorative telemetry markings */}
      <div className="flex justify-between w-full max-w-7xl px-8 font-mono text-[6px] md:text-[8px] text-[#ff3131]/25 uppercase tracking-[0.2em] relative">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-[#ff3131]/30 rounded-sm animate-ping" />
          <span>DATA_BUS_STABLE</span>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 -top-1 bg-[#050505] px-4 text-[#ff3131]/30 text-[8px] border border-[#ff3131]/10 rounded-sm select-none tracking-widest hidden sm:block">
          SECURE_COMMS_INDEX_LINK
        </div>
        <div className="flex items-center gap-1.5">
          <span>LATENCY: 4MS</span>
          <span className="w-1.5 h-1.5 bg-[#ff3131]/20 rounded-sm" />
        </div>
      </div>
    </div>
  );
}
