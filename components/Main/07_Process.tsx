'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

// --- DATA FOR THE 4 STEPS ---
const processData = [
  {
    id: '1',
    title: 'Spark the Vision',
    desc: 'Every project begins with curiosity. We listen deeply to your story, your dreams, and the unique spark that sets your brand apart. Through workshops, conversations, and research, we uncover hidden insights and bold opportunities that become the seeds of your brand’s future.\n\nWe believe the best ideas come from true connection – and that’s where we start.',
    img: '/Main/26.jpg', 
  },
  {
    id: '2',
    title: 'Craft the Blueprint',
    desc: 'Next, we turn discovery into direction. We translate insights into a strategic blueprint, defining your brand’s voice, positioning, and visual narrative. Every detail is considered: how your brand should feel, sound, and be remembered.\n\nThis stage sets the stage for creativity to thrive with clarity and purpose.',
    img: '/Main/27.jpg',
  },
  {
    id: '3',
    title: 'Design the Experience',
    desc: 'Now, the magic takes shape. Our designers, creatives, and content makers breathe life into your vision through stunning visuals, evocative storytelling, and meticulously crafted assets. Whether it’s a brand identity, a photography series, or a digital campaign, we create work that is both beautiful and built to perform.\n\nWe design not just for aesthetics – but for emotion, connection, and impact.',
    img: '/Main/28.jpg',
  },
  {
    id: '4',
    title: 'Launch & Illuminate',
    desc: 'We believe a brand deserves a moment in the spotlight. We meticulously prepare for launch, ensuring every asset, message, and visual is aligned for maximum impact. Our team supports you in rolling out your new identity or campaign seamlessly, empowering you to shine across every platform and touchpoint.\n\nEven after launch, we stay close – refining, optimizing, and ensuring your brand continues to grow and inspire.',
    img: '/Main/29.jpg',
  }
];

// --- INDIVIDUAL SCROLLING STEP COMPONENT ---
const ProcessStep = ({ 
  step, 
  index, 
  setActiveIndex 
}: { 
  step: typeof processData[0], 
  index: number, 
  setActiveIndex: (val: number) => void 
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Detect scroll progress for this specific block
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"] 
  });

  // Safely trigger the active index when this block is in the center
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0 && latest < 1) {
      setActiveIndex(index);
    }
  });

  // Image Animations
  const containerScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className="flex flex-col bg-[#F4F5F4] mb-40 last:mb-0 ">
      <h3 className="text-4xl md:text-5xl font-medium text-[#1A1A1A] mb-6 tracking-tight">
        {step.title}
      </h3>
      <p className="text-[#1A1A1A] opacity-80 text-lg leading-relaxed whitespace-pre-line mb-12 max-w-2xl">
        {step.desc}
      </p>

      {/* Animated Image Container */}
      <motion.div
        style={{ scale: containerScale }}
        className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-xl overflow-hidden bg-gray-300 origin-bottom"
      >
        <motion.div 
          style={{ y: imageParallaxY }} 
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
        >
          <Image src={step.img} alt={step.title} fill className="object-cover" />
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- MAIN SECTION ---
export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // 1. Track scroll progress for the whole section to trigger the "0" animation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"] 
  });

  // 2. Map scroll progress to move the "0" from 100% (bottom) to 0% (top)
  const yMove = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#F4F5F4] pt-24 md:pt-32 pb-32 px-6 md:px-8">
      
      {/* ============================== */}
      {/* TOP HEADER (Restored EXACTLY)  */}
      {/* ============================== */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8">
        <p className="max-w-[220px] text-[#1A1A1A] text-sm md:text-base leading-relaxed">
          At Destello, creativity isn’t just a step – it’s the soul of everything we do.
        </p>
        <h2 className="text-6xl md:text-[80px] font-medium text-[#1A1A1A] tracking-tight leading-none">
          Our Process
        </h2>
      </div>

      <div className="w-full h-[1px] bg-gray-300 mb-16 md:mb-24" />

      {/* ============================== */}
      {/* SPLIT CONTENT AREA             */}
      {/* ============================== */}
      <div className="flex flex-col md:flex-row relative items-start">
        
        {/* LEFT COLUMN: Sticky Slot Machine Numbers aligned to the TOP */}
        <div className="w-full md:w-6/12 sticky top-32 h-fit hidden md:flex items-start">
          
          <div className="flex h-[1em] overflow-hidden text-[10rem] lg:text-[16rem] leading-none font-medium text-[#1A1A1A] tracking-tighter">
            
            {/* The "0" - Smoothly slides in on scroll */}
            <motion.div
              style={{ y: yMove }}
              className="flex items-center justify-center"
            >
              0
            </motion.div>

            {/* The "1-4" - Scrolls based on active step */}
            <motion.div
              animate={{ y: `-${activeIndex * 100}%` }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              {processData.map((_, i) => (
                <span key={i} className="h-[1em] flex items-center justify-center">
                  {i + 1}
                </span>
              ))}
            </motion.div>

          </div>
        </div>

        {/* RIGHT COLUMN: Scrolling Steps */}
        <div className="w-full md:w-7/12 flex flex-col pl-0 md:pl-16">
          {processData.map((step, index) => (
            <ProcessStep 
              key={step.id} 
              step={step} 
              index={index} 
              setActiveIndex={setActiveIndex} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}