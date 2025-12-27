"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const Navbar = () => {
  const navRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.5
    });
  }, []);

  return (
    <nav 
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl"
    >
      <div className="bg-white/80 backdrop-blur-md border border-black/5 px-8 py-4 rounded-3xl flex items-center justify-between shadow-soft">
        <div className="text-2xl font-bold text-primary font-fredoka tracking-tight">
          SproutLab<span className="text-secondary">.</span>
        </div>
        
        <ul className="hidden md:flex gap-8 font-bold text-charcoal/80">
          <li><a href="#" className="hover:text-primary transition-colors">Workshops</a></li>
          <li><a href="#" className="hover:text-secondary transition-colors">Our Story</a></li>
          <li><a href="#" className="hover:text-accent-mint transition-colors">Locations</a></li>
        </ul>
        
        <button className="bg-primary text-white px-6 py-2 rounded-2xl font-bold hover:scale-105 transition-transform active:scale-95">
          Join Us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
