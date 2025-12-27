"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./Button";

const Footer = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-content", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={containerRef} className="bg-charcoal text-white/90 py-20 px-4">
      <div className="max-w-6xl mx-auto footer-content">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-6 text-white">SproutLab</h2>
            <p className="text-white/60 max-w-sm leading-relaxed">
              Cultivating curiosity and creativity in children through playful, hands-on weekend workshops.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-sm">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">Workshops</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Locations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-sm">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Newsletter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:row items-center justify-between gap-4 text-sm text-white/40">
          <p>© 2025 SproutLab Studio. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FinalCTA = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-blob", {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-4 relative overflow-hidden bg-white">
      {/* Decorative Blob */}
      <div className="cta-blob absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold mb-8">
          Ready to let <br /> your <span className="text-primary italic">imagination</span> grow?
        </h2>
        <p className="text-xl md:text-2xl text-foreground/70 mb-12 leading-relaxed">
          Our upcoming winter sessions are now open for booking. Spaces are limited, so grab yours today!
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button variant="primary" className="text-xl px-12 py-8">
            View Workshops
          </Button>
          <Button variant="secondary" className="text-xl px-12 py-8">
            Gift a Session
          </Button>
        </div>
      </div>
    </section>
  );
};

export { FinalCTA, Footer };
