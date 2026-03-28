'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// --- DATA FOR JOURNALS ---
const featuredJournal = {
  date: 'July 21, 2025',
  title: 'The Strategy Behind Imagery',
  desc: 'Discover how intentional photography can spark human response',
  image: '/Main/32.jpg', // Replace with your actual image
  link: '/journal/strategy-behind-imagery',
};

const journalEntries = [
  {
    id: 1,
    date: 'July 21, 2025',
    title: 'Crafting a Timeless Brand...',
    desc: 'Revealing the role of visual language in crafting meaningful brand experiences.',
    image: '/Main/33.jpg', // Replace with your actual image
    link: '/journal/crafting-timeless-brand',
  },
  {
    id: 2,
    date: 'July 21, 2025',
    title: 'Social Media Trends...',
    desc: 'A deep dive into the emerging platforms, formats, and behaviors redefining.',
    image: '/Main/34.jpg',
    link: '/journal/social-media-trends',
  },
  {
    id: 3,
    date: 'July 21, 2025',
    title: 'The Art of Visual...',
    desc: 'Exploring how powerful imagery and thoughtful elevate brand.',
    image: '/Main/35.jpg',
    link: '/journal/art-of-visual',
  },
];

export default function CreativeJournal() {
  return (
    <section className="w-full bg-[#F0F0F0] pt-24 pb-32 px-6 md:px-8 border-t border-gray-300">
      <div className="max-w-[1600px] mx-auto">
        
        {/* ============================== */}
        {/* HEADER AREA                    */}
        {/* ============================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <h2 className="text-6xl md:text-[80px] font-medium text-[#1A1A1A] tracking-tight leading-none">
            Creative Journal
          </h2>
          
          <Link 
            href="/Journals" 
            className="text-[#1A1A1A] text-lg border-b border-[#1A1A1A] pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors flex items-center gap-1 group w-fit"
          >
            See all journals
            <span className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              ↗
            </span>
          </Link>
        </div>

        {/* Global Thin Divider */}
        <div className="w-full h-[1px] bg-gray-300 mb-16 md:mb-24" />

        {/* ============================== */}
        {/* FEATURED JOURNAL (Top Layout)  */}
        {/* ============================== */}
        <div className="flex flex-col md:flex-row items-start mb-24">
          
          {/* Left Side Label */}
          <div className="w-full md:w-6/12 mb-6 md:mb-0">
            <span className="text-[#1A1A1A] opacity-70 text-base">
              Featured Journal
            </span>
          </div>

          {/* Right Side Featured Content */}
          <Link href={featuredJournal.link} className="w-full md:w-6/12 group block">
            {/* Image Container */}
            <div className="relative w-full aspect-[4/3] md:aspect-[16/15] rounded-xl overflow-hidden bg-gray-300 mb-8">
              <Image 
                src={featuredJournal.image} 
                alt={featuredJournal.title}
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Date Badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-md text-[#1A1A1A] text-sm font-medium z-10">
                {featuredJournal.date}
              </div>
            </div>

            {/* Text & Arrow Container */}
            <div className="flex flex-row items-end justify-between border-b border-gray-300 pb-8">
              <div className="max-w-xl">
                <h3 className="text-3xl md:text-4xl font-medium text-[#1A1A1A] mb-3">
                  {featuredJournal.title}
                </h3>
                <p className="text-gray-500 text-lg leading-relaxed">
                  {featuredJournal.desc}
                </p>
              </div>
              <div className="text-[#1A1A1A] text-2xl mb-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                ↗
              </div>
            </div>
          </Link>
        </div>

        {/* ============================== */}
        {/* 3-COLUMN GRID JOURNALS         */}
        {/* ============================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {journalEntries.map((entry) => (
            <Link key={entry.id} href={entry.link} className="group flex flex-col h-full">
              
              {/* Image Container */}
              <div className="relative w-full aspect-[4/4] rounded-lg overflow-hidden bg-gray-300 mb-6">
                <Image 
                  src={entry.image} 
                  alt={entry.title}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Date Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-md text-[#1A1A1A] text-sm font-medium z-10">
                  {entry.date}
                </div>
              </div>

              {/* Text & Arrow Container */}
              <div className="flex flex-row items-end justify-between border-b border-gray-300 pb-6 flex-grow">
                <div className="pr-4">
                  <h4 className="text-2xl font-medium text-[#1A1A1A] mb-2">
                    {entry.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                    {entry.desc}
                  </p>
                </div>
                <div className="text-[#1A1A1A] text-xl mb-1 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                  ↗
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}