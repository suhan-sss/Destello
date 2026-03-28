'use client';

import React, { useEffect } from 'react';

import ExpandingFooter from "@/components/Main/14_ExpandingFooter";

// Your 3 modular components!
import JournalHero from "@/components/Journals/01_JournalHero";
import JournalParallax from "@/components/Journals/02_JournalParallax"; // Update this import to match your file name
import JournalGrid from "@/components/Journals/03_JournalGrid";

export default function JournalsPage() {
  // Force page to top perfectly on load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <main className="min-h-screen bg-[#F0F0F0] text-[#1A1A1A]">
      

      {/* 1. Top Text Block */}
      <JournalHero />

      {/* 2. Middle Parallax Window (Your code) */}
      <JournalParallax />

      {/* 3. Bottom 3-Column Grid */}
      <JournalGrid />

      <ExpandingFooter />
    </main>
  );
}