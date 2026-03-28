'use client';

import React, { useEffect } from 'react';
import FAQ from "@/components/Main/12_FAQ";
import ExpandingFooter from "@/components/Main/14_ExpandingFooter";

// Modular Components
import ContactHero from "@/components/Contact/01_ContactHero";
import ContactDetails from "@/components/Contact/03_ContactDetails";
import ContactPreview from '@/components/Contact/02_ContctPreview';
import ContactShow from "@/components/Contact/04_ContactShows"

export default function ContactPage() {
  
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
      

      {/* 1. Animated Header Area */}
      <ContactHero />
        <ContactPreview/>
      {/* 2. Structured Information Grid */}
      <ContactDetails />

<ContactShow/>

         <FAQ/>
      <ExpandingFooter />
    </main>
  );
}