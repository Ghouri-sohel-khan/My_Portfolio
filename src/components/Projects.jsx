"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Database, Terminal, Globe, Layout, Users, ShoppingCart, BookOpen } from "lucide-react";

const Github = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Expanded Project Data with Dataset Size, Project Category, and Case Study mappings
const projects = [
  {
    title: "Sales Dashboards Using Claude AI",
    desc: "Built AI-assisted sales dashboards that transform raw business data into interactive visual reports and KPI-driven insights.",
    tech: ["Power BI", "Excel", "Claude AI"],
    category: "Business Intelligence",
    dataset: "250,000+ Records",
    icon: Database,
    codeUrl: "https://github.com/Ghouri-sohel-khan",
    liveUrl: "https://github.com/Ghouri-sohel-khan",
    caseStudyUrl: "https://github.com/Ghouri-sohel-khan"
  },
  {
    title: "Build Personal ChatGPT Website",
    desc: "Developed an AI-powered personal ChatGPT website with modern UI, custom prompts, and conversational features.",
    tech: ["React", "Next.js", "OpenAI API"],
    category: "AI Systems",
    dataset: "N/A (API Integrated)",
    icon: Globe,
    codeUrl: "https://github.com/Ghouri-sohel-khan",
    liveUrl: "https://github.com/Ghouri-sohel-khan",
    caseStudyUrl: "https://github.com/Ghouri-sohel-khan"
  },
  {
    title: "Websites & Apps Using Vibe Coding",
    desc: "Created responsive websites and web applications using AI-assisted Vibe Coding workflows for rapid development and deployment.",
    tech: ["AI Workflows", "Vite", "Cursor AI"],
    category: "AI Development",
    dataset: "Dynamic Contexts",
    icon: Terminal,
    codeUrl: "https://github.com/Ghouri-sohel-khan",
    liveUrl: "https://github.com/Ghouri-sohel-khan",
    caseStudyUrl: "https://github.com/Ghouri-sohel-khan"
  },
  {
    title: "Customer Sales Performance Analysis",
    desc: "Analyzed retail sales data using Python and Pandas, identifying revenue-driving products and business opportunities.",
    tech: ["Python", "Pandas", "Matplotlib"],
    category: "Exploratory Data Analysis",
    dataset: "50,000+ Transactions",
    icon: Layout,
    codeUrl: "https://github.com/Ghouri-sohel-khan",
    liveUrl: "https://github.com/Ghouri-sohel-khan",
    caseStudyUrl: "https://github.com/Ghouri-sohel-khan"
  },
  {
    title: "HR Attrition Dashboard",
    desc: "Built an interactive Power BI dashboard for employee attrition analysis with dynamic filters and KPI tracking.",
    tech: ["Power BI", "DAX", "SQL Server"],
    category: "People Analytics",
    dataset: "15,000 Records",
    icon: Users,
    codeUrl: "https://github.com/Ghouri-sohel-khan",
    liveUrl: "https://github.com/Ghouri-sohel-khan",
    caseStudyUrl: "https://github.com/Ghouri-sohel-khan"
  },
  {
    title: "SQL E-Commerce Order Analysis",
    desc: "Performed advanced SQL analysis on e-commerce datasets using JOINs, CTEs, and window functions.",
    tech: ["SQL", "MySQL", "Excel Pivot"],
    category: "E-Commerce Analytics",
    dataset: "120,000+ Orders",
    icon: ShoppingCart,
    codeUrl: "https://github.com/Ghouri-sohel-khan",
    liveUrl: "https://github.com/Ghouri-sohel-khan",
    caseStudyUrl: "https://github.com/Ghouri-sohel-khan"
  }
];

const ProjectsBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none opacity-[0.06]">
      {/* Moving digital grid line */}
      <div className="absolute top-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff3131] to-transparent animate-[pulse_4s_infinite]" />
      <div className="absolute top-[60%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff3131] to-transparent animate-[pulse_6s_infinite]" />
      
      {/* Morphing waves */}
      <svg className="absolute bottom-0 left-0 w-full h-[30%] text-[#ff3131] opacity-70" viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none">
        <path
          d="M0,96 C280,160 560,32 840,128 C1120,224 1400,96 1440,64 L1440,200 L0,200 Z"
          fill="rgba(255, 49, 49, 0.12)"
        />
        <path
          d="M0,160 C320,64 640,192 960,96 C1280,0 1380,128 1440,160 L1440,200 L0,200 Z"
          fill="none"
          stroke="rgba(255, 49, 49, 0.3)"
          strokeWidth="1.5"
        />
      </svg>
      
      {/* Floating Project Distribution Chart Widget */}
      <div className="absolute top-[18%] right-[4%] w-32 h-32 glass-panel border-[#ff3131]/10 p-2.5 flex flex-col justify-between hidden xl:flex uppercase opacity-80 animate-[float_6s_ease-in-out_infinite]">
        <span className="text-[7px] font-mono text-zinc-500 tracking-wider">PROJECT_DISTRIBUTION</span>
        <div className="flex items-center justify-center my-1 relative">
          <svg className="w-14 h-14 text-[#ff3131] animate-[spin_30s_linear_infinite]" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#111" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="50 50" strokeDashoffset="0" />
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#9b0000" strokeWidth="2.5" strokeDasharray="30 70" strokeDashoffset="50" />
          </svg>
          <span className="absolute text-[8px] font-mono text-white/80 font-bold">50% BI</span>
        </div>
        <div className="flex justify-between text-[6px] font-mono text-zinc-500">
          <span>CATEGORIES</span>
          <span className="text-[#ff3131]/80 font-bold">ACTIVE</span>
        </div>
      </div>

      {/* Floating Project Status Table */}
      <div className="absolute bottom-[25%] left-[4%] glass-panel border-[#ff3131]/10 p-2.5 rounded-sm font-mono text-[7px] text-zinc-500 select-none hidden lg:block opacity-60">
        <div className="text-[8px] font-cyber text-[#ff3131]/80 border-b border-[#ff3131]/20 pb-1 mb-1.5 uppercase">QUERY_OPTIMIZATION_LOG</div>
        <div>SYS_REDUX_01: IN_INDEX [DAX_OK]</div>
        <div>SYS_REDUX_02: JOIN_JOIN [SQL_OK]</div>
        <div>SYS_REDUX_03: OUT_SYNC [BI_OK]</div>
      </div>

      {/* HUD crosshair markers */}
      <div className="absolute top-12 left-12 w-6 h-6 border border-[#ff3131]/20 flex items-center justify-center font-mono text-[8px] text-[#ff3131]/20">
        +
      </div>
      <div className="absolute bottom-20 right-12 w-6 h-6 border border-[#ff3131]/20 flex items-center justify-center font-mono text-[8px] text-[#ff3131]/20">
        SYS_BI_MARKER_03
      </div>
    </div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      <ProjectsBackground />
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [DEPLOYED_REPOSITORIES]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">03.</span> ARCHIVE_PROJECTS
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const IconComp = project.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                key={project.title}
                className="glass-panel p-5 rounded-md border border-[rgba(255,49,49,0.12)] glass-panel-hover flex flex-col justify-between group h-[400px] relative overflow-hidden"
              >
                {/* Visual Glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(255,49,49,0.03)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Corner detail decoration */}
                <div className="absolute top-0 right-0 w-3 h-[1px] bg-[#ff3131]/30 group-hover:bg-[#ff3131] transition-colors" />
                <div className="absolute top-0 right-0 w-[1px] h-3 bg-[#ff3131]/30 group-hover:bg-[#ff3131] transition-colors" />

                {/* Top Section */}
                <div className="flex flex-col gap-3">
                  {/* Category & Dataset Info Header */}
                  <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500 uppercase tracking-wider border-b border-white/5 pb-2">
                    <span>CAT: {project.category}</span>
                    <span className="text-[#ff3131]/80">VOL: {project.dataset}</span>
                  </div>

                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-sm bg-[#ff3131]/5 border border-[#ff3131]/20 flex items-center justify-center group-hover:border-[#ff3131]/40 transition-colors">
                      <IconComp className="w-5 h-5 text-[#ff3131] group-hover:scale-115 transition-transform" />
                    </div>
                    <span className="text-[8px] font-mono text-zinc-600 group-hover:text-[#ff3131]/50 transition-colors">
                      SYS_NODE: 0x0{i+1}A
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-cyber text-xs md:text-sm tracking-wide font-bold text-white uppercase group-hover:text-[#ff3131] transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-[11px] md:text-xs text-zinc-400 font-sans leading-relaxed line-clamp-3">
                      {project.desc}
                    </p>
                  </div>
                </div>

                {/* Mid Section: Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mt-2 pt-3 border-t border-white/5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded-sm border border-white/5 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Bottom Section: Three Action Buttons */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5 text-[10px] font-cyber">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#ff3131]/5 hover:bg-[#ff3131]/10 border border-[#ff3131]/25 hover:border-[#ff3131] text-zinc-300 hover:text-white transition-all duration-300 rounded-sm hover:shadow-neon"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GITHUB
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#ff3131]/5 hover:bg-[#ff3131]/10 border border-[#ff3131]/25 hover:border-[#ff3131] text-zinc-300 hover:text-white transition-all duration-300 rounded-sm hover:shadow-neon"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    LIVE_DEMO
                  </a>
                  <a
                    href={project.caseStudyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[#ff3131]/5 hover:bg-[#ff3131]/10 border border-[#ff3131]/25 hover:border-[#ff3131] text-zinc-300 hover:text-white transition-all duration-300 rounded-sm hover:shadow-neon"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    CASE_STUDY
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
