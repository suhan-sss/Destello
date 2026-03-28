'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutMission() {
  return (
    // Changed to flex-col and updated px-4 to px-6 to perfectly match your header padding
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] pt-12 md:pt-24 flex flex-col justify-center px-6 md:px-8">
      
      {/* Main Text Container */}
      {/* Added margin-bottom (mb-16 md:mb-24) to create space before the line */}
      <div className="w-full mx-auto mb-16 md:mb-24">
        <motion.p 
          // whileInView triggers the animation exactly when this scrolls into the user's screen
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }} // Triggers slightly before it fully enters
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl lg:text-[5.5vw] tracking-tighter md:indent-[250px]"
        >
          Destello Studio is a modern creative house where brands are built with meaning, not just aesthetics. We exist to bring clarity, emotion, and strategy to every touchpoint.
        </motion.p>
      </div>

      {/* The Horizontal Line */}
      {/* Because the section has px-6 md:px-8, this line will perfectly align with your header edges */}
      <div className="w-full border-b border-black/10" />

    </section>
  );
}