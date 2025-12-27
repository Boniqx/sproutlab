"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "./SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const WhatIsSproutLab = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.children;
      if (!cards) return;

      if (cards && cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          y: 60,
          opacity: 0,
          rotate: (i) => (i % 2 === 0 ? -3 : 3),
          stagger: 0.2,
          duration: 1.2,
          ease: "back.out(1.7)",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const points = [
    {
      title: "Playful Learning",
      description: "We believe children learn best when they are having fun. Our workshops are designed to be joyful experiences.",
      color: "bg-accent-yellow",
    },
    {
      title: "Creative Freedom",
      description: "No right or wrong answers. We encourage kids to explore their imagination and find their own unique voice.",
      color: "bg-secondary",
    },
    {
      title: "Parent-Trusted",
      description: "Safe, inclusive environment led by experienced educators who love what they do.",
      color: "bg-accent-mint",
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="py-24 px-4 bg-white/50"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle 
          center
          title="What is SproutLab?"
          subtitle="SproutLab is a space where curiosity grows. We provide hands-on workshops that blend art, technology, and play to nurture the next generation of creative thinkers."
        />

        <div 
          ref={cardsRef}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {points.map((point, index) => (
            <div 
              key={index}
              className={`${point.color} p-8 rounded-3xl shadow-soft transition-transform hover:-translate-y-2`}
            >
              <h3 className="text-2xl font-bold mb-4">{point.title}</h3>
              <p className="text-charcoal/80 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIsSproutLab;
