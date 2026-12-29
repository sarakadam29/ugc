"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { REELS, ReelEntry } from "@/data/portfolioConfig";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ReelShowcase from "./ReelShowcase";
import InsightsGallery from "./InsightsGallery";
import ServicesSection from "./ServicesSection";
import CollaborationTimeline from "./CollaborationTimeline";
import WhyWorkWithMe from "./WhyWorkWithMe";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ReelLightbox from "./ReelLightbox";

export default function PortfolioApp() {
  const [reels, setReels] = useState<ReelEntry[]>(REELS);
  const [selectedReel, setSelectedReel] = useState<ReelEntry | null>(null);

  // Automatically load live @s4ra.studio reels if INSTAGRAM_ACCESS_TOKEN is configured
  useEffect(() => {
    let active = true;
    fetch("/api/instagram-reels")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            configured?: boolean;
            source?: string;
            reels?: ReelEntry[];
          } | null
        ) => {
          if (
            active &&
            data?.configured &&
            data.source === "instagram-graph-api" &&
            Array.isArray(data.reels) &&
            data.reels.length > 0
          ) {
            setReels(data.reels);
          }
        }
      )
      .catch(() => {
        // Silently retain local configured reels when API is unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream text-ink overflow-x-clip">
        <Navbar />
        <main>
          <HeroSection
            reels={reels}
            isLightboxOpen={Boolean(selectedReel)}
            onOpenLightbox={setSelectedReel}
          />
          <ReelShowcase reels={reels} onOpenLightbox={setSelectedReel} />
          <InsightsGallery />
          <ServicesSection />
          <CollaborationTimeline />
          <WhyWorkWithMe />
          <ContactSection />
        </main>
        <Footer />

        <ReelLightbox
          reel={selectedReel}
          reels={reels}
          onClose={() => setSelectedReel(null)}
          onSelectReel={setSelectedReel}
        />
      </div>
    </MotionConfig>
  );
}
