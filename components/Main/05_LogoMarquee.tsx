'use client';

import React from 'react';
import { motion } from 'framer-motion';

const LogoMarquee = () => {
  const Logos = [
    // 1. IPSUM
    () => (
      <svg width="120" height="30" viewBox="0 0 120 30" fill="currentColor">
        <path d="M0 0h5v30H0zM15 0h15c5 0 8 3 8 7s-3 8-8 8h-10v15h-5V0zm5 5v5h10c2 0 3-1 3-2.5S32 5 30 5H20zM45 20c0 5 4 10 10 10s10-5 10-10v-5h-5v5c0 3-2 5-5 5s-5-2-5-5v-5h-5v5zM75 25c2 2 5 5 10 5s10-5 10-10c0-8-15-5-15-12 0-3 2-5 5-5s5 2 5 5h5c0-5-4-10-10-10s-10 5-10 10c0 8 15 5 15 12 0 3-2 5-5 5s-5-2-5-5h-5zM105 0h15v30h-5V5h-10v25h-5V0z" />
      </svg>
    ),
    // 2. LUJO
    () => (
      <svg width="100" height="30" viewBox="0 0 100 30" fill="currentColor">
        <path d="M0 0h5v25c0 3 2 5 5 5s5-2 5-5V0h5v25c0 5-4 10-10 10s-10-5-10-10V0zM30 0h5v30h-5V0zm45 0c-8 0-15 7-15 15s7 15 15 15 15-7 15-15S83 0 75 0zm0 5c5 0 10 5 10 10s-5 10-10 10-10-5-10-10 5-10 10-10zM50 0l10 30h-5l-2-7H43l-2 7h-5L46 0h4zm-5 18h8l-4-12-4 12z" />
      </svg>
    ),
    // 3. LOGOIPSUM
    () => (
      <svg width="140" height="30" viewBox="0 0 140 30" fill="currentColor">
        <circle cx="15" cy="15" r="12" stroke="currentColor" strokeWidth="4" fill="none" />
        <path d="M35 0h5v30h-5V0zm15 0h15c8 0 15 7 15 15s-7 15-15 15H50V0zm5 5v20h10c5 0 10-4 10-10s-5-10-10-10H55zM90 15c0-8 7-15 15-15s15 7 15 15-7 15-15 15-15-7-15-15zm5 0c0 5 5 10 10 10s10-5 10-10-5-10-10-10-10 5-10 10z" />
      </svg>
    ),
    // 4. LOGOIPSUM (PLUS)
    () => (
      <svg width="160" height="30" viewBox="0 0 160 30" fill="currentColor">
        <path d="M10 10h4v4h-4v4H6v-4H2v-4h4V6h4v4zM25 5c0 8 7 15 15 15s15-7 15-15-7-15-15-15-15 7-15 15zm5 0c0-5 5-10 10-10s10 5 10 10-5 10-10 10-10-5-10-10z" />
        <text x="65" y="22" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="20">Logoipsum</text>
      </svg>
    ),
    // 5. LOQO
    () => (
      <svg width="110" height="30" viewBox="0 0 110 30" fill="currentColor">
        <path d="M0 0h5v25h15v5H0V0zm25 15c0-8 7-15 15-15s15 7 15 15-7 15-15 15-15-7-15-15zm5 0c0 5 5 10 10 10s10-5 10-10-5-10-10-10-10 5-10 10zm35 0c0-8 7-15 15-15s15 7 15 15-7 15-15 15-15-7-15-15zm5 0c0 5 5 10 10 10s10-5 10-10-5-10-10-10-10 5-10 10zm35 0c0-8 7-15 15-15s15 7 15 15-7 15-15 15c-3 0-5-1-7-3l-3 8h-5l5-15c0-3 2-5 5-5z" />
      </svg>
    ),
  ];

  return (
    <section className="w-full h-[40dvh] px-6 md:px-8 bg-[#F4F5F4] flex justify-center items-center border-t border-gray-300 overflow-hidden px-6 md:px-8">
      <div 
        className="relative flex overflow-hidden w-full"
        style={{
          maskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 15%, rgb(0, 0, 0) 85%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 15%, rgb(0, 0, 0) 85%, rgba(0, 0, 0, 0) 100%)',
        }}
      >
        <motion.div
          // ADDED w-max HERE to stop it from constraining to the screen size
          className="flex whitespace-nowrap w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 25, // Adjusted duration
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* We render the set twice to create the infinite loop */}
          {[...Array(2)].map((_, i) => (
            // ADDED shrink-0 HERE so the logos don't get squished by flexbox
            <div key={i} className="flex shrink-0 items-center gap-32 px-16">
              {Logos.map((Logo, index) => (
                <div key={index} className="text-[#1A1A1A] opacity-30 hover:opacity-100 transition-opacity duration-300">
                  <Logo />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LogoMarquee;