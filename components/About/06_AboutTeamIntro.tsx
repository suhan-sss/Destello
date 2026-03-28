'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutTeamIntro() {
  return (
    // Matches the padding (px-6 md:px-8) and background (#F0F0F0) of the rest of the page
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] py-20 md:py-32 flex flex-col justify-center px-6 md:px-8">
      
      <div className="w-full mx-auto">
        <motion.p 
          // Smooth fade-up when it enters the viewport
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          // md:indent-[300px] pushes the first line to the right just like the screenshot
          className="text-4xl md:text-6xl lg:text-[5.5vw] leading-[1.1] tracking-tighter md:indent-[200px] lg:indent-[300px] font-medium"
        >
          The minds behind the magic — a team of storytellers, strategists, and visual thinkers dedicated to shaping brands with passion.
        </motion.p>
      </div>

    </section>
  );
}