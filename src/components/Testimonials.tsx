"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "./SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "SproutLab is the highlight of Jamie's week. He's found so much confidence in his storytelling!",
    author: "Sarah M.",
    role: "Parent of 7-year-old",
    color: "bg-primary/5",
    border: "border-primary/20"
  },
  {
    quote: "I love how they explain complex coding concepts through play. It's brilliant and truly engaging.",
    author: "David L.",
    role: "Parent of 10-year-old",
    color: "bg-secondary/5",
    border: "border-secondary/20"
  },
  {
    quote: "The art workshops are incredible. The focus on process over outcome is exactly what my daughter needed.",
    author: "Elena R.",
    role: "Parent of 9-year-old",
    color: "bg-accent-yellow/5",
    border: "border-accent-yellow/20"
  }
];

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseEnter = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    
    gsap.to(card, {
      rotateY: index % 2 === 0 ? 5 : -5,
      rotateX: 2,
      scale: 1.05,
      y: -10,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`testimonial-card p-10 rounded-3xl border-2 ${testimonial.color} ${testimonial.border} relative perspective-1000`}
    >
      <div className="text-4xl absolute top-4 left-6 opacity-20 select-none">"</div>
      <p className="text-lg italic text-foreground/80 mb-6 relative z-10">
        {testimonial.quote}
      </p>
      <div>
        <h4 className="font-bold text-foreground">{testimonial.author}</h4>
        <p className="text-sm text-foreground/60">{testimonial.role}</p>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll(".testimonial-card");
      
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: (i) => (i % 2 === 0 ? -100 : 100),
          stagger: 0.2,
          duration: 1.2,
          ease: "power3.out"
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 px-4 bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle 
          center
          title="What Parents are Saying"
          subtitle="Don't just take our word for it. Here's why families keep coming back to SproutLab."
        />

        <div className="grid md:grid-cols-3 gap-8 mt-16 pb-12">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
