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
          className="absolute top-[-15%] left-0 w-full h-[130%] "
        >
          {/* Replace this src with your actual image path */}
          <Image 
            src="/About/1.jpg" 
            alt="Destello Model"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>

    
      
    </section>
  );
}