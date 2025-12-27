"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const FloatingShapes = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const shapes = containerRef.current?.querySelectorAll(".floating-shape");
      
      shapes?.forEach((shape, index) => {
        gsap.to(shape, {
          y: "random(-20, 20)",
          x: "random(-20, 20)",
          rotation: "random(-15, 15)",
          duration: "random(2, 4)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.2
        });
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Blob 1 */}
      <div className="floating-shape absolute top-[10%] left-[5%] w-64 h-64 bg-accent-yellow/20 rounded-full blur-3xl" />
      
      {/* Blob 2 */}
      <div className="floating-shape absolute bottom-[20%] right-[10%] w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      
      {/* Decorative SVG Shapes */}
      <svg className="floating-shape absolute top-[20%] right-[15%] w-12 h-12 text-primary/40" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,2L15.09,8.26L22,9.27L17,14.14L18.18,21.02L12,17.77L5.82,21.02L7,14.14L2,9.27L8.91,8.26L12,2Z" />
      </svg>
      
      <svg className="floating-shape absolute bottom-[30%] left-[15%] w-16 h-16 text-accent-mint/40" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
      </svg>

      <div className="floating-shape absolute top-[60%] left-[40%] w-8 h-8 border-4 border-secondary/30 rounded-xl rotate-45" />
    </div>
  );
};

export default FloatingShapes;
