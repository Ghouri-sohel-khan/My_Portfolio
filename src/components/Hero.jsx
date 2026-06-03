"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, BarChart2, PieChart, Activity, Cpu, Code, Database } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import Image from "next/image";

const titles = [
  "Data Analyst",
  "Power BI Developer",
  "Python Analyst",
  "SQL Specialist",
  "AI-Augmented Analytics Professional",
];

const stats = [
  { name: "SQL", level: 92 },
  { name: "Python", level: 88 },
  { name: "Power BI", level: 95 },
  { name: "Tableau", level: 85 },
  { name: "Advanced Excel", level: 90 },
  { name: "Statistics", level: 82 },
  { name: "AI Analytics", level: 90 },
];

const kpis = [
  { label: "Dashboards Created", value: "20+", desc: "Interactive BI solutions", icon: BarChart2 },
  { label: "Data Projects", value: "3+", desc: "Python, SQL & EDA pipelines", icon: Code },
  { label: "SQL Queries Written", value: "1K+", desc: "Optimized queries & CTEs", icon: Database },
  { label: "AI Workflows Built", value: "5+", desc: "Agentic prompts & integrations", icon: Cpu },
];

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none opacity-[0.04]">
      {/* Heavy Command Center HUD Grids */}
      <svg className="w-full h-full text-[#ff3131]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="heavyGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 9" />
            <circle cx="80" cy="80" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heavyGrid)" />
        
        {/* Large Diagnostic Circular Outlines */}
        <circle cx="50%" cy="50%" r="300" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 20" className="animate-[spin_120s_linear_infinite]" />
        <circle cx="50%" cy="50%" r="450" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="10 30" className="animate-[spin_180s_linear_infinite_reverse]" />
        
        {/* Floating crosshairs */}
        <path d="M 100 100 L 120 100 M 100 100 L 100 120" stroke="currentColor" strokeWidth="1" />
        <path d="M 900 100 L 880 100 M 900 100 L 900 120" stroke="currentColor" strokeWidth="1" />
      </svg>
      
      {/* Neon telemetry readouts */}
      <div className="absolute top-[12%] left-[4%] font-mono text-[7px] text-[#ff3131] border border-[#ff3131]/20 p-2 rounded-sm uppercase bg-black/40 hidden sm:block">
        <div>SYS_PORTAL: READY</div>
        <div>BANDWIDTH: NOMINAL</div>
        <div>DIAGNOSTICS: OK</div>
      </div>
    </div>
  );
};

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const listener = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Typewriter effect
  useEffect(() => {
    let timer;
    const fullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 30 : 70;
    
    if (!isDeleting && currentText === fullText) {
      // Wait before starting to delete
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? fullText.substring(0, prev.length - 1)
            : fullText.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }
    
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      <HeroBackground />
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start order-2 lg:order-1">
          {/* Welcome Tag */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-[#ff3131]/30 bg-[#ff3131]/5 text-xs font-mono tracking-wider text-[#ff3131] rounded-sm uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-[#ff3131] glow-pulse" />
            ANALYST_PROFILE_ONLINE
          </motion.div>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[10px] md:text-xs font-cyber tracking-[0.4em] text-[rgba(255,49,49,0.7)] uppercase"
            >
              DATA INTEGRATOR & BI DEVELOPER
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-extrabold font-cyber tracking-tight text-white uppercase glitch-text"
            >
              Ghouri Sohel Khan
            </motion.h1>
          </div>

          {/* Typewriter Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-10 flex items-center"
          >
            <span className="font-cyber text-md md:text-2xl font-semibold text-[#ff3131] glow-text-red">
              {currentText}
            </span>
            <span className="w-2 h-6 md:h-8 bg-[#ff3131] ml-1.5 animate-pulse" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base text-zinc-400 max-w-lg leading-relaxed font-sans"
          >
            &ldquo;Turning Raw Data Into Actionable Business Insights&rdquo;
            <br />
            Bridging the gap between databases, visual models, and business objectives using modern tools and AI assistance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-2"
          >
            <a
              href="#projects"
              className="relative inline-flex items-center gap-2 px-6 py-3 bg-[#ff3131] hover:bg-[#c32020] text-white font-cyber text-xs tracking-wider transition-all duration-300 rounded-sm hover:shadow-neon-strong group"
            >
              VIEW PROJECTS
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#ff3131]/30 hover:border-[#ff3131] bg-[#ff3131]/5 hover:bg-[#ff3131]/10 text-white font-cyber text-xs tracking-wider transition-all duration-300 rounded-sm hover:shadow-neon"
            >
              CONTACT ME
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Downloading resume (simulated)...");
              }}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-[#ff3131] font-mono transition-colors tracking-wide ml-2"
            >
              <Download className="w-3.5 h-3.5" />
              DOWNLOAD_RESUME
            </a>
          </motion.div>

          {/* Live Skill Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start mt-6 max-w-xl"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.name}
                className="text-[10px] font-mono tracking-wider px-2.5 py-1 glass-panel border-[rgba(255,49,49,0.15)] text-[rgba(255,255,255,0.85)] rounded-sm flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff3131]" />
                {stat.name}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Premium 3D-like HUD Centerpiece with integrated portrait image */}
        <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2 relative h-[380px] md:h-[450px]">
          
          {/* Animated Glowing Outer Ring */}
          <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-dashed border-[#ff3131]/15 animate-[spin_40s_linear_infinite]" />
          <div className="absolute w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full border border-double border-[#ff3131]/10 animate-[spin_25s_linear_infinite_reverse]" />
          
          {/* Glowing Red Aura */}
          <div className="absolute w-[200px] h-[200px] md:w-[260px] md:h-[260px] rounded-full bg-[#ff3131]/5 blur-[60px] pointer-events-none glow-pulse" />

          {/* Centerpiece Container framing both HUD reticle and portrait */}
          <div className="relative w-[240px] h-[340px] md:w-[300px] md:h-[420px] flex items-center justify-center">
            
            {/* 1. PORTRAIT IMAGE LAYER (Framed in glassmorphism with slow breathing float) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: reducedMotion ? 0 : [0, -8, 0]
              }}
              transition={{ 
                scale: { duration: 1, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 1 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-[200px] h-[300px] md:w-[260px] md:h-[380px] rounded-md p-1.5 bg-[#0a0606]/65 backdrop-blur-md border border-[#ff3131]/20 shadow-[0_0_15px_rgba(255,49,49,0.15)] overflow-hidden z-10 flex items-center justify-center"
            >
              <div className="w-full h-full rounded-sm overflow-hidden relative">
                <Image
                  src="/hero-portrait.jpg"
                  alt="Ghouri Sohel Khan - Data Analyst"
                  fill
                  priority
                  className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                  sizes="(max-width: 768px) 200px, 260px"
                />
                {/* Vignette gradients to match red-black command center styling */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#000_95%)] opacity-35" />
                {/* Embedded holographic scanlines */}
                <div className="absolute inset-0 scanline opacity-25 pointer-events-none" />
              </div>
            </motion.div>

            {/* 2. CIRCULAR HUD LAYER (Positioned on top with transparent center) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: reducedMotion ? 0 : [0, 8, 0]
              }}
              transition={{ 
                scale: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 },
                opacity: { duration: 1, delay: 0.1 },
                y: { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-[220px] h-[220px] md:w-[280px] md:h-[280px] rounded-full p-2 absolute z-25 bg-transparent border border-[#ff3131]/25 shadow-[0_0_20px_rgba(255,49,49,0.12)] pointer-events-none flex items-center justify-center scale-95"
            >
              {/* Radial shader lines */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000_98%)] opacity-40 rounded-full" />

              {/* HUD scan reticle vectors */}
              <div className="w-full h-full rounded-full relative overflow-hidden flex items-center justify-center">
                <svg className="w-full h-full text-[#ff3131] opacity-75 animate-pulse" viewBox="0 0 100 100">
                  {/* Outer Rings */}
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#ff3131" strokeWidth="0.5" strokeDasharray="5 5" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#ff3131" strokeWidth="1" />
                  
                  {/* Crosshair Matrix */}
                  <path d="M50 15 L50 85 M15 50 L85 50" stroke="#ff3131" strokeWidth="0.5" opacity="0.3" />
                  
                  {/* Target Bounds */}
                  <circle cx="50" cy="50" r="28" fill="none" stroke="#ff3131" strokeWidth="0.5" opacity="0.5" />
                  <circle cx="50" cy="50" r="16" fill="none" stroke="#ff3131" strokeWidth="1.5" strokeDasharray="8 4" />
                  <circle cx="50" cy="50" r="8" fill="#ff3131" opacity="0.2" />
                  
                  {/* Diagnostic Nodes */}
                  <circle cx="50" cy="22" r="2" fill="#ff3131" />
                  <circle cx="50" cy="78" r="2" fill="#ff3131" />
                  <circle cx="22" cy="50" r="2" fill="#ff3131" />
                  <circle cx="78" cy="50" r="2" fill="#ff3131" />
                  
                  <circle cx="31" cy="31" r="1.5" fill="#ff3131" />
                  <circle cx="69" cy="31" r="1.5" fill="#ff3131" />
                  <circle cx="31" cy="69" r="1.5" fill="#ff3131" />
                  <circle cx="69" cy="69" r="1.5" fill="#ff3131" />

                  {/* Curving Data Traces */}
                  <path d="M30 50 A 20 20 0 0 1 70 50" fill="none" stroke="#ff3131" strokeWidth="1" strokeDasharray="3 3" />
                  <path d="M35 50 A 15 15 0 0 0 65 50" fill="none" stroke="#ff3131" strokeWidth="0.75" />
                </svg>

                {/* HUD telemetry text readings */}
                <div className="absolute top-6 left-0 right-0 text-center font-mono text-[7px] text-[#ff3131]/60 tracking-widest uppercase">
                  NODE_SYS_ACTIVE
                </div>
                <div className="absolute bottom-6 left-0 right-0 text-center font-mono text-[7px] text-[#ff3131]/60 tracking-widest uppercase">
                  G_SOHEL_KHAN_CORE
                </div>
              </div>
            </motion.div>

          </div>

          {/* Floating Widget 1: 3D-like Chart Card */}
          <motion.div
            initial={{ x: -100, y: -50, opacity: 0 }}
            animate={{ x: -60, y: -70, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute z-20 hidden sm:flex items-center gap-3 glass-panel p-3 border border-[#ff3131]/20 rounded-md floating-widget max-w-[170px]"
          >
            <div className="w-8 h-8 rounded-sm bg-[#ff3131]/10 flex items-center justify-center">
              <BarChart2 className="w-4 h-4 text-[#ff3131]" />
            </div>
            <div className="flex flex-col font-mono">
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider">SQL QUERY</span>
              <span className="text-xs font-bold text-white uppercase">OPTIMIZED</span>
              <span className="text-[8px] text-[#ff3131] tracking-wide">LATENCY: -45%</span>
            </div>
          </motion.div>

          {/* Floating Widget 2: Analytics KPI Card */}
          <motion.div
            initial={{ x: 100, y: 50, opacity: 0 }}
            animate={{ x: 60, y: 70, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute z-20 hidden sm:flex items-center gap-3 glass-panel p-3 border border-[#ff3131]/20 rounded-md floating-widget-delayed max-w-[170px]"
          >
            <div className="w-8 h-8 rounded-sm bg-[#ff3131]/10 flex items-center justify-center">
              <PieChart className="w-4 h-4 text-[#ff3131]" />
            </div>
            <div className="flex flex-col font-mono">
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider">BI INTEGRITY</span>
              <span className="text-xs font-bold text-white uppercase">SYNCED</span>
              <span className="text-[8px] text-[#ff3131] tracking-wide">ACCURACY: 99.8%</span>
            </div>
          </motion.div>

          {/* Floating Widget 3: Mini Activity Indicator */}
          <div className="absolute top-8 right-8 hidden md:flex items-center gap-2 glass-panel py-1.5 px-3 rounded-full border border-[#ff3131]/20 text-[9px] font-mono tracking-wider text-[rgba(255,255,255,0.7)] animate-pulse">
            <Activity className="w-3 h-3 text-[#ff3131]" />
            AI_STREAM_SYNCED
          </div>

        </div>
      </div>

      {/* Bottom Row: Animated KPI widgets */}
      <div className="max-w-7xl mx-auto w-full mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 z-10">
        {kpis.map((kpi, i) => {
          const IconComp = kpi.icon;
          return (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              key={kpi.label}
              className="glass-panel p-4 md:p-5 rounded-md border border-[rgba(255,49,49,0.12)] relative group overflow-hidden"
            >
              {/* Corner tech line decoration */}
              <div className="absolute top-0 right-0 w-4 h-[1px] bg-[#ff3131]/40" />
              <div className="absolute top-0 right-0 w-[1px] h-4 bg-[#ff3131]/40" />
              
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-2xl md:text-3xl font-extrabold font-cyber tracking-tight text-white group-hover:text-[#ff3131] transition-colors duration-300">
                    <AnimatedCounter value={kpi.value} />
                  </span>
                  <span className="text-[11px] md:text-xs font-cyber tracking-wide text-zinc-300 uppercase">
                    {kpi.label}
                  </span>
                </div>
                <div className="p-2 bg-[#ff3131]/5 border border-[#ff3131]/15 group-hover:border-[#ff3131]/40 rounded-sm transition-all duration-300">
                  <IconComp className="w-4 h-4 text-[#ff3131]" />
                </div>
              </div>
              <p className="text-[9px] md:text-[10px] text-zinc-500 font-mono mt-3 uppercase tracking-wide">
                {kpi.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
