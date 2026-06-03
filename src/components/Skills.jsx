"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, BarChart3, FileSpreadsheet, LineChart, Cpu } from "lucide-react";

const SkillsBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = canvas.getBoundingClientRect().width || canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.getBoundingClientRect().height || canvas.offsetHeight || 800);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.getBoundingClientRect().width || canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.getBoundingClientRect().height || canvas.offsetHeight || 800;
    };
    window.addEventListener("resize", handleResize);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const words = ["SQL", "PY", "BI", "AI", "EDA", "KPI", "DB", "R", "0", "1", "AWS", "DF", "JSON", "CSV"];
    const fontSize = 11;
    const columns = Math.floor(width / 24);
    const drops = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(255, 49, 49, 0.05)";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = words[Math.floor(Math.random() * words.length)];
        const x = i * 24;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.985) {
          drops[i] = 0;
        }

        if (!reducedMotion) {
          drops[i] += 0.5;
        }
      }

      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    if (reducedMotion) {
      ctx.fillStyle = "rgba(5, 5, 5, 1)";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 49, 49, 0.03)";
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < height / fontSize; j += 4) {
          const text = words[Math.floor(Math.random() * words.length)];
          ctx.fillText(text, i * 24, j * fontSize);
        }
      }
    } else {
      draw();
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none select-none overflow-hidden">
      {/* Canvas text rain */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40" />

      {/* Technology grid (cyber grid lines for Skills section) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,49,49,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,49,49,0.02)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />

      {/* Floating Skill Diagnostic Telemetry Overlay */}
      <div className="absolute bottom-[15%] right-[5%] font-mono text-[7px] text-[#ff3131]/25 border border-[#ff3131]/10 p-2.5 rounded-sm hidden lg:block uppercase bg-[#0a0606]/85 backdrop-blur-md">
        <div className="text-[8px] font-cyber text-white/50 border-b border-[#ff3131]/20 pb-0.5 mb-1.5 font-bold">COMPUTATIONAL_METRICS</div>
        <div>SQL_PARSING_INTEGRITY: 90%</div>
        <div>PY_DATA_MODEL_CLEANSE: 85%</div>
        <div>BI_DAX_MEASURE_SYNTAX: 88%</div>
        <div>AI_PROMPT_CONGRUENCE: 90%</div>
      </div>
    </div>
  );
};

// Categorized Skills Data adjusted to match user's exact diagnostic scores
const skillCategories = [
  {
    title: "Programming",
    icon: Code2,
    skills: [
      { name: "SQL", level: 90 },
      { name: "Python", level: 85 }
    ]
  },
  {
    title: "BI Tools",
    icon: BarChart3,
    skills: [
      { name: "Power BI", level: 88 },
      { name: "Tableau", level: 75 }
    ]
  },
  {
    title: "Excel Specialization",
    icon: FileSpreadsheet,
    skills: [
      { name: "Excel", level: 90 },
      { name: "Pivot Tables", level: 90 },
      { name: "VLOOKUP & Formulas", level: 88 }
    ]
  },
  {
    title: "Analytics Core",
    icon: LineChart,
    skills: [
      { name: "Data Cleaning", level: 94 },
      { name: "Statistics", level: 80 },
      { name: "EDA (Exploratory Data)", level: 88 },
      { name: "Data Visualization", level: 88 },
      { name: "KPI Reporting", level: 95 }
    ]
  },
  {
    title: "AI Tools & Workflows",
    icon: Cpu,
    skills: [
      { name: "ChatGPT", level: 95 },
      { name: "Claude AI", level: 92 },
      { name: "Gemini", level: 90 },
      { name: "GitHub Copilot", level: 88 }
    ]
  }
];

// Interactive 3D Tilt Card Component
function SkillCard({ category, i }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const normalizedX = (x / rect.width) - 0.5;
    const normalizedY = (y / rect.height) - 0.5;
    
    setRotateX(-normalizedY * 12);
    setRotateY(normalizedX * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const IconComp = category.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.1 }}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d"
      }}
      className="glass-panel p-6 rounded-md border border-[rgba(255,49,49,0.12)] glass-panel-hover flex flex-col gap-6 select-none cursor-pointer relative"
    >
      {/* Visual neon lines */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff3131]/20 group-hover:border-[#ff3131] transition-colors" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff3131]/20 group-hover:border-[#ff3131] transition-colors" />

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/5 pb-4" style={{ transform: "translateZ(20px)" }}>
        <div className="p-2 bg-[#ff3131]/10 rounded-sm border border-[#ff3131]/25">
          <IconComp className="w-5 h-5 text-[#ff3131]" />
        </div>
        <h3 className="font-cyber text-sm tracking-wider text-white font-bold uppercase">
          {category.title}
        </h3>
      </div>

      {/* Skills list inside category */}
      <div className="flex flex-col gap-4" style={{ transform: "translateZ(10px)" }}>
        {category.skills.map((skill) => (
          <div key={skill.name} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-zinc-300 font-semibold tracking-wide uppercase">{skill.name}</span>
              <span className="text-[#ff3131] font-bold">{skill.level}%</span>
            </div>
            
            {/* Progress Bar Container (HUD segmented cell diagnostic) */}
            <div className="w-full h-3 bg-black/90 p-[1.5px] border border-[#ff3131]/20 relative overflow-hidden flex items-center">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
                className="h-full bg-gradient-to-r from-[#8b0000] via-[#ff3131] to-[#ff3131]"
                style={{
                  boxShadow: "0 0 8px rgba(255, 49, 49, 0.45)"
                }}
              />
              {/* Segment cell dividers */}
              <div className="absolute inset-0 flex justify-between pointer-events-none px-[1px]">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <div key={idx} className="w-[1.5px] h-full bg-[#050505]" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative details */}
      <div className="absolute bottom-2 right-3 text-[8px] font-mono text-zinc-600 select-none">
        NODE_VAL_SET_{i+1}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      <SkillsBackground />
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [CAPABILITY_MATRIX]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">02.</span> SKILLSET_DIAGNOSTIC
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} i={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
