'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function JournalHero() {
  // Updated to match the Journals exact text and line breaks from your screenshot
  const lines = [
    "Real stories. Real",
    "insights. A collection of content",
    "crafted to inform, inspire, and",
    "spark decisions."
  ];

  // Parent animation (controls the timing/stagger)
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

  // Child animation (controls the slide-up effect for each line inside its mask)
  const lineVariants = {
    hidden: { y: '120%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] pt-32 pb-20 md:pb-32 min-h-[65vh] flex flex-col justify-end">
      
      {/* Page Indicator & Border */}
      <div className="w-full px-6 md:px-8">
        <div className="border-b border-black/10 pb-6 mb-12 md:mb-20">
          <p className="text-sm md:text-base opacity-60 font-medium">/ Journals</p>
        </div>
      </div>

      {/* Main Headline */}
      <div className="w-full px-6 md:px-8">
        <motion.h1 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          // Slightly bumped up the text size to match the massive impact of the screenshot
          className="text-4xl md:text-6xl lg:text-[7vw] leading-[1.05] tracking-tighter font-medium"
        >
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {/* inline-flex allows the mask to work while preserving the layout */}
              <span 
                className={`inline-flex overflow-hidden pb-2 -mb-2 ${
                  // Deep indent for the first line just like the design
                  index === 0 ? 'md:ml-[300px] lg:ml-[450px]' : ''
                }`}
              >
                <motion.span variants={lineVariants} className="inline-block">
                  {line}
                </motion.span>
              </span>
              
              {/* Insert the <br/> after every line EXCEPT the very last one */}
              {index < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </motion.h1>
      </div>

    </section>
  );
}