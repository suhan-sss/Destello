'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AboutPreview() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Track the scroll progress of the image container
  // "start end" = starts when the top of the image hits the bottom of your screen
  // "end start" = ends when the bottom of the image hits the top of your screen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"] 
  });

  // 2. The Parallax Math
  // The image moves DOWN by 15% while you scroll UP, creating the exact 
  // "opening from top, covering from bottom" window effect!
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] z-10 pt-10 md:pt-20">
      
      {/* =========================================
          SECTION 1: THE PARALLAX IMAGE WINDOW
      ========================================= */}
      <div 
        ref={containerRef} 
        // The container is exactly 1 screen high (100dvh)
        className="relative w-full h-[110dvh] overflow-hidden"
      >
        <motion.div
          style={{ y }}
          // THE SECRET: The image is 130% height, and starts slightly pulled up (-15%).
          // As you scroll, the window slides over it!
          className="absolute top-[-15%] left-0 w-full h-[130%] bg-gray-300"
        >
          {/* Replace this src with your actual image path */}
          <Image 
            src="/Main/1.jpg" 
            alt="Destello Model"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>

      {/* =========================================
          SECTION 2: THE TYPOGRAPHY GRID
      ========================================= */}
      <div className="w-full px-6 md:px-8 py-20 md:py-32 max-w-[1600px] mx-auto">
        
        {/* Top Large Text */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">
          <div className="hidden md:block md:col-span-6"></div>
          <div className="col-span-1 md:col-span-6">
            <h3 className="text-xl md:text-[32px]  lg:text-[42px] indent-[150px] font-medium leading-[1.1] tracking-tight text-[#1A1A1A]">
              We turn founder's bold ideas into unforgettable brands through the perfect fusion of strategy, design, and growth marketing.
            </h3>
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full h-[1px] bg-[#D4D4D5] my-12 md:my-20"></div>

        {/* Bottom Split Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 w-full">
          
          {/* Left Column (Small Text) */}
          <div className="col-span-1 md:col-span-4">
            <p className="text-sm md:text-base text-[#4A4A4A] tracking-tight">
              Building what tomorrow <br className="hidden md:block" /> remembers.
            </p>
          </div>

          {/* Right Column (Paragraphs) */}
          <div className="col-span-1 md:col-span-6 md:col-start-7 flex flex-col gap-6 text-[#4A4A4A] text-base md:text-[18px] leading-relaxed">
            <p>
              Since 2014, Destello has been a creative studio driven by a simple idea — to craft bold, meaningful, and beautiful experiences for the world's most ambitious brands.
            </p>
            <p>
              Rooted in design and guided by emotion, our work blends aesthetics with purpose — helping our clients stand out in the crowded digital landscape.
            </p>
            
            {/* Animated Link */}
            <a 
              href="/About" 
              className="group relative w-fit text-[#1A1A1A] font-medium mt-2 flex items-center gap-1 overflow-hidden"
            >
              <span className="border-b border-[#1A1A1A] pb-0.5">Learn more</span>
              <svg 
                width="12" height="12" viewBox="0 0 24 24" 
                fill="none" stroke="currentColor" strokeWidth="2" 
                strokeLinecap="round" strokeLinejoin="round" 
                className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>

        </div>

      </div>
      
    </section>
  );
}