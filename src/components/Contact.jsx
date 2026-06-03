"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Terminal } from "lucide-react";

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

const Linkedin = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const ContactBackground = () => {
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

    const particleCount = 20;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: Math.random() * -0.5 - 0.2,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        ctx.fillStyle = `rgba(255, 49, 49, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.0015;

          if (p.y < 0 || p.alpha <= 0) {
            p.x = Math.random() * width;
            p.y = height + 10;
            p.vx = (Math.random() - 0.5) * 0.2;
            p.vy = Math.random() * -0.5 - 0.2;
            p.alpha = Math.random() * 0.5 + 0.2;
          }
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
    <div
      className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none"
      style={{
        backgroundImage: "url('/contact-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay (75% opacity) for text readability */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-[1px]" />
      {/* Radial overlay for premium depth gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      
      {/* Sparks particles above image overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Floating Comms Telemetry Widget */}
      <div className="absolute bottom-[20%] right-[4%] w-32 h-16 glass-panel border-[#ff3131]/10 p-2 flex flex-col justify-between hidden xl:flex uppercase opacity-55 font-mono text-[7px] text-zinc-500 floating-widget">
        <span className="text-[6px] text-zinc-400">COMMS_LINK</span>
        <div className="flex items-center gap-1.5 text-emerald-500 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          ONLINE_SECURE
        </div>
        <div className="text-[5px] text-[#ff3131]/60">PORT: 443 | TLS: 1.3</div>
      </div>

      {/* Floating Query Ping Widget */}
      <div className="absolute top-[20%] left-[4%] w-32 h-16 glass-panel border-[#ff3131]/10 p-2 flex flex-col justify-between hidden lg:flex uppercase opacity-45 font-mono text-[7px] text-zinc-500 floating-widget-delayed">
        <span className="text-[6px] text-zinc-400">TRANSMISSION_SPEED</span>
        <div className="text-white font-bold">
          PING: 14ms
        </div>
        <div className="text-[5px] text-[#ff3131]/60">SERVER: AP-SOUTH-1</div>
      </div>
    </div>
  );
};

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden">
      <ContactBackground />
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header (Updated to 07) */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [SECURE_COMMUNICATION_LINK]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">07.</span> CONTACT_PORTAL
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Contact Info Detail Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-4 justify-between"
          >
            {/* Card 1: Direct COMMS */}
            <div className="glass-panel p-5 rounded-md border border-[rgba(255,49,49,0.12)] flex flex-col gap-4 relative">
              <div className="absolute top-0 right-0 w-3 h-[1px] bg-[#ff3131]/30" />
              <div className="absolute top-0 right-0 w-[1px] h-3 bg-[#ff3131]/30" />
              
              <h3 className="font-cyber text-[10px] tracking-widest text-[#ff3131] uppercase">
                DIRECT_COMMUNICATIONS
              </h3>
              
              <div className="flex flex-col gap-3 font-mono text-xs">
                {/* Email */}
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-sm bg-[#ff3131]/5 border border-[#ff3131]/20 flex items-center justify-center group-hover:border-[#ff3131] transition-colors">
                    <Mail className="w-4 h-4 text-[#ff3131]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-[9px] uppercase">EMAIL</span>
                    <a href="mailto:sghouri72@gmail.com" className="text-zinc-200 hover:text-[#ff3131] transition-colors">
                      sghouri72@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-sm bg-[#ff3131]/5 border border-[#ff3131]/20 flex items-center justify-center group-hover:border-[#ff3131] transition-colors">
                    <Phone className="w-4 h-4 text-[#ff3131]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-[9px] uppercase">PHONE</span>
                    <a href="tel:+918625867805" className="text-zinc-200 hover:text-[#ff3131] transition-colors">
                      +91 8625867805
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-sm bg-[#ff3131]/5 border border-[#ff3131]/20 flex items-center justify-center group-hover:border-[#ff3131] transition-colors">
                    <MapPin className="w-4 h-4 text-[#ff3131]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-[9px] uppercase">LOCATION</span>
                    <span className="text-zinc-200">
                      Hyderabad, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: AVAILABILITY STATUS (AVAILABLE FOR Checklist) */}
            <div className="glass-panel p-5 rounded-md border border-[rgba(255,49,49,0.12)] flex flex-col gap-4 relative">
              <div className="absolute top-0 right-0 w-3 h-[1px] bg-[#ff3131]/30" />
              <div className="absolute top-0 right-0 w-[1px] h-3 bg-[#ff3131]/30" />
              
              <h3 className="font-cyber text-[10px] tracking-widest text-[#ff3131] uppercase">
                AVAILABILITY_STATUS
              </h3>
              
              <div className="flex flex-col gap-2.5 font-mono text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  <span>Full-Time Roles</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  <span>Freelance Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  <span>Remote Work</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                  <span>Contract Opportunities</span>
                </div>
              </div>
            </div>

            {/* Card 3: Neural Social Networks */}
            <div className="glass-panel p-5 rounded-md border border-[rgba(255,49,49,0.12)] flex flex-col gap-4 relative">
              <h3 className="font-cyber text-[10px] tracking-widest text-[#ff3131] uppercase">
                INTEGRATED_NETWORKS
              </h3>
              
              <div className="flex flex-col gap-3 font-mono text-xs">
                {/* LinkedIn */}
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-sm bg-[#ff3131]/5 border border-[#ff3131]/20 flex items-center justify-center group-hover:border-[#ff3131] transition-colors">
                    <Linkedin className="w-4 h-4 text-[#ff3131]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-[9px] uppercase">LINKEDIN</span>
                    <a
                      href="https://linkedin.com/in/sohel-khan-046575200"
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-200 hover:text-[#ff3131] transition-colors"
                    >
                      sohel-khan-046575200
                    </a>
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-sm bg-[#ff3131]/5 border border-[#ff3131]/20 flex items-center justify-center group-hover:border-[#ff3131] transition-colors">
                    <Github className="w-4 h-4 text-[#ff3131]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-500 text-[9px] uppercase">GITHUB</span>
                    <a
                      href="https://github.com/Ghouri-sohel-khan"
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-200 hover:text-[#ff3131] transition-colors"
                    >
                      Ghouri-sohel-khan
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* System Info Deco */}
            <div className="glass-panel p-4 rounded-md border border-[rgba(255,49,49,0.12)] flex items-center gap-2 text-[10px] font-mono text-zinc-500">
              <Terminal className="w-4 h-4 text-[#ff3131] animate-pulse" />
              <span>LINK_STATUS: ENCRYPTED_TLS_1.3</span>
            </div>

          </motion.div>

          {/* Right: Glassmorphism Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-6 rounded-md border border-[rgba(255,49,49,0.15)] flex flex-col justify-between scanline"
          >
            <h3 className="font-cyber text-sm tracking-widest text-[#ff3131] mb-6 uppercase flex items-center gap-2">
              <Send className="w-4 h-4" /> TRANSMIT_SIGNAL
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1 justify-center">
              {/* Name */}
              <div className="flex flex-col gap-1.5 font-mono text-xs">
                <label className="text-zinc-400 uppercase">sender_identification</label>
                <input
                  type="text"
                  required
                  placeholder="ENTER NAME..."
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-[#111111]/80 border border-[rgba(255,49,49,0.2)] focus:border-[#ff3131] rounded-sm py-2.5 px-4 text-white placeholder-zinc-700 focus:outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5 font-mono text-xs">
                <label className="text-zinc-400 uppercase">sender_return_signal_address</label>
                <input
                  type="email"
                  required
                  placeholder="ENTER EMAIL ADDRESS..."
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-[#111111]/80 border border-[rgba(255,49,49,0.2)] focus:border-[#ff3131] rounded-sm py-2.5 px-4 text-white placeholder-zinc-700 focus:outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5 font-mono text-xs">
                <label className="text-zinc-400 uppercase">transmission_data</label>
                <textarea
                  required
                  rows="4"
                  placeholder="TYPE MESSAGE TO GHOURI SOHEL KHAN..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-[#111111]/80 border border-[rgba(255,49,49,0.2)] focus:border-[#ff3131] rounded-sm py-2.5 px-4 text-white placeholder-zinc-700 focus:outline-none resize-none transition-colors"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status !== "idle"}
                className={`relative inline-flex items-center justify-center py-3 border text-white font-cyber text-xs tracking-wider transition-all duration-300 rounded-sm ${
                  status === "success"
                    ? "bg-emerald-950/20 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    : status === "sending"
                    ? "bg-zinc-800 border-zinc-700 text-zinc-500 cursor-not-allowed"
                    : "bg-[#ff3131]/10 border-[#ff3131]/30 hover:border-[#ff3131] hover:bg-[#ff3131]/20 hover:shadow-neon"
                }`}
              >
                {status === "sending" ? "TRANSMITTING..." : status === "success" ? "TRANSMITTED_SUCCESSFULLY" : "SEND_MESSAGE"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
