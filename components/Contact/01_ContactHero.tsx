'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ContactHero() {
  // Exact text lines based on your screenshot
  const lines = [
    "Whether you're ready",
    "to build — we're here to listen.",
    "Reach out and let's start creating",
    "something."
  ];

  // Parent container animation for staggering
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  // Slide-up animation for individual lines
  const lineVariants = {
    hidden: { y: '120%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] pt-32 pb-20 md:pb-32 min-h-[70dvh] flex flex-col justify-end">
      
      {/* Top Label & Border Line */}
      <div className="w-full px-6 md:px-8">
        <div className="border-b border-black/10 pb-6 mb-12 md:mb-20">
          <p className="text-sm md:text-base opacity-60 font-medium">/ Contact</p>
        </div>
      </div>

      {/* Massive Headline */}
      <div className="w-full px-6 md:px-8">
        <motion.h1 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-6xl lg:text-[6vw] leading-[1.05] tracking-tighter font-medium"
        >
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {/* inline-flex to allow the mask clipping while keeping layout intact */}
              <span 
                className={`inline-flex overflow-hidden pb-2 -mb-2 ${
                  // Indent ONLY the first line deeply to the right
                  index === 0 ? 'md:ml-[30vw] lg:ml-[40vw]' : ''
                }`}
              >
                <motion.span variants={lineVariants} className="inline-block">
                  {line}
                </motion.span>
              </span>
              
              {/* Insert line breaks for all but the last line */}
              {index < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </motion.h1>
      </div>

    </section>
  );
}