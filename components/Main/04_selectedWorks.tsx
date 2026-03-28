'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link'; // Added Link import
import { motion, useScroll, useTransform } from 'framer-motion';

// --- DATA FOR THE 8 WORKS ---
const worksData = [
  { id: 'proj-1', num: '1', title: 'Spin Rally', roles: 'Art Direction\nSocial Media\nContent', img: '/Main/3i.jpg', hoverImg: '/Main/3.jpg' },
  { id: 'proj-2', num: '2', title: 'Velvet Frame', roles: 'Visual Strategy\nCreative Direction', img: '/Main/4i.jpg', hoverImg: '/Main/4.jpg' },
  { id: 'proj-3', num: '3', title: 'Shoreline', roles: 'Brand Identity\nWeb Design', img: '/Main/5i.jpg', hoverImg: '/Main/5.jpg' },
  { id: 'proj-4', num: '4', title: 'LuminEdge', roles: '3D Motion\nCampaign', img: '/Main/6i.jpg', hoverImg: '/Main/6.jpg' },
  { id: 'proj-5', num: '5', title: 'Pulse Narrative', roles: 'UX/UI Design\nDevelopment', img: '/Main/7i.jpg', hoverImg: '/Main/7.jpg' },
  { id: 'proj-6', num: '6', title: 'Royal Radiance', roles: 'Art Direction\nPhotography', img: '/Main/8i.jpg', hoverImg: '/Main/8.jpg' },
  { id: 'proj-7', num: '7', title: 'Starry Sky', roles: 'Social Media\nCopywriting', img: '/Main/9i.jpg', hoverImg: '/Main/9.jpg' },
  { id: 'proj-8', num: '8', title: 'AeroDrive', roles: 'Digital Product\nApp Design', img: '/Main/10i.jpg', hoverImg: '/Main/10.jpg' },
];

// --- 1. LEFT SIDE: ROLLING INDEX ITEM ---
const IndexItem = ({ num, title, onClick }: { num: string; title: string; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex items-center gap-4 py-1.5 cursor-pointer text-[#1A1A1A] font-medium w-fit opacity-70 hover:opacity-100 transition-opacity"
    >
      <span className="text-sm text-gray-500 font-normal w-6">({num})</span>
      <div className="relative h-6 overflow-hidden flex-1">
        <motion.div
          animate={{ y: isHovered ? '-100%' : '0%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap"
        >
          {title}
        </motion.div>
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: isHovered ? '0%' : '100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 whitespace-nowrap"
        >
          {title}
        </motion.div>
      </div>
    </li>
  );
};

// --- 2. RIGHT SIDE: PARALLAX & HOVER IMAGE CARD ---
const WorkCard = ({ work }: { work: typeof worksData[0] }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Parallax: Moves the image ~50px inside its container while scrolling
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      id={work.id} // Ensure the ID matches the one used in scrollToProject
      ref={cardRef}
      className="flex flex-col gap-4 group w-[560px] max-w-full mx-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* THE FIX: Wrap the Image Container in a Link to the specific project page */}
      <Link href={`/Works/${work.id}`} className="block">
        {/* Image Container - Exact 520x680 size */}
        <div className="relative w-full h-[580px] overflow-hidden rounded-xl cursor-pointer">
          {/* Main Background Image (Parallax) */}
          <motion.div style={{ y }} className="absolute -top-[10%] left-0 w-full h-[120%]">
            <Image 
              src={work.img} 
              alt={work.title} 
              fill 
              className={`object-cover transition-all duration-500 ease-out ${isHovered ? 'blur-md scale-105 opacity-80' : 'blur-0 scale-100 opacity-100'}`} 
            />
          </motion.div>

          {/* Center Popup Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 m-auto w-[55%] h-[55%] rounded-lg overflow-hidden shadow-2xl z-10 pointer-events-none"
          >
            <Image src={work.hoverImg} alt={`${work.title} detail`} fill className="object-cover" />
          </motion.div>
        </div>
      </Link>

      {/* Card Text Content */}
      <div className="flex justify-between items-start mt-2 pointer-events-none">
        <h3 className="text-2xl font-medium text-[#1A1A1A] tracking-tight group-hover:opacity-60 transition-opacity">
          {work.title}
        </h3>
        <p className="text-sm text-gray-500 whitespace-pre-line text-right leading-relaxed">
          {work.roles}
        </p>
      </div>
    </div>
  );
};

// --- 3. MAIN SECTION LAYOUT ---
export default function SelectedWorks() {
  
  // Smooth scroll function for the Index links
  const scrollToProject = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset by 120px so the sticky header doesn't cover the image when it scrolls
      const y = element.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-[#F4F5F4] pt-24 md:pt-32 z-10">

      {/* Top Header Row */}
      <div className="px-6 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24">
        <h2 className="text-5xl md:text-[80px] font-medium text-[#1A1A1A] tracking-tight leading-none">
          Selected works
        </h2>
        <Link href="/Works" className="group flex items-center gap-1 text-[#1A1A1A] font-medium border-b border-[#1A1A1A] pb-0.5 mt-6 md:mt-0">
          See all works
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </Link>
      </div>

      {/* Two Column Layout: Sticky Left, Scrolling Right */}
      <div className="px-6 md:px-8 flex flex-col md:flex-row gap-12 md:gap-24 relative">
        
        {/* LEFT: Sticky Index */}
        <div className="w-full md:w-1/5 relative">
          <div className="sticky top-32 flex flex-col gap-6">
            <p className="text-sm text-gray-400 mb-2">Index</p>
            <ul className="flex flex-col gap-1">
              {worksData.map((work) => (
                <IndexItem 
                  key={work.id} 
                  num={work.num} 
                  title={work.title} 
                  onClick={() => scrollToProject(work.id)} 
                />
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT: Grid of Images */}
        <div className="w-full md:w-4/5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16 md:gap-y-24">
          {worksData.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>

      </div>

      {/* The full-width bottom border requested for the next section */}
      <div className="w-full mt-24 md:mt-32 border-b border-gray-300"></div>

    </section>
  );
}