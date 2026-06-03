"use client";
import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check if pointer is fine (desktop)
    const mediaQuery = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    setIsDesktop(mediaQuery.matches);

    const handleResize = () => {
      setIsDesktop(mediaQuery.matches);
    };
    window.addEventListener("resize", handleResize);

    if (!mediaQuery.matches) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseDown = () => {
      setClicked(true);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    const handleLinkHoverStart = () => setLinkHovered(true);
    const handleLinkHoverEnd = () => setLinkHovered(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Track links, buttons, and cursors
    const updateHoverTargets = () => {
      const targets = document.querySelectorAll("a, button, [role='button'], .cursor-pointer, input, textarea, select");
      targets.forEach((target) => {
        target.removeEventListener("mouseenter", handleLinkHoverStart);
        target.removeEventListener("mouseleave", handleLinkHoverEnd);
        target.addEventListener("mouseenter", handleLinkHoverStart);
        target.addEventListener("mouseleave", handleLinkHoverEnd);
      });
    };

    updateHoverTargets();
    const observer = new MutationObserver(updateHoverTargets);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      observer.disconnect();
    };
  }, []);

  if (!isDesktop || hidden) return null;

  return (
    <>
      {/* Glow dot */}
      <div
        className="fixed pointer-events-none z-50 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff3131] transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      {/* Outer tracking ring */}
      <div
        className={`fixed pointer-events-none z-50 rounded-full border border-[#ff3131]/60 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out mix-blend-screen ${
          clicked
            ? "w-6 h-6 bg-[#ff3131]/10 border-[#ff3131]"
            : linkHovered
            ? "w-14 h-14 bg-[#ff3131]/5 border-[#ff3131] shadow-[0_0_15px_rgba(255,49,49,0.4)]"
            : "w-8 h-8"
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  );
}
