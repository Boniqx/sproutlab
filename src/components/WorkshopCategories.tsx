"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "./SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    title: "Art & Making",
    description: "From finger painting to sculpture, we explore every medium imaginable.",
    icon: "🎨",
    color: "bg-primary/10",
    hoverColor: "hover:bg-primary/20",
    accent: "text-primary"
  },
  {
    title: "Music & Rhythm",
    description: "Discovering sounds, creating beats, and singing along to original tunes.",
    icon: "🎵",
    color: "bg-secondary/10",
    hoverColor: "hover:bg-secondary/20",
    accent: "text-secondary"
  },
  {
    title: "Storytelling",
    description: "Building worlds, creating characters, and weaving wonderful tales together.",
    icon: "📚",
    color: "bg-accent-yellow/10",
    hoverColor: "hover:bg-accent-yellow/20",
    accent: "text-accent-yellow"
  },
  {
    title: "Creative Coding",
    description: "Learning the magic behind logic and code through playful, visual games.",
    icon: "💻",
    color: "bg-accent-mint/10",
    hoverColor: "hover:bg-accent-mint/20",
    accent: "text-accent-mint"
  }
];

const CategoryCard = ({ category, index }: { category: typeof categories[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const onMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -10,
      scale: 1.02,
      duration: 0.4,
      ease: "back.out(1.7)"
    });
    gsap.to(iconRef.current, {
      scale: 1.2,
      rotate: index % 2 === 0 ? 15 : -15,
      duration: 0.4,
      ease: "elastic.out(1, 0.3)"
    });
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: "power2.out"
    });
    gsap.to(iconRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`p-8 rounded-3xl transition-colors cursor-pointer ${category.color} ${category.hoverColor} flex flex-col items-center text-center`}
    >
      <div 
        ref={iconRef}
        className="text-6xl mb-6 select-none"
      >
        {category.icon}
      </div>
      <h3 className={`text-2xl font-bold mb-4 ${category.accent}`}>
        {category.title}
      </h3>
      <p className="text-foreground/70 leading-relaxed">
        {category.description}
      </p>
    </div>
  );
};

const WorkshopCategories = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll(".category-card-wrapper");
      
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          y: 100,
          opacity: 0,
          stagger: 0.15,
          duration: 1.2,
          ease: "back.out(1.2)"
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 px-4 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle 
          center
          title="Our Workshop Worlds"
          subtitle="Every child is an explorer. We offer four magical paths for them to discover their hidden talents."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {categories.map((category, index) => (
            <div key={index} className="category-card-wrapper">
              <CategoryCard category={category} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopCategories;
