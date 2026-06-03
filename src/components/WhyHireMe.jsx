"use client";
import React from "react";
import { motion as motionDiv } from "framer-motion";
import { Database, LineChart, Cpu, Sparkles, BookOpen, ShieldCheck } from "lucide-react";

const advantages = [
  {
    title: "SQL + Python + Power BI Combination",
    desc: "Seamless integration of relational databases, scientific data cleansing scripts, and enterprise-grade BI dashboards.",
    icon: Database,
    code: "VAL_STACK: SQL_PY_PBI"
  },
  {
    title: "Business Intelligence & Dashboard Development",
    desc: "Mastery of advanced DAX modeling, data modeling, dynamic partitioning, and matching visuals directly to executive targets.",
    icon: LineChart,
    code: "VAL_STACK: BI_REPORT"
  },
  {
    title: "Data Cleaning & EDA Expertise",
    desc: "Rigorous exploratory data analysis using Pandas, structuring anomalies, handling outliers, and building clean data lakes.",
    icon: ShieldCheck,
    code: "VAL_STACK: EDA_CLEANSE"
  },
  {
    title: "AI-Assisted Analytics Workflows",
    desc: "Optimizing database queries and generating analytics routines via advanced LLM prompting, custom GPTs, and automated workflows.",
    icon: Cpu,
    code: "VAL_STACK: AI_AUTOMATION"
  },
  {
    title: "KPI Reporting & Data Visualization",
    desc: "Translating raw technical columns into clean high-level KPIs, executive tables, and user-friendly visual reports.",
    icon: Sparkles,
    code: "VAL_STACK: KPI_METRIC"
  },
  {
    title: "Continuous Learning Mindset",
    desc: "Constantly testing beta packages, exploring query optimization algorithms, and upgrading analytic paradigms.",
    icon: BookOpen,
    code: "VAL_STACK: OPTIMIZATION"
  }
];

export default function WhyHireMe() {
  return (
    <section id="why-hire-me" className="py-20 px-4 relative overflow-hidden">
      {/* Visual diagnostic background lines */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none opacity-[0.035]">
        <svg className="w-full h-full text-[#ff3131]" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="0" x2="10%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 9" />
          <line x1="90%" y1="0" x2="90%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 9" />
          <circle cx="10%" cy="40%" r="2" fill="currentColor" />
          <circle cx="90%" cy="75%" r="2" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [ANALYST_ADVANTAGE]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">05.</span> WHY_HIRE_ME
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        {/* Advantage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, i) => {
            const IconComp = adv.icon;
            return (
              <motionDiv.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                key={adv.title}
                className="glass-panel p-6 rounded-md border border-[rgba(255,49,49,0.12)] glass-panel-hover flex flex-col justify-between group h-[220px] relative overflow-hidden"
              >
                {/* Visual neon lines */}
                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#ff3131]/30 group-hover:border-[#ff3131] group-hover:shadow-neon transition-colors" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#ff3131]/30 group-hover:border-[#ff3131] group-hover:shadow-neon transition-colors" />
                
                {/* Visual glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(255,49,49,0.02)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#ff3131]/5 border border-[#ff3131]/15 group-hover:border-[#ff3131]/30 rounded-sm transition-all duration-300">
                      <IconComp className="w-4 h-4 text-[#ff3131] group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="font-cyber text-xs md:text-sm font-bold text-white uppercase group-hover:text-[#ff3131] transition-colors leading-snug">
                      {adv.title}
                    </h3>
                  </div>
                  <p className="text-[11px] md:text-xs text-zinc-400 font-sans leading-relaxed">
                    {adv.desc}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[8px] font-mono text-zinc-600 group-hover:text-[#ff3131]/55 transition-colors select-none">
                  <span>{adv.code}</span>
                  <span>[VERIFIED_NODE]</span>
                </div>
              </motionDiv.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
