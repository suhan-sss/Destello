'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// --- DATA FROM YOUR SCREENSHOTS (9 items) ---
const journalsData = [
  {
    id: '1',
    date: 'July 21, 2025',
    title: 'The Strategy Behind...',
    desc: 'Discover how intentional photography can spark human response',
    img: '/Journals/2.jpg' 
  },
  {
    id: '2',
    date: 'July 21, 2025',
    title: 'Crafting a Timeless Brand...',
    desc: 'Revealing the role of visual language in crafting meaningful brand experiences.',
    img: '/Journals/3.jpg'
  },
  {
    id: '3',
    date: 'July 21, 2025',
    title: 'Social Media Trends...',
    desc: 'A deep dive into the emerging platforms, formats, and behaviors redefining.',
    img: '/Journals/4.jpg'
  },
  {
    id: '4',
    date: 'July 21, 2025',
    title: 'The Art of Visual...',
    desc: 'Exploring how powerful imagery and thoughtful elevate brand.',
    img: '/Journals/5.jpg'
  },
  {
    id: '5',
    date: 'July 21, 2025',
    title: 'The Art of Photography',
    desc: 'A deep dive into how photography shapes perception, evokes emotion',
    img: '/Journals/6.jpg'
  },
  {
    id: '6',
    date: 'July 21, 2025',
    title: 'Capturing Emotion in...',
    desc: 'This is how Destello brings motion, intimacy, and truth into lifestyle',
    img: '/Journals/7.jpg'
  },
  {
    id: '7',
    date: 'July 21, 2025',
    title: 'From Concept to Capture',
    desc: "Here's how Destello brings clarity, emotion, and strategy to every stage.",
    img: '/Journals/8.jpg'
  },
  {
    id: '8',
    date: 'July 21, 2025',
    title: 'The Details Define Destello',
    desc: 'This journal explores how Destello uses nuance, restraint, and intentionality',
    img: '/Journals/9.jpg'
  },
  {
    id: '9',
    date: 'July 21, 2025',
    title: 'Capturing the Soul of...',
    desc: 'Behind every great and amazing space is a story waiting to be told',
    img: '/Journals/10.jpg'
  }
];

// --- INDIVIDUAL CARD COMPONENT ---
const JournalCard = ({ item }: { item: typeof journalsData[0] }) => {
  return (
    <Link href={`/Journals/${item.id}`} className="group flex flex-col gap-5 cursor-pointer">
      
      {/* 1. Image Container */}
      <div className="relative w-full aspect-square md:aspect-[4/4.5] rounded-[14px] overflow-hidden bg-[#EAEAEA]">
        
        {/* EXACT COLOR FIX: Solid crisp white background for the Date Badge */}
        <div className="absolute top-4 left-4 z-10 bg-white px-3 py-1.5 rounded text-[11px] tracking-wide font-medium text-[#1A1A1A] shadow-sm">
          {item.date}
        </div>
        
        {/* Hover Scale Image (Kept full color, no blur, just scale like the screenshots) */}
        <div className="absolute inset-0 w-full h-full transform transition-transform duration-700 ease-[0.16,1,0.3,1] group-hover:scale-105">
          <Image src={item.img} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        </div>
      </div>

      {/* 2. Text Content & Animations */}
      <div className="flex flex-col relative pb-6">
        
        <div className="flex justify-between items-start mb-2 gap-4">
          {/* EXACT COLOR FIX: Solid dark black for the title */}
          <h3 className="text-2xl md:text-[28px] font-medium tracking-tight text-[#1A1A1A] leading-tight group-hover:opacity-70 transition-opacity">
            {item.title}
          </h3>
          
          {/* Arrow Icon that jumps on hover */}
          <div className="text-[#1A1A1A] transform transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0 mt-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17"/>
            </svg>
          </div>
        </div>

        {/* EXACT COLOR FIX: Muted gray for the description text */}
        <p className="text-sm md:text-base text-[#1A1A1A]/50 leading-[1.6] font-light pr-6">
          {item.desc}
        </p>

        {/* 3. The Expanding Bottom Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black/10">
          {/* EXACT COLOR FIX: Solid black line that expands from 32px to 100% */}
          <div className="h-full bg-[#1A1A1A] w-8 transition-all duration-500 ease-[0.16,1,0.3,1] group-hover:w-full" />
        </div>

      </div>
    </Link>
  );
};

// --- MAIN GRID SECTION ---
export default function JournalGrid() {
  return (
    // EXACT COLOR FIX: Added explicit bg-[#F0F0F0] to match the exact page color
    <section className="bg-[#F0F0F0] pt-8 pb-32 px-6 md:px-8 w-full">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-8 md:gap-y-12">
          {journalsData.map((item) => (
            <JournalCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}