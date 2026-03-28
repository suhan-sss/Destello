'use client';

import React, { useEffect } from 'react';

import ExpandingFooter from "@/components/Main/14_ExpandingFooter";

// Import your new modular component
import ExpertiseHero from "@/components/Expertise/01_ExpertiseHero";
import ExpertisePreview from '@/components/Expertise/02_ExpertisePreview';
import ExpertiseGrid from '@/components/Expertise/03_ExpertiseGrid';

export default function ExpertisePage() {
  
  // 1. Force Scroll to Top perfectly on load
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
      

      {/* 1. Hero Section */}
      <ExpertiseHero />
      <ExpertisePreview/>
      <ExpertiseGrid />

      {/* 2. Next section will go right here! */}

      <ExpandingFooter />
    </main>
  );
}