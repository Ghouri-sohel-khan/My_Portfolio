"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Database, Terminal } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Timeline", href: "#timeline" },
  { name: "Advantage", href: "#why-hire-me" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 px-4 md:px-8 py-4 ${
          scrolled
            ? "backdrop-blur-md bg-black/60 border-b border-[rgba(255,49,49,0.1)] py-3"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 font-mono group">
            <div className="relative w-8 h-8 flex items-center justify-center border border-[#ff3131]/30 rounded-sm bg-[#ff3131]/5 group-hover:border-[#ff3131] transition-colors">
              <Database className="w-4 h-4 text-[#ff3131] group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 border border-[#ff3131]/10 rounded-sm scale-110 opacity-0 group-hover:opacity-100 transition-opacity glow-pulse" />
            </div>
            <span className="font-cyber font-bold tracking-widest text-sm text-white flex items-center gap-1">
              GSK<span className="text-[#ff3131] font-mono text-[10px] bg-[#ff3131]/10 px-1 border border-[#ff3131]/20">OS</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-[11px] md:text-xs font-cyber tracking-wider text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200 py-1 px-2 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#ff3131] group-hover:w-full transition-all duration-300" />
                <span className="absolute -top-1 -right-1 w-1 h-1 bg-[#ff3131] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 shadow-neon" />
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="relative inline-flex items-center justify-center px-4 py-2 border border-[#ff3131]/30 hover:border-[#ff3131] bg-[#ff3131]/5 hover:bg-[#ff3131]/10 text-white font-mono text-xs tracking-wider transition-all duration-300 rounded-sm hover:shadow-neon group"
            >
              <Terminal className="w-3 h-3 text-[#ff3131] mr-1.5 group-hover:rotate-12 transition-transform" />
              INITIALIZE_CHAT
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 border border-[#ff3131]/20 rounded-sm bg-black/40 text-white hover:text-[#ff3131] hover:border-[#ff3131]/50 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#050505]/95 backdrop-blur-lg md:hidden flex flex-col justify-center items-center gap-8 px-6 border-b border-[#ff3131]/15"
          >
            <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
            <div className="flex flex-col gap-6 text-center w-full max-w-xs">
              {navItems.map((item, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-cyber text-sm tracking-widest text-[rgba(255,255,255,0.7)] hover:text-white py-2 border-b border-white/5 flex items-center justify-center gap-2 hover:border-[#ff3131]/20 transition-all"
                >
                  <span className="text-[#ff3131] font-mono text-xs">0{i + 1}.</span>
                  {item.name.toUpperCase()}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6"
              >
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-6 py-3 border border-[#ff3131] bg-[#ff3131]/10 text-white font-mono text-xs tracking-wider rounded-sm w-full shadow-neon"
                >
                  INITIALIZE_CHAT
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
