"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./Button";
import FloatingShapes from "./FloatingShapes";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        rotate: -5,
        duration: 1.2,
        ease: "back.out(1.7)",
      })
      .from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, "-=0.8")
      .from(ctaRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      }, "-=0.6");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center overflow-hidden"
    >
      <FloatingShapes />
      
      <div className="max-w-4xl z-10">
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold leading-tight mb-6"
        >
          Where <span className="text-primary italic">Creativity</span> <br /> 
          Learns to <span className="text-secondary">Sprout</span>
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl text-charcoal/80 mb-10 max-w-2xl mx-auto"
        >
          Weekend creative workshops for kids ages 6–12. Join us for a journey of art, storytelling, and playful problem-solving.
        </p>
        
        <div ref={ctaRef}>
          <Button variant="primary" className="text-lg px-10 py-6">
            View Upcoming Workshops
          </Button>
        </div>
      </div>

      {/* Hero Bottom Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent opacity-50" />
    </section>
  );
};

export default Hero;
