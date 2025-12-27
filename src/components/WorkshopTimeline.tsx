"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "./SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    time: "9:00 AM",
    title: "Welcome & Warm-up",
    description: "Icebreaker games and creative warm-up exercises to get the brain juices flowing.",
    icon: "👋"
  },
  {
    time: "10:30 AM",
    title: "The Big Project",
    description: "Deep dive into the day's theme. Hands-on creation, building, and exploring.",
    icon: "⚒️"
  },
  {
    time: "12:30 PM",
    title: "Picnic Lunch",
    description: "Refueling together with healthy snacks and social play in our garden space.",
    icon: "🥪"
  },
  {
    time: "1:30 PM",
    title: "Show & Tell",
    description: "Sharing our creations with friends and celebrating everyone's unique work.",
    icon: "✨"
  }
];

const WorkshopTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Line drawing animation
      if (pathRef.current) {
        const path = pathRef.current;
        const length = path.getTotalLength();

        gsap.set(path, { 
          strokeDasharray: length, 
          strokeDashoffset: length 
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 40%",
            end: "bottom 60%",
            scrub: 1,
          },
          ease: "none",
        });
      }

      // Step pop-in animations
      const stepsElements = containerRef.current?.querySelectorAll(".timeline-step");
      stepsElements?.forEach((step, index) => {
        gsap.from(step, {
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          x: index % 2 === 0 ? -50 : 50,
          scale: 0.8,
          duration: 0.8,
          ease: "back.out(1.7)"
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <SectionTitle 
          center
          title="How a Workshop Day Works"
          subtitle="A day at SproutLab is full of surprises. Here's a little peek at our typical weekend schedule."
        />

        <div className="relative mt-20">
          {/* SVG Line Background */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-2 hidden md:block">
            <svg 
              ref={lineRef}
              className="h-full w-full overflow-visible"
              viewBox="0 0 10 500"
              preserveAspectRatio="none"
            >
              <path 
                ref={pathRef}
                d="M5 0 L5 500"
                stroke="#FF7F6A"
                strokeWidth="4"
                strokeDasharray="10,10"
                fill="none"
              />
            </svg>
          </div>

          <div className="space-y-16 md:space-y-32">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`timeline-step flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={`flex-1 text-center ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  <span className="inline-block px-4 py-1 rounded-full bg-accent-yellow/30 text-charcoal font-bold text-sm mb-2">
                    {step.time}
                  </span>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-foreground/70">{step.description}</p>
                </div>

                {/* Icon Circle */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-white border-4 border-primary shadow-soft flex items-center justify-center text-3xl">
                  {step.icon}
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkshopTimeline;
