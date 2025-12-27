"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIsSproutLab from "@/components/WhatIsSproutLab";
import WorkshopCategories from "@/components/WorkshopCategories";
import WorkshopTimeline from "@/components/WorkshopTimeline";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import { FinalCTA, Footer } from "@/components/FooterSections";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <WhatIsSproutLab />
      <WorkshopCategories />
      <WorkshopTimeline />
      <Features />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
