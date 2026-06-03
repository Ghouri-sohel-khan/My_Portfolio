"use client";
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, BookOpen, BarChart2, Cpu, GraduationCap, Radio } from "lucide-react";

const timelineData = [
  {
    title: "Continuous Learning & Optimization",
    category: "Learning",
    icon: BookOpen,
    date: "Present",
    desc: "Keeping up to date with new Python packages, advanced DAX modeling, SQL query optimizations, and prompt engineering paradigms.",
    stage: "STAGE_05",
    status: "ACTIVE_MONITOR"
  },
  {
    title: "Business Intelligence Skills Integration",
    category: "Specialization",
    icon: GraduationCap,
    date: "2025 - Present",
    desc: "Mastering advanced dashboard metrics, cohort retention charts, ETL schemas, and aligning BI visuals with executive KPIs.",
    stage: "STAGE_04",
    status: "NOMINAL_SYNC"
  },
  {
    title: "Dashboard Development Phase",
    category: "Engineering",
    icon: BarChart2,
    date: "2024",
    desc: "Building extensive datasets, dashboard components, and interactive visuals using Power BI, Tableau, and Excel spreadsheets.",
    stage: "STAGE_03",
    status: "COMPLETE_ARCHIVE"
  },
  {
    title: "AI Analytics Projects",
    category: "AI Workflows",
    icon: Cpu,
    date: "2023 - 2024",
    desc: "Implementing automated data extraction scripts and creating data chatbots leveraging Claude, ChatGPT API, and Copilot.",
    stage: "STAGE_02",
    status: "COMPLETE_ARCHIVE"
  },
  {
    title: "Data Analytics Learning Journey",
    category: "Foundation",
    icon: Briefcase,
    date: "2023",
    desc: "Acquiring strong credentials in SQL syntax, Pandas/Matplotlib/Seaborn scripting, pivot summaries, and data structure modeling.",
    stage: "STAGE_01",
    status: "COMPLETE_ARCHIVE"
  }
];

const TimelineBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none opacity-[0.05]">
      <svg className="w-full h-full text-[#ff3131]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff3131" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff3131" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff3131" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Vertical tracking grid lines */}
        <line x1="15%" y1="0" x2="15%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 15" />
        <line x1="85%" y1="0" x2="85%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 15" />
        
        {/* Circle junctions on vertical grids */}
        <circle cx="15%" cy="20%" r="2" fill="currentColor" />
        <circle cx="15%" cy="60%" r="2" fill="currentColor" />
        <circle cx="85%" cy="40%" r="2" fill="currentColor" />
        <circle cx="85%" cy="80%" r="2" fill="currentColor" />
        
        {/* Curving data flow pathway */}
        <path
          d="M 120,0 Q 280,250 120,500 T 120,1000 T 280,1500"
          fill="none"
          stroke="url(#flowGrad)"
          strokeWidth="1.5"
          strokeDasharray="200 400"
          className="animate-[pulse_8s_linear_infinite]"
        />
      </svg>
      
      {/* Floating chronological telemetry schema logs */}
      <div className="absolute top-[30%] left-[3%] font-mono text-[7px] text-[#ff3131]/25 border-l border-[#ff3131]/10 pl-2 pointer-events-none hidden xl:block">
        <div>CREATE TABLE timeline_schema (</div>
        <div className="pl-2">milestone_id INT PRIMARY KEY,</div>
        <div className="pl-2">phase_title VARCHAR(100),</div>
        <div className="pl-2">status_completed BOOLEAN</div>
        <div>);</div>
      </div>
      
      <div className="absolute bottom-[25%] right-[3%] font-mono text-[7px] text-[#ff3131]/25 border-r border-[#ff3131]/10 pr-2 text-right pointer-events-none hidden xl:block">
        <div>INSERT INTO timeline_schema VALUES (</div>
        <div>  5, 'Continuous Optimization', true</div>
        <div>);</div>
      </div>
    </div>
  );
};

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 px-4 relative overflow-hidden">
      <TimelineBackground />
      <div className="max-w-4xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [HISTORICAL_LOGS]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">04.</span> JOURNEY_TIMELINE
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        {/* Timeline body */}
        <div className="relative border-l-2 border-[#ff3131]/25 pl-8 ml-4 md:ml-12 flex flex-col gap-12">
          
          {/* Vertical Glowing Line filler (grows on hover / scroll vibe) */}
          <div className="absolute top-0 left-[-2.5px] bottom-0 w-[3px] bg-gradient-to-b from-[#ff3131] via-[#9b0000] to-transparent shadow-neon opacity-60" />

          {timelineData.map((item, i) => {
            const IconComp = item.icon;
            const isCompleted = item.status.includes("COMPLETE");
            return (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                key={item.title}
                className="relative group cursor-default"
              >
                {/* Timeline node dot with neon glow */}
                <div className="absolute left-[-43px] top-1 w-6.5 h-6.5 rounded-full bg-black border border-[#ff3131]/60 group-hover:border-[#ff3131] flex items-center justify-center group-hover:bg-[#ff3131]/10 transition-all duration-300 shadow-[0_0_8px_rgba(255,49,49,0.3)] group-hover:shadow-[0_0_15px_rgba(255,49,49,0.6)]">
                  <IconComp className="w-3.5 h-3.5 text-[#ff3131] transition-transform duration-300 group-hover:scale-110" />
                </div>
                
                {/* Card */}
                <div className="glass-panel p-5 rounded-md border border-[rgba(255,49,49,0.12)] glass-panel-hover relative overflow-hidden">
                  
                  {/* Decorative corner highlights */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff3131]/20 group-hover:border-[#ff3131]/60 transition-colors" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff3131]/20 group-hover:border-[#ff3131]/60 transition-colors" />

                  {/* Glowing connector shadow */}
                  <div className="absolute left-[-8px] top-3.5 w-2 h-[1px] bg-[#ff3131] opacity-65" />

                  {/* Header info - mission status style */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2 border-b border-white/5 pb-2 text-[8px] font-mono tracking-widest uppercase">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${isCompleted ? "bg-emerald-500" : "bg-[#ff3131] animate-pulse"}`} />
                      <span className={isCompleted ? "text-emerald-500/80" : "text-[#ff3131]/80"}>
                        {item.status}
                      </span>
                    </div>
                    <div className="text-zinc-500 font-bold flex items-center gap-2">
                      <span>{item.stage}</span>
                      <span>|</span>
                      <span>{item.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-cyber text-xs md:text-sm tracking-wide font-bold text-white uppercase group-hover:text-[#ff3131] transition-colors mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] md:text-xs text-zinc-400 font-sans leading-relaxed">
                    {item.desc}
                  </p>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
