'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// --- DATA ---
const expertiseData = [
  { id: '1', title: 'Brand Identity', desc: 'From logo to language — we create cohesive brand systems that define your story, values, and visuals', img: '/Main/12.jpg' },
  { id: '2', title: 'Art Direction', desc: 'We lead creative narratives across campaigns, shoots, and digital spaces — ensuring your brand speaks with clarity', img: '/Main/13.jpg' },
  { id: '3', title: 'Content Production', desc: 'We capture content that speaks — through dynamic photography, video, and visual storytelling.', img: '/Main/14.jpg' },
  { id: '4', title: 'Social Marketing', desc: 'We build social presence with purpose — pairing content with growth-focused strategy.', img: '/Main/15.jpg' },
  { id: '5', title: 'Campaign Development', desc: 'Big ideas executed. We craft campaigns that resonate — built to perform across channels', img: '/Main/16.jpg' },
  { id: '6', title: 'Visual Strategy', desc: 'We develop visual systems that speak clearly, scale effortlessly, and stay consistent across every touchpoint.', img: '/Main/17.jpg' },
  { id: '7', title: 'Creative Consulting', desc: 'We guide brands through creative clarity — shaping vision, refining narratives, and lasting solutions.', img: '/Main/18.jpg' },
  { id: '8', title: 'Motion Design', desc: 'We bring brands to life through movement — crafting animations that amplify stories, clarify messages.', img: '/Main/19.jpg' },
];

// --- INDIVIDUAL EXPERTISE CARD ---
const ExpertiseCard = ({ item }: { item: typeof expertiseData[0] }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // 1. Guaranteed Dark Gray Color
      className="relative bg-[#222222] rounded-[16px] p-8 h-[500px] flex flex-col justify-between overflow-hidden cursor-pointer group"
    >
      {/* Background Image Container - Reveals ONLY on Hover */}
      <motion.div
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
        // 2. THE FIX: Explicitly set initial opacity to 0 so it doesn't cover the card color!
        initial={{ opacity: 0 }} 
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="relative w-full h-full"
          animate={{ scale: isHovered ? 1 : 1.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Slight dim on the image so text remains readable */}
          <Image src={item.img} alt={item.title} fill className="object-cover brightness-[0.6]" />
        </motion.div>
      </motion.div>

      {/* Top Number */}
      <div className="relative z-10 pointer-events-none">
        <span className="text-8xl font-medium tracking-tighter text-[#F0F0F0] transition-colors duration-500">
          {item.id}
        </span>
      </div>

      {/* Bottom Content Container */}
      <div className="relative z-10 flex justify-between items-end gap-4">
        <div className="flex-1 pointer-events-none">
          <h3 className="text-2xl font-medium text-[#F0F0F0] mb-3 leading-tight tracking-tight">{item.title}</h3>
          <p className="text-[#F0F0F0] opacity-80 text-sm leading-[1.6] font-light pr-4">
            {item.desc}
          </p>
        </div>

        {/* Arrow Button - Slides in from right on hover */}
        <motion.div
          initial={{ opacity: 0, x: -10, scale: 0.8 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10, scale: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#F0F0F0] text-[#1A1A1A] w-12 h-12 rounded-full flex items-center justify-center shrink-0 mb-1"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};

// --- MAIN SECTION ---
export default function ExpertiseGrid() {
  return (
    <section className="relative w-full bg-[#111111] py-32 px-6 md:px-8 overflow-hidden">
      
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-[0.15]">
        <Image src="/Main/11.jpg" alt="Background Texture" fill className="object-cover" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto">
        
        {/* Top Massive Heading */}
        <div className="mb-24 w-full max-w-6xl">
          <h2 className="text-[#F0F0F0] text-4xl md:text-5xl lg:text-[56px] font-medium leading-[1.1] tracking-tight">
            We bring bold visions to life through a fusion of strategy, design, and storytelling. We partner with brands, founders, and creators to shape identities.
          </h2>
        </div>

        {/* CSS Grid for the 8 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {expertiseData.map((item) => (
            <ExpertiseCard key={item.id} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}