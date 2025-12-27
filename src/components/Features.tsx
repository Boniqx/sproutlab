"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "./SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Small Class Sizes",
    description: "Maximum 12 kids per session ensures everyone gets personal attention.",
    icon: "👫",
  },
  {
    title: "Expert Mentors",
    description: "Our team consists of passionate artists, designers, and educators.",
    icon: "🌟",
  },
  {
    title: "Eco-Friendly Materials",
    description: "We use sustainable, non-toxic, and recycled materials whenever possible.",
    icon: "🌿",
  },
  {
    title: "Safe & Inclusive",
    description: "A welcoming space where every child's voice is heard and valued.",
    icon: "🛡️",
  },
  {
    title: "Flexible Scheduling",
    description: "Choose from half-day or full-day sessions that fit your busy weekends.",
    icon: "📅",
  },
  {
    title: "Take-Home Kits",
    description: "Every workshop includes a kit to continue the creative journey at home.",
    icon: "🎁",
  }
];

const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = containerRef.current?.querySelectorAll(".feature-item");
      const icons = containerRef.current?.querySelectorAll(".feature-icon");

      if (items && items.length > 0) {
        gsap.from(items, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out"
        });
      }

      // Loop animation for icons
      icons?.forEach((icon, index) => {
        gsap.to(icon, {
          y: -5,
          duration: 1.5 + (index * 0.2),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.1
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 px-4 bg-accent-mint/10"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle 
          center
          title="Why Parents Love SproutLab"
          subtitle="We focus on more than just art. We focus on building confidence, community, and creative habits that last a lifetime."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-item flex flex-col items-center text-center p-6 bg-white/60 rounded-3xl"
            >
              <div className="feature-icon text-5xl mb-6 select-none bg-white w-20 h-20 flex items-center justify-center rounded-2xl shadow-sm border border-black/5">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
