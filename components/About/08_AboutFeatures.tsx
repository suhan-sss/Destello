'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// --- CLEANED REACT SVGS ---
const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-12 md:h-12 text-[#EFEFEF]">
    <circle cx="12" cy="12" r="10" />
    <ellipse cx="12" cy="12" rx="4" ry="10" />
    
    <path d="M2 12h20" />
  </svg>
);

const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-12 md:h-12 text-[#EFEFEF]">
    <rect x="18" y="3" width="4" height="18" rx="1" />
    <rect x="10" y="8" width="4" height="13" rx="1" />
    <rect x="2" y="13" width="4" height="8" rx="1" />
  </svg>
);

const LayersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-12 md:h-12 text-[#EFEFEF]">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 12 12 17 22 12" />
    <polyline points="2 17 12 22 22 17" />
  </svg>
);

const RocketIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 md:w-12 md:h-12 text-[#EFEFEF]">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

// --- FEATURE DATA WITH ANIMATIONS ---
const featuresData = [
  {
    id: 1,
    icon: GlobeIcon,
    subtitle: "Around the world, always aligned",
    title: "Time zones don't slow us down. With streamlined workflows and over a decade of experience, we collaborate seamlessly — no matter where you are on the map.",
    animationProps: { rotate: 360 },
    animationTransition: { repeat: Infinity, duration: 8, ease: "linear" }
  },
  {
    id: 2,
    icon: ChartIcon,
    subtitle: "We don't believe in limits",
    title: "If you can imagine it, we'll build it — pixel for pixel, frame for frame. No watered-down versions. No \"good enough.\" Just the work as it's meant to be.",
    animationProps: { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] },
    animationTransition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
  },
  {
    id: 3,
    icon: LayersIcon,
    subtitle: "Tailored to fit, built to last",
    title: "We adapt to your workflow — whether fixed-scope or time-based. Our process flexes to meet your goals without compromising quality or efficiency.",
    animationProps: { y: [0, -8, 0] },
    animationTransition: { repeat: Infinity, duration: 3, ease: "easeInOut" }
  },
  {
    id: 4,
    icon: RocketIcon,
    subtitle: "From first concept to final launch",
    title: "Branding. Design. Development. Strategy. Support. We cover the full spectrum with teams that think holistically and execute masterfully across every touchpoint.",
    animationProps: { x: [-1, 1, -1, 1, 0], y: [1, -1, 1, -1, 0] },
    animationTransition: { repeat: Infinity, duration: 0.4, ease: "linear" }
  }
];

// --- MAIN COMPONENT ---
export default function AboutFeatures() {
  const revealEase = [0.19, 1, 0.22, 1];

  return (
    // relative wrapper matching the header padding (px-6 md:px-8)
    <section className="relative w-full min-h-screen text-[#F0F0F0] px-6 md:px-8 py-24 md:py-32 overflow-hidden flex flex-col justify-center">
      
      {/* BACKGROUND IMAGE & DARK OVERLAY */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image 
          src="/About/5.jpg" 
          alt="Dark creative background" 
          fill 
          className="object-cover"
        />
        {/* Darkens the image so the white text reads perfectly */}
        <div className="absolute inset-0 bg-[#1A1A1A]/90 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full">
        
        {/* TOP HEADING */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: revealEase }}
          className="mb-20 md:mb-32 flex justify-center"
        >
          <h2 className="text-2xl md:text-5xl lg:text-[5vw] leading-[1.1] tracking-tighter font-medium indent-[70px] lg:indent-[400px]">
            What sets us apart — a collaborative approach rooted in global agility, creative precision to delivering exactly what&apos;s imagined, with no shortcuts.
          </h2>
        </motion.div>

        {/* FEATURE LIST */}
        <div className="flex flex-col w-full">
          {featuresData.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div 
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: revealEase }}
                // border-t with white/20 gives that premium thin grey line
                className="flex flex-col md:flex-row items-start justify-between py-12 md:py-16 border-t border-white/20 gap-8 lg:gap-24"
              >
                
                {/* LEFT: INFINITE ANIMATED ICON */}
                <div className="w-full md:w-[15%] flex justify-start">
                  <motion.div
                    animate={feature.animationProps}
                    transition={feature.animationTransition}
                  >
                    <Icon />
                  </motion.div>
                </div>

                {/* RIGHT: TEXT CONTENT */}
                <div className="w-full md:w-[85%] lg:w-[50%] flex flex-col gap-4 md:gap-6 pt-2">
                  <p className="text-sm md:text-base opacity-50 font-medium tracking-wide">
                    {feature.subtitle}
                  </p>
                  <h3 className="text-2xl md:text-3xl lg:text-[2.2rem] leading-[1.3] font-light tracking-tight opacity-90">
                    {feature.title}
                  </h3>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}