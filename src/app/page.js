"use client";
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import WhyHireMe from "@/components/WhyHireMe";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import DigitalDivider from "@/components/DigitalDivider";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check first load via sessionStorage to fulfill rule: "Only show on first page load"
    if (typeof window !== "undefined") {
      const hasLoaded = sessionStorage.getItem("gsk_portfolio_loaded");
      if (hasLoaded) {
        setLoading(false);
      }
    }
  }, []);

  const handleLoadingComplete = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("gsk_portfolio_loaded", "true");
    }
    setLoading(false);
  };

  return (
    <>
      {/* Custom Desktop Cyberpunk cursor */}
      <CustomCursor />

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div key="loader" exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
            <LoadingScreen onComplete={handleLoadingComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative min-h-screen flex flex-col z-0"
        >
          {/* Global Animated 3D Neural/Particle Background */}
          <AnimatedBackground />

          {/* Navigation bar */}
          <Navbar />

          {/* Main content grid with animated section dividers */}
          <main className="flex-grow">
            <Hero />
            <DigitalDivider />
            
            <About />
            <DigitalDivider />
            
            <Skills />
            <DigitalDivider />
            
            <Projects />
            <DigitalDivider />
            
            <Timeline />
            <DigitalDivider />
            
            <WhyHireMe />
            <DigitalDivider />
            
            <Certifications />
            <DigitalDivider />
            
            <Contact />
          </main>

          {/* Minimalist footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
