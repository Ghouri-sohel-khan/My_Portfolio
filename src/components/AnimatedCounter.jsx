"use client";
import React, { useEffect, useState, useRef } from "react";

export default function AnimatedCounter({ value, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  // Extract numerical part and checks for suffix '+' or other symbols
  const isPlus = value.includes("+");
  const isK = value.toUpperCase().includes("K");
  const numberVal = isK 
    ? (parseInt(value.replace(/[^0-9]/g, ""), 10) || 0) * 1000 
    : (parseInt(value.replace(/[^0-9]/g, ""), 10) || 0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing out quad
      const easedProgress = percentage * (2 - percentage);
      const currentCount = Math.floor(easedProgress * numberVal);
      setCount(currentCount);

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCount(numberVal);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, numberVal, duration]);

  const formatCount = (num) => {
    if (isK && num >= 1000) {
      return `${num / 1000}K`;
    }
    return num;
  };

  return (
    <span ref={elementRef}>
      {formatCount(count)}
      {isPlus ? "+" : ""}
    </span>
  );
}
