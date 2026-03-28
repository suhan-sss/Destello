'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutHero() {
  const lines = [
    "Behind every great",
    "brand is a story worth telling. We're",
    "here to shape that story — with",
    "purpose & precision."
  ];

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

  const lineVariants = {
    hidden: { y: '120%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] pt-32 pb-20 md:pb-32 min-h-[70vh] flex flex-col">
      
      {/* Page Indicator & Border */}
      <div className="w-full px-6 md:px-8">
        <div className="border-b border-black/10 pb-6 mb-12 md:mb-20">
          <p className="text-sm md:text-base opacity-60 font-medium">/ About</p>
        </div>
      </div>

      {/* Main Headline */}
      <div className="w-full px-6 md:px-8">
        <motion.h1 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          // REMOVED md:indent-[400px] from here so it doesn't affect the whole block
          className="text-4xl md:text-6xl lg:text-[6.5vw] leading-[1.05] tracking-tighter font-medium"
        >
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {/* THE FIX: Conditionally add margin-left ONLY if it's the very first line (index === 0). 
                I used md:ml-[300px] lg:ml-[400px] so it adapts beautifully across tablets and large screens.
              */}
              <span 
                className={`inline-flex overflow-hidden pb-2 -mb-2 ${
                  index === 0 ? 'md:ml-[300px] lg:ml-[500px]' : ''
                }`}
              >
                <motion.span variants={lineVariants} className="inline-block">
                  {line}
                </motion.span>
              </span>
              
              {/* Line breaks */}
              {index < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </motion.h1>
      </div>

    </section>
  );
}