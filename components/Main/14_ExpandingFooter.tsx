'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function SmoothRevealPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Scroll tracking over the 200vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
   offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30,
    restDelta: 0.001 
  });

  // 2. Subtle Parallax for the Hero Image
  const heroY = useTransform(smoothProgress, [0, 1], ["0%", "15%"]);

  // 3. Image Curtain Reveal: Rolls up from the bottom (0% to 100% inset)
  const heroClipPath = useTransform(
    smoothProgress,
    [0.5, 1], 
    ["inset(0% 0% 0% 0%)", "inset(0% 0% 300% 0%)"]
  );

  return (
    // FIX: Removed `overflow-x-hidden` which breaks sticky behavior in CSS.
    // Increased to h-[200vh] to provide a smooth scroll track.
    <div ref={containerRef} className="relative w-full h-[200vh] bg-[#262626]">
      
      {/* THE STICKY WRAPPER: Locks both sections to the screen while you scroll */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">

        {/* ================= FOOTER SECTION (z-0: Locked in the background) ================= */}
        <div className="absolute inset-0 w-full h-full z-0 bg-[#262626] text-white px-6 md:px-12 flex flex-col justify-between pt-20 md:pt-24 pb-6 md:pb-8">
          
          {/* Abstract Wave Background */}
          <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
            <Image 
              src="/Main/11.jpg" 
              alt="Abstract wave background" 
              fill 
              className="object-cover" 
            />
          </div>

          {/* Footer Content */}
          <div className="relative z-10 w-full">
            <div className="mb-10 md:mb-16">
              <h2 className="text-4xl md:text-7xl font-medium tracking-tight leading-none text-[#F0F0F0]">
                <span className="text-[#A6A6A6]">Creative minds,</span><br />
                Meaningful results
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-12 border-t border-white/10 pt-8 md:pt-12">
              
              {/* Contact */}
              <div className="space-y-3 md:space-y-4">
                <p className="text-[12px] uppercase tracking-widest opacity-30 font-bold">Contact</p>
                <div className="flex flex-col text-xs md:text-base gap-2 md:gap-2.5 font-light">
                  <a href="mailto:hello@destello.com" className="group relative overflow-hidden inline-block h-[1.2em] w-fit">
                    <div className="flex flex-col transition-transform duration-300 group-hover:-translate-y-1/2">
                      <span className="leading-[1.2em]">hello@destello.com</span>
                      <span className="leading-[1.2em]">hello@destello.com</span>
                    </div>
                  </a>
                  <a href="tel:+001234567890" className="group relative overflow-hidden inline-block h-[1.2em] w-fit">
                    <div className="flex flex-col transition-transform duration-300 group-hover:-translate-y-1/2">
                      <span className="leading-[1.2em]">+00 1234567890</span>
                      <span className="leading-[1.2em]">+00 1234567890</span>
                    </div>
                  </a>
                  <span className="group relative overflow-hidden inline-block h-[1.2em] w-fit">
                    <div className="flex flex-col transition-transform duration-300 group-hover:-translate-y-1/2 text-white/60">
                      <span className="leading-[1.2em]">London, UK</span>
                      <span className="leading-[1.2em]">London, UK</span>
                    </div>
                  </span>
                </div>
              </div>

              {/* Sitemap */}
              <div className="space-y-3 md:space-y-4">
                <p className="text-[12px] uppercase tracking-widest opacity-30 font-bold">Sitemap</p>
                <div className="flex flex-col text-xs md:text-base gap-2 md:gap-2.5 font-light text-[#F0F0F0]">
                  {[
                    { name: 'Home', path: '/' },
                    { name: 'About', path: '/About' },
                    { name: 'Works', path: '/Works' },
                    { name: 'Expertise', path: '/Expertise' },
                    { name: 'Journals', path: '/Journals' },
                    { name: 'Contact', path: '/Contact' }
                  ].map((link) => (
                    <Link key={link.name} href={link.path} className="group relative overflow-hidden inline-block h-[1.2em] w-fit">
                      <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                        <span className="leading-[1.2em]">{link.name}</span>
                        <span className="leading-[1.2em]">{link.name}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Socials */}
              <div className="space-y-3 md:space-y-4">
                <p className="text-[12px] uppercase tracking-widest opacity-30 font-bold">Socials</p>
                <div className="flex flex-col text-sm md:text-base gap-2 md:gap-2.5 font-light">
                  {[
                    { name: 'Twitter (X)', url: 'https://twitter.com' },
                    { name: 'Instagram', url: 'https://instagram.com' },
                    { name: 'Linkedin', url: 'https://linkedin.com' },
                    { name: 'Framer', url: 'https://Framer.com' }
                  ].map((social) => (
                    <a key={social.name} href={social.url} target="_blank" className="group relative overflow-hidden inline-block h-[1.2em] w-fit">
                      <div className="flex flex-col transition-transform duration-300 ease-in-out group-hover:-translate-y-1/2">
                        <span className="leading-[1.2em]">{social.name}</span>
                        <span className="leading-[1.2em]">{social.name}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="col-span-2 lg:col-span-1 space-y-3 md:space-y-4 mt-4 lg:mt-0">
                <p className="text-[10px] uppercase tracking-widest opacity-30 font-bold">Sign up for our newsletter</p>
                <form onSubmit={(e) => e.preventDefault()} className="relative border-b border-[#666666] pb-2 flex items-center group">
                  <input 
                    type="email" 
                    placeholder="Email*" 
                    required
                    className="bg-transparent border-none outline-none w-full text-sm md:text-base placeholder:text-[#666666] text-[#F0F0F0] pr-8" 
                  />
                  <button type="submit" className="absolute right-0 group-hover:translate-x-1 transition-transform p-1 text-[#999999]">
                     <span className="text-lg">→</span>
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Giant Logo Branding */}
          <div className="relative z-10 w-full pt-10 flex justify-center mt-auto">
            <h3 className="text-[16vw] md:text-[18vw] font-bold leading-[0.75] tracking-tighter opacity-90 select-none uppercase text-[#F0F0F0] text-center w-full">
              destello
            </h3>
          </div>
        </div>

        {/* ================= HERO SECTION (z-10: On top, clipping upward) ================= */}
        <motion.div 
          style={{ clipPath: heroClipPath }}
          className="absolute inset-0 w-full h-full z-10 bg-[#0A0A0A]"
        >
          {/* Parallax Image Wrapper */}
          <motion.div style={{ y: heroY }} className="absolute top-0 left-0 w-full h-[115%]">
            <Image
              src="/Main/37.jpg"
              alt="Close-up face"
              fill
              className="object-cover "
              priority
            />
          </motion.div>
          
          {/* Static UI Layer */}
          <div className="absolute inset-0 w-full flex flex-col px-4 md:px-8 py-8 md:py-12 text-white justify-start pb-16 md:pb-20 pointer-events-none">
            <div className="w-full pointer-events-auto max-w-6xl">
              <h1 className="text-3xl md:text-[4.5vw] leading-[1.1] md:leading-[0.95] tracking-tighter font-medium mb-12 text-white/70">
                Whether you&apos;re launching a new brand, elevating an existing one, 
                or dreaming up something entirely new — we’re here to make it real, 
                remarkable, and unforgettable.
              </h1>
            </div>

            <div className="w-full pointer-events-auto border-t border-white/30 pt-6 md:pt-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-8 md:gap-0">
                <div className="flex items-center gap-4">
                  <div className="relative w-10 h-10 md:w-14 md:h-14 rounded-full overflow-hidden shrink-0">
                    <Image src="/Main/kiaraprofile.jpg" alt="Kiara Adams" fill className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-medium text-base md:text-xl tracking-tight leading-none mb-1 text-[#F0F0F0]">Kiara Adams</p>
                    <p className="text-[9px] md:text-[10px] text-white/70 uppercase tracking-[0.2em] leading-none font-light">Marketing Lead at Destello</p>
                  </div>
                </div>
                
                <Link href="/contact" className="group w-full md:w-auto text-left">
                  <div className="text-lg md:text-3xl font-light tracking-tight border-b border-white pb-1 cursor-pointer inline-flex items-baseline gap-2 text-[#F0F0F0]">
                    Lets Connect 
                    <span className="text-base md:text-xl opacity-50 group-hover:opacity-100 transition-opacity">↗</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}