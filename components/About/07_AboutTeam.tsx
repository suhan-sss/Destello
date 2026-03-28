'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent, useTransform, useSpring } from 'framer-motion';

// --- TEAM DATA ---
const teamData = [
  { id: 1, name: "Elena Mendez", role: "Founder & Creative Director", img: "/About/11.jpg" },
  { id: 2, name: "Rafael Torres", role: "Strategy Lead", img: "/About/12.jpg" },
  { id: 3, name: "Amira Patel", role: "Head of Production", img: "/About/13.jpg" },
  { id: 4, name: "Luca Bianchi", role: "Motion Design Director", img: "/About/14.jpg" },
  { id: 5, name: "Zoe Chen", role: "Visual Strategist", img: "/About/15.jpg" },
  { id: 6, name: "Max Holloway", role: "Lead Photographer", img: "/About/16.jpg" },
  { id: 7, name: "Sara Okafor", role: "Senior Art Director", img: "/About/17.jpg" },
  { id: 8, name: "Hugo Meyer", role: "Social Media & Growth Strategist", img: "/About/18.jpg" },
  { id: 9, name: "Liana Brooks", role: "Copy & Narrative Lead", img: "/About/19.jpg" },
  { id: 10, name: "Camille Dubois", role: "Client Experience Manager", img: "/About/20.jpg" }
];

// --- INDIVIDUAL SCROLLING NAME COMPONENT ---
const TeamMemberItem = ({ 
  member, 
  index, 
  activeIndex, 
  setActiveIndex 
}: { 
  member: typeof teamData[0], 
  index: number, 
  activeIndex: number,
  setActiveIndex: (val: number) => void 
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"] 
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 100,
    restDelta: 0.001
  });

  const { scrollYProgress: centerProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"] 
  });

  useMotionValueEvent(centerProgress, "change", (latest) => {
    if (latest > 0 && latest < 1) {
      setActiveIndex(index);
    }
  });

  const yShift = useTransform(smoothProgress, [0, 1], [40, -40]);
  const isActive = activeIndex === index;

  return (
    <div 
      ref={ref} 
      // Adjusted padding for mobile (py-10), keeping desktop at py-24
      className="border-t border-gray-300 py-10 lg:py-24 flex flex-col justify-center overflow-hidden"
    >
      <motion.div
        style={{ y: yShift }}
        animate={{ 
          opacity: isActive ? 1 : 0.2,
          scale: isActive ? 1.05 : 0.95,
          x: isActive ? 20 : 0 
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="origin-left"
      >
        {/* Adjusted text sizing for mobile (text-3xl), desktop remains text-5xl */}
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-2 text-[#1A1A1A]">
          {member.name}
        </h3>
        <p className="text-[#1A1A1A] opacity-70 text-base lg:text-lg font-light">
          {member.role}
        </p>
      </motion.div>
    </div>
  );
};

// --- MAIN SECTION COMPONENT ---
export default function AboutTeam() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] px-6 md:px-8 pb-32">
      
      <div className="w-full border-t border-gray-300 pt-20 md:pt-32" />

      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-24">
        
        {/* ========================================== */}
        {/* LEFT SIDE: Sticky Image Box                */}
        {/* ========================================== */}
        {/* THE FIX: Made it sticky on mobile too! 
            top-[90px] h-[45vh] on mobile so it stays on screen,
            lg:top-32 lg:h-[75vh] keeps your exact desktop layout.
            z-10 ensures it stays above the scrolling text on mobile.
        */}
        <div className="w-full lg:w-[45%] sticky top-[90px] lg:top-32 h-[45vh] lg:h-[75vh] rounded-xl overflow-hidden z-10 shadow-2xl lg:shadow-none ">
          
          {teamData.map((member, index) => (
            <motion.div
              key={member.id}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ 
                opacity: activeIndex === index ? 1 : 0,
                scale: activeIndex === index ? 1 : 1.05 
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image 
                src={member.img} 
                alt={member.name} 
                fill 
                className="object-cover"
                priority={index === 0} 
              />
            </motion.div>
          ))}

        </div>

        {/* ========================================== */}
        {/* RIGHT SIDE: Scrolling Names List           */}
        {/* ========================================== */}
        {/* z-0 ensures the text slips nicely below the image on mobile */}
        <div className="w-full lg:w-[50%] flex flex-col relative z-0 mt-8 lg:mt-0">
          
          <div className="pt-[10vh] lg:pt-[30vh] pb-[50vh]">
            {teamData.map((member, index) => (
              <TeamMemberItem 
                key={member.id} 
                member={member} 
                index={index} 
                activeIndex={activeIndex} 
                setActiveIndex={setActiveIndex} 
              />
            ))}
            
            <div className="border-t border-gray-300 w-full" />
          </div>

        </div>

      </div>
    </section>
  );
}