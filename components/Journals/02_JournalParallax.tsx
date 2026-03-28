'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function JournalParallax() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Track the scroll progress of the image container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"] 
  });

  // 2. The Parallax Math
  // The image moves DOWN by 15% while you scroll UP, creating a cinematic window effect.
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section className="relative w-full text-[#1A1A1A] z-10 pb-12 md:pb-24">
      
      {/* =========================================
          THE PARALLAX IMAGE WINDOW
      ========================================= */}
      <div 
        ref={containerRef} 
        // The container is slightly taller than the screen
        className="relative w-full h-[80vh] md:h-[110dvh] overflow-hidden"
      >
        <motion.div
          style={{ y }}
          // THE SECRET: The image is 130% height, and starts slightly pulled up (-15%).
          // As you scroll, the window slides over it perfectly.
          className="absolute top-[-15%] left-0 w-full h-[130%]"
        >
          {/* Make sure to place a high-res image at this path in your public folder! */}
          <Image 
            src="/Journals/1.jpg" // Using the background image you mentioned earlier!
            alt="Journal Parallax Feature"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>

    </section>
  );
}