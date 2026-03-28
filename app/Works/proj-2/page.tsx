'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

import ExpandingFooter from "@/components/Main/14_ExpandingFooter";

const nextProject1 = { id: 'proj-3', title: 'Shoreline', roles: 'Brand Identity\nWeb Design', img: '/Works/5i.jpg', hoverImg: '/Works/5.jpg' };
const nextProject2 = { id: 'proj-4', title: 'LuminEdge', roles: '3D Motion\nCampaign', img: '/Works/6i.jpg', hoverImg: '/Works/6.jpg' };

export default function VelvetFramePage() {
  // 1. Force page to top on load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    return () => clearTimeout(timeout);
  }, []);
  
  // 2. Setup Parallax Scroll Tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"] 
  });

  // The image moves DOWN by 15% while you scroll UP
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const gallery = [
    '/Works/proj-2/1.jpg', 
    '/Works/proj-2/2.jpg', 
    '/Works/proj-2/3.jpg', 
    '/Works/proj-2/4.jpg', 
    '/Works/proj-2/5.jpg', 
    '/Works/proj-2/6.jpg', 
    '/Works/proj-2/7.jpg'
  ];

  return (
    <main className="min-h-screen bg-[#F0F0F0] text-[#1A1A1A]">
   
      {/* 1. MASSIVE HERO SECTION */}
      <section className="relative w-full h-[100dvh] flex flex-col justify-center items-center text-[#F0F0F0] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/Works/proj-2/1.jpg" alt="Velvet Frame Hero" fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="absolute top-32 left-6 md:left-8 z-10 text-sm font-medium opacity-80">
          <Link href="/Works" className="hover:opacity-70 transition-opacity">/ Works</Link>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center px-6 max-w-4xl mt-12"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[9vw] leading-[1] tracking-tighter font-medium mb-4 md:mb-6">
            Velvet Frame
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl font-light opacity-90 max-w-2xl mx-auto">
            Cinematic storytelling for the modern independent film house.
          </p>
        </motion.div>
      </section>

      {/* 2. OVERVIEW & DETAILS GRID */}
      <section className="py-24 md:py-32 px-6 md:px-8 max-w-[1600px] mx-auto">
        <div className="pb-6 mb-12 md:mb-16 border-b border-black/10">
          <span className="text-sm opacity-50 font-medium">/ Overview.</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          <div className="w-full lg:w-[35%] flex flex-col gap-10">
            <div className="flex gap-4 md:gap-12 items-start">
              <span className="text-sm opacity-50 w-12 shrink-0">Client</span>
              <span className="text-xl md:text-2xl font-medium tracking-tight">Velvet Studios</span>
            </div>
            <div className="flex gap-4 md:gap-12 items-start">
              <span className="text-sm opacity-50 w-12 shrink-0">Year</span>
              <span className="text-xl md:text-2xl font-medium tracking-tight">2024</span>
            </div>
            <div className="flex gap-4 md:gap-12 items-start">
              <span className="text-sm opacity-50 w-12 shrink-0">Role</span>
              <div className="flex flex-col gap-1">
                <span className="text-xl md:text-2xl font-medium tracking-tight">Visual Strategy</span>
                <span className="text-xl md:text-2xl font-medium tracking-tight">Creative Direction</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[65%] flex flex-col gap-8">
            <p className="text-base md:text-lg leading-[1.6] font-light opacity-80 max-w-3xl">
              A complete visual overhaul for an independent film house. We created a brand identity that feels both nostalgic and aggressively modern, utilizing soft blurs and sharp serif typography.
            </p>
            <p className="text-base md:text-lg leading-[1.6] font-light opacity-80 max-w-3xl">
              By establishing a core visual language based on analog film grain mixed with sleek digital interfaces, we helped them bridge the gap between classic cinema and the streaming era.
            </p>
          </div>

        </div>
      </section>

      {/* 3. DYNAMIC MASONRY GALLERY */}
      <section 
        ref={containerRef} 
        className="px-6 md:px-8 max-w-[1600px] mx-auto pb-32 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {gallery.map((imgSrc, index) => {
          const isFullWidth = (index + 1) % 3 === 0 || index === gallery.length - 1;

          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`relative w-full rounded-2xl overflow-hidden bg-gray-200 ${
                isFullWidth ? 'col-span-1 md:col-span-2 aspect-video md:aspect-[21/9]' : 'col-span-1 aspect-square md:aspect-[4/5]'
              }`}
            >
              {/* THE FIX: We apply the parallax Y value to this INNER element, and scale it up to 1.25 so it has room to move! */}
              <motion.div style={{ y }} className="absolute inset-0 w-full h-full scale-[1.25]">
                <Image src={imgSrc} alt={`Velvet Frame gallery ${index + 1}`} fill className="object-cover" sizes="100vw" />
              </motion.div>
            </motion.div>
          );
        })}
      </section>
      
      {/* 4. MORE WORKS */}
      <section className="pt-24 pb-32 px-6 md:px-8 max-w-[1600px] mx-auto border-t border-black/10">
        
        <div className="flex justify-between items-end pb-8 mb-16">
          <h2 className="text-5xl md:text-7xl tracking-tighter font-medium">More Works</h2>
          <Link href="/Works" className="hidden md:block text-base font-medium hover:opacity-70 transition-opacity border-b border-current pb-0.5 whitespace-nowrap">
            View all works ↗
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          <div className="w-full lg:w-[25%] border-t border-black/10 pt-6">
            <p className="text-base font-medium opacity-70 max-w-[200px]">
              A selection of our proudest collaborations.
            </p>
          </div>

          <div className="w-full lg:w-[75%] grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 border-t border-black/10 pt-6">
            {[nextProject1, nextProject2].map((work) => (
              <Link key={`more-${work.id}`} href={`/Works/${work.id}`} className="flex flex-col gap-5 group">
                
                <motion.div 
                  whileHover="hover"
                  initial="initial"
                  className="relative w-full aspect-square md:aspect-[4/5] rounded-xl overflow-hidden cursor-pointer bg-black/5"
                >
                  <motion.div 
                    variants={{
                      initial: { filter: "blur(0px)", scale: 1, opacity: 1 },
                      hover: { filter: "blur(8px)", scale: 1.05, opacity: 0.8 } 
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full z-0"
                  >
                    <Image src={work.img} alt={work.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                  </motion.div>

                  <motion.div
                    variants={{
                      initial: { opacity: 0, scale: 0.8 },
                      hover: { opacity: 1, scale: 1 } 
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 m-auto w-[55%] h-[55%] rounded-lg overflow-hidden shadow-2xl z-10 pointer-events-none"
                  >
                    <Image src={work.hoverImg} alt={`${work.title} detail`} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  </motion.div>
                </motion.div>

                <div className="flex justify-between items-start pt-1">
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight group-hover:opacity-70 transition-opacity">
                    {work.title}
                  </h3>
                  
                  <div className="flex flex-col items-end text-sm opacity-50 font-light text-right">
                    {work.roles.split('\n').map((role, i) => (
                      <span key={i}>{role}</span>
                    ))}
                  </div>
                </div>

              </Link>
            ))}
          </div>

        </div>

        <Link href="/Works" className="md:hidden block text-base font-medium hover:opacity-70 transition-opacity border-b border-current pb-0.5 w-fit mt-12">
          View all works ↗
        </Link>
      </section>

      <ExpandingFooter/>
    </main>
  );
}