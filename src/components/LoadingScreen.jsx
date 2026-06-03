"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const terminalLogs = [
  "GSK OS INITIALIZING...",
  "Loading Analytics Engine...",
  "Loading Dashboard Modules...",
  "Loading BI Systems...",
  "Loading Neural Network...",
  "ACCESS GRANTED"
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Total duration around 1.8s
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        const step = Math.floor(Math.random() * 12) + 8; // Faster steps
        return Math.min(prev + step, 100);
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (logIndex < terminalLogs.length) {
      const nextLogProgress = (logIndex / terminalLogs.length) * 90;
      if (progress >= nextLogProgress) {
        setLogs((prev) => [...prev, terminalLogs[logIndex]]);
        setLogIndex((prev) => prev + 1);
      }
    }
  }, [progress, logIndex]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-[#ff3131] font-mono p-4 overflow-hidden scanline">
      {/* Background cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />

      <div className="w-full max-w-lg glass-panel p-6 border-l-4 border-l-[#ff3131] relative">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[rgba(255,49,49,0.2)] pb-3 mb-4 text-xs tracking-wider">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff3131] opacity-75 glow-pulse" />
            <span className="text-[rgba(255,49,49,0.7)]">GSK_ANALYST_OS [v2.0.1]</span>
          </div>
          <div className="text-[rgba(255,49,49,0.5)]">SYS_STATUS: LOAD</div>
        </div>

        {/* Terminal Log Output */}
        <div className="h-40 overflow-y-auto mb-6 flex flex-col gap-1.5 text-xs text-[rgba(255,49,49,0.9)] tracking-wide">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-[rgba(255,49,49,0.45)]">&gt;</span>
              <span className={index === logs.length - 1 ? "glow-text-red font-bold" : ""}>
                {log}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-1">
            <span className="w-2 h-4 bg-[#ff3131] animate-pulse" />
          </div>
        </div>

        {/* Loading Progress Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-[10px] font-semibold tracking-wider font-cyber">
            <span>ANALYTICS ENGINE STATUS</span>
            <span className="glow-text-red">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-[#111111] border border-[rgba(255,49,49,0.2)] rounded-sm overflow-hidden p-[1px]">
            <motion.div
              className="h-full bg-[#ff3131] shadow-neon"
              style={{ width: `${progress}%` }}
              layout
              transition={{ ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>

      {/* Decorative details */}
      <div className="absolute bottom-6 text-[8px] text-[rgba(255,49,49,0.25)] flex justify-between w-full max-w-lg px-4 select-none uppercase tracking-widest font-mono">
        <span>CORE: ACTIVE</span>
        <span>LATENCY: 4ms</span>
        <span>AUTH: ANALYST</span>
      </div>
    </div>
  );
}
