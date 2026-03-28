'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA ---
const expertiseData = [
  { id: '1', title: 'Brand Identity', desc: 'From logo to language — we create cohesive brand systems that define your story, values, and visuals', img: '/Main/12.jpg' },
  { id: '2', title: 'Art Direction', desc: 'We lead creative narratives across campaigns, shoots, and digital spaces — ensuring your brand speaks with clarity', img: '/Main/13.jpg' },
  { id: '3', title: 'Content Production', desc: 'We capture content that speaks — through dynamic photography, video, and visual storytelling.', img: '/Main/14.jpg' },
  { id: '4', title: 'Social Marketing', desc: 'We build social presence with purpose — pairing content with growth-focused strategy.', img: '/Main/15.jpg' },
];

// --- 1. THE LARGE VIEW ALL BLOCK ---
// --- 1. THE LARGE VIEW ALL BLOCK ---
const ViewAllBlock = () => {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  // Using 10 images to match the HTML structure
  const images = [
    '/Main/16.jpg', '/Main/17.jpg', '/Main/18.jpg', '/Main/19.jpg', '/Main/20.jpg',
    '/Main/21.jpg', '/Main/22.jpg', '/Main/23.jpg', '/Main/24.jpg', '/Main/25.jpg'
  ];

  useEffect(() => {
    if (!isHovered) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 500);
    return () => clearInterval(timer);
  }, [isHovered, images.length]);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIndex(0); }}
      // Changed "items-end p-8" to "items-center justify-center p-8"
      className="relative w-full h-full min-h-[480px] bg-[#333333] rounded-xl overflow-hidden cursor-pointer group flex items-center justify-center p-8 "
    >
      {/* Background Image Switcher (ONLY renders when hovered) */}
      <div className="absolute inset-0 filter brightness-75">
        <AnimatePresence mode="wait">
           {isHovered && (
              <motion.img
                key={index}
                src={images[index]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
           )}
        </AnimatePresence>
      </div>

      {/* View All Text Link */}
      <div className="relative z-10">
        <div className="group/link flex flex-col w-fit">
          <span className="text-4xl text-[#F0F0F0] font-medium pb-2">View all</span>
          {/* Animated Underline */}
          <div className="h-[2px] w-full bg-[#333333] origin-left scale-x-100 group-hover/link:scale-x-0 transition-transform duration-300" />
          <div className="h-[2px] w-full bg-[#333333] absolute bottom-0 origin-right scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300" />
        </div>
      </div>
    </div>
  );
}

// --- 2. STANDARD EXPERTISE CARD ---
const ExpertiseCard = ({ item }: { item: typeof expertiseData[0] }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-[#333333] rounded-xl p-8 h-[480px] flex flex-col justify-between overflow-hidden cursor-pointer group"
    >
      {/* Background Image Container - Shrinks to 1 on hover */}
      <motion.div
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
        initial={false}
        animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="relative w-full h-full"
          animate={isHovered ? { scale: 1, borderRadius: "16px" } : { scale: 1.2, borderRadius: "0px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Image src={item.img} alt={item.title} fill className="object-cover brightness-75" />
        </motion.div>
      </motion.div>

      {/* Top Number */}
      <div className="relative z-10 pointer-events-none">
        <span className="text-8xl font-bold text-[#F0F0F0] transition-colors duration-500">
          {item.id}
        </span>
      </div>

      {/* Bottom Content Container */}
      <div className="relative z-10 flex justify-between items-end">
        <div className="max-w-[80%] pointer-events-none">
          <h3 className="text-2xl font-medium text-[#F0F0F0] mb-2">{item.title}</h3>
          <p className="text-[#F0F0F0] opacity-80 text-sm leading-relaxed">
            {item.desc}
          </p>
        </div>

        {/* Arrow Button */}
        <motion.div
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
          className="bg-[#F0F0F0] text-black w-10 h-10 rounded-full flex items-center justify-center shrink-0"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};

// --- 3. MAIN SECTION ---
export default function ExpertiseSection() {
  return (
    <section className="relative w-full bg-{#F4F5F4} py-32 px-6 md:px-8 overflow-hidden">
      
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 ">
        <Image src="/Main/11.jpg" alt="Background" fill className="object-cover" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto ">
        
        {/* Top Massive Heading - Shifted 200px right and w-full */}
        <div className="mb-24 w-full ">
          <h2 className="text-[#F0F0F0] indent-[200px] text-4xl md:text-5xl lg:text-6xl font-medium leading-tight tracking-tight">
            We bring bold visions to life through a fusion of strategy, design, and storytelling. We partner with brands, founders, and creators to shape identities.
          </h2>
        </div>

        {/* Subtle Divider Line */}
        <div className="w-full h-[1px] bg-white/10 mb-8" />

        {/* Content Area */}
        <div className="flex flex-col gap-6">
          
          {/* Row 1: Left empty, Right has cards 1 & 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {/* Left side empty, but we keep the title above */}
             <div className="flex flex-col">
                <p className="text-[#F0F0F0] font-medium text-lg mb-4">Our Expertise</p>
             </div>
             
             {/* Right side: Cards 1 and 2 */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <ExpertiseCard item={expertiseData[0]} />
               <ExpertiseCard item={expertiseData[1]} />
             </div>
          </div>

          {/* Row 2: Left has cards 3 & 4, Right has View All Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {/* Left side: Cards 3 and 4 */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <ExpertiseCard item={expertiseData[2]} />
               <ExpertiseCard item={expertiseData[3]} />
             </div>

             {/* Right side: View All Block */}
             <div className="w-full h-full min-h-[480px]">
               <ViewAllBlock />
             </div>
          </div>

        </div>

      </div>
    </section>
  );
}