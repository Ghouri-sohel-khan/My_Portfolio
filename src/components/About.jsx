"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Terminal, Cpu, Database, Award, MapPin } from "lucide-react";

const AboutBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = canvas.getBoundingClientRect().width || canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.getBoundingClientRect().height || canvas.offsetHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.getBoundingClientRect().width || canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.getBoundingClientRect().height || canvas.offsetHeight || 600;
    };
    window.addEventListener("resize", handleResize);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const particleCount = Math.min(25, Math.floor((width * height) / 35000) + 10);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw lines
      ctx.strokeStyle = "rgba(255, 49, 49, 0.05)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw points
      ctx.fillStyle = "rgba(255, 49, 49, 0.15)";
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
      });

      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none select-none overflow-hidden">
      {/* 2D plexus canvas node network */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Floating Status Diagnostics Table */}
      <div className="absolute top-[8%] right-[4%] font-mono text-[7px] text-zinc-500 border border-[#ff3131]/15 p-2 rounded-sm hidden md:block opacity-[0.35]">
        <div className="text-[8px] font-cyber text-[#ff3131] border-b border-[#ff3131]/25 pb-1 mb-1 uppercase">NODE_STATUS_METRIC</div>
        <div>NODE_01: ACTIVE [12ms]</div>
        <div>NODE_02: SYNCED [14ms]</div>
        <div>NODE_03: COMMS  [ONLINE]</div>
      </div>

      {/* Floating SVG Donut Chart */}
      <div className="absolute bottom-[10%] left-[4%] hidden lg:block opacity-[0.3]">
        <svg className="w-16 h-16 text-[#ff3131]" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="#111" strokeWidth="2.5" />
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="30 70" />
        </svg>
      </div>
    </div>
  );
};

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      <AboutBackground />
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [IDENTIFICATION_CORE]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">01.</span> ABOUT_ME
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Terminal Output Interface */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel rounded-md border border-[rgba(255,49,49,0.15)] flex flex-col overflow-hidden scanline"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between bg-black/40 border-b border-[rgba(255,49,49,0.15)] px-4 py-3 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                <span className="text-zinc-400 ml-2 select-none">ghouri-sohel-khan.sh</span>
              </div>
              <span className="text-[10px] text-[#ff3131]/60">ASCII UTF-8</span>
            </div>

            {/* Terminal Content */}
            <div className="p-6 font-mono text-xs md:text-sm text-zinc-300 flex flex-col gap-4 leading-relaxed flex-1 justify-center">
              <div>
                <span className="text-[#ff3131] font-bold mr-2">&gt;</span>
                <span className="text-white font-bold">cat bio.md</span>
              </div>
              
              <div className="pl-4 flex flex-col gap-3 text-zinc-400">
                <p>
                  <strong className="text-white">Analytical</strong> and <strong className="text-white">self-driven</strong> Data Analyst with a strong foundation in SQL, Python, Power BI, Tableau, Excel, and AI-assisted analytics workflows.
                </p>
                <p>
                  Experienced in data cleaning, exploratory data analysis, dashboard development, KPI reporting, and business intelligence solutions.
                </p>
                <p>
                  Passionate about transforming raw data into meaningful insights that support business growth and strategic decision-making.
                </p>
              </div>

              <div>
                <span className="text-[#ff3131] font-bold mr-2">&gt;</span>
                <span className="text-white font-bold">grep location bio.md</span>
              </div>
              <div className="pl-4 text-zinc-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ff3131]" />
                <span>Hyderabad, India (Active Node)</span>
              </div>

              <div>
                <span className="text-[#ff3131] font-bold mr-2">&gt;</span>
                <span className="text-white font-bold">systemctl status ambition</span>
              </div>
              <div className="pl-4 text-[#ff3131] animate-pulse">
                ● ACTIVE (RUNNING) - Continuous Learning & Optimization
              </div>
            </div>
          </motion.div>

          {/* Right: Technical Diagnostics Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 glass-panel p-6 rounded-md border border-[rgba(255,49,49,0.15)] flex flex-col justify-between"
          >
            {/* Corner Deco */}
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#ff3131]/30" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#ff3131]/30" />

            <h3 className="font-cyber text-sm tracking-widest text-[#ff3131] mb-6 uppercase flex items-center gap-2">
              <Cpu className="w-4 h-4" /> CORE_DIAGNOSTICS
            </h3>

            {/* Diagnostic Metrics */}
            <div className="flex flex-col gap-6 flex-1 justify-center">
              
              {/* Metric 1 */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">DATA SYNTHESIS RATE</span>
                  <span className="text-white font-semibold">95%</span>
                </div>
                <div className="w-full h-1.5 bg-[#111111] rounded-full overflow-hidden p-[1px] border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#8b0000] to-[#ff3131] w-[95%] rounded-full" />
                </div>
              </div>

              {/* Metric 2 */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">COMPUTATIONAL ANALYSIS</span>
                  <span className="text-white font-semibold">90%</span>
                </div>
                <div className="w-full h-1.5 bg-[#111111] rounded-full overflow-hidden p-[1px] border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#8b0000] to-[#ff3131] w-[90%] rounded-full" />
                </div>
              </div>

              {/* Metric 3 */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">DASHBOARD INTEGRITY</span>
                  <span className="text-white font-semibold">98%</span>
                </div>
                <div className="w-full h-1.5 bg-[#111111] rounded-full overflow-hidden p-[1px] border border-white/5">
                  <div className="h-full bg-gradient-to-r from-[#8b0000] to-[#ff3131] w-[98%] rounded-full" />
                </div>
              </div>

            </div>

            {/* Core Values / Bullet Highlights */}
            <div className="mt-8 border-t border-white/5 pt-6 grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <Database className="w-4 h-4 text-[#ff3131] mb-1" />
                <span className="text-[10px] font-cyber text-white uppercase tracking-wider">STRUCTURED DATA</span>
                <span className="text-[9px] text-zinc-500 font-mono">CLEAN & AGGREGATE</span>
              </div>
              <div className="flex flex-col gap-1">
                <Award className="w-4 h-4 text-[#ff3131] mb-1" />
                <span className="text-[10px] font-cyber text-white uppercase tracking-wider">BUSINESS INTELLIGENCE</span>
                <span className="text-[9px] text-zinc-500 font-mono">ACTIONABLE DATA INSIGHTS</span>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
