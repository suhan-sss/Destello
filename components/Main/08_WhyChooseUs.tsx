'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#F4F5F4]  pt-24 pb-32 px-6 md:px-8">
        
        <div className="w-full h-[1px] bg-gray-300 mb-16 md:mb-24" />

      <div className="max-w-[1600px] mx-auto">
        
        {/* ============================== */}
        {/* HEADER AREA                    */}
        {/* ============================== */}
        <div className="flex flex-row items-center justify-between mb-10">
          <h2 className="text-gray-500 text-sm md:text-base font-medium tracking-wide">
            Why Choose us
          </h2>
          
          {/* Working "Let's talk" Link with Hover Effect */}
          <Link 
            href="/Contact" 
            className="text-[#1A1A1A] text-base md:text-lg font-medium border-b border-[#1A1A1A] pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors flex items-center gap-1 group"
          >
            Let&apos;s talk
            <span className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              ↗
            </span>
          </Link>
        </div>

        {/* ============================== */}
        {/* 4-COLUMN GRID                  */}
        {/* ============================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* CARD 1: Destello Studio Image */}
          <div className="relative w-full min-h-[480px] rounded-3xl overflow-hidden group flex flex-col justify-between p-8">
            <Image 
              src="/Main/30.jpg" // Replace with your actual image
              alt="Destello Studio"
              fill
              className="object-cover z-0 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Dark gradient overlay to make text readable */}
            <div className="absolute inset-0 bg-black/20 z-10" />
            
            <h3 className="relative z-20 text-white text-3xl font-medium text-center mt-4">
              Destello Studio
            </h3>
            
            <div className="relative z-20 flex justify-center items-center gap-2 text-white/90 text-sm font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              Since 2014
            </div>
          </div>

          {/* CARD 2: Maya L Quote */}
          <div className="w-full min-h-[480px] rounded-3xl bg-[#EBEBEB] p-8 md:p-10 flex flex-col justify-between">
            <p className="text-[#1A1A1A] text-lg leading-relaxed">
              At Destello, we believe creativity should move people – not just visually, but emotionally and strategically. We&apos;re passionate about helping brands find their voice, tell their story, and make a lasting impact.
            </p>
            
            <div>
              <div className="w-full h-[1px] bg-gray-300 mb-6" />
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden bg-gray-300">
                  <Image 
                    src="/Main/mayaprofile.jpg" // Replace with your actual image
                    alt="Maya L"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[#1A1A1A] font-medium text-lg">Maya L</span>
                  <span className="text-gray-500 text-sm">Marketing Lead at Destello</span>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3: Trusted Outcomes (Dark Card) */}
          <div className="relative w-full min-h-[480px] rounded-3xl bg-[#222222] p-8 md:p-10 flex flex-col justify-between overflow-hidden">
            <h3 className="text-white text-xl font-medium relative z-20">
              Trusted Outcomes
            </h3>

            {/* Concentric Circles Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <div className="absolute w-[200px] h-[200px] rounded-full border border-white/5" />
              <div className="absolute w-[300px] h-[300px] rounded-full border border-white/5" />
              <div className="absolute w-[400px] h-[400px] rounded-full border border-white/5" />
            </div>

            <div className="relative z-20 flex flex-col items-center justify-center text-center mt-8">
              <span className="text-white text-[80px] leading-none font-medium tracking-tighter">
                99%
              </span>
              <span className="text-gray-400 text-sm mt-2">
                Success Rate
              </span>
            </div>

            <div className="relative z-20 flex justify-end">
              {/* Working "View all works" Link with Hover Effect */}
              <Link 
                href="/works" 
                className="text-white text-base border-b border-white pb-0.5 hover:text-gray-400 hover:border-gray-400 transition-colors flex items-center gap-1 group"
              >
                View all works
                <span className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          {/* CARD 4: Contact Information */}
          <div className="w-full min-h-[480px] rounded-3xl bg-[#EBEBEB] p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-[#1A1A1A] text-xl font-medium mb-6">
                Contact
              </h3>
              <div className="w-full h-[1px] bg-gray-300 mb-6" />
              <p className="text-gray-500 text-base leading-relaxed">
                Big ideas start with a conversation. Whether you&apos;re ready to launch a new brand, elevate your visuals, or explore fresh creative possibilities
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <a 
                href="mailto:hello@destello.com" 
                className="text-[#1A1A1A] text-lg font-medium hover:text-gray-500 transition-colors"
              >
                hello@destello.com
              </a>
              <a 
                href="tel:+001234567890" 
                className="text-gray-600 hover:text-[#1A1A1A] transition-colors"
              >
                +00 1234567890
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}