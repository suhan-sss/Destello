'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA FOR TESTIMONIALS ---
const testimonials = [
  {
    id: 1,
    quote: "Working with Destello was a transformative experience. They didn’t just design our brand – they listened, understood, and brought our vision to life in ways we never expected. Every detail, from color to copy, reflected who we are. It was more than a project – it felt like a creative journey.",
    name: "Sara V",
    title: "Founder of Velvet Frame",
    image: "/Main/saraprofile.jpg", 
  },
  {
    id: 2,
    quote: "From the very first call, I knew Destello was different. They were deeply involved in every phase – not just producing visuals, but building a brand with purpose. Our identity now speaks directly to our audience and stands out in our market. The process was smooth, collaborative, and inspiring.",
    name: "Leila R",
    title: "Co-Founder of Spin Rally",
    image: "/Main/leilaprofile.jpg",
  },
  {
    id: 3,
    quote: "The team at Destello brought incredible energy, clarity, and taste to our rebrand. Their ability to combine strategy with stunning visual storytelling was next-level. Our launch felt seamless, and the response from our audience was immediate. We couldn’t have asked for a better creative partner.",
    name: "Jason M",
    title: "Creative Director at NovaCraft",
    image: "/Main/jasonprofile.jpg",
  },
  {
    id: 4,
    quote: "What impressed us most was Destello’s ability to turn a simple product shoot into a powerful commercial story. Their direction, use of light, and aesthetic sensibility elevated our brand beyond expectation. The images still make people stop and ask who did them.",
    name: "Milo D",
    title: "Marketing Lead at Crown & Glow",
    image: "/Main/miloprofile.jpg",
  },
  {
    id: 5,
    quote: "Our brand was scattered and unclear before working with Destello. They brought structure, tone, and identity – all while making the process feel fun and creative. Now, our social content connects, and our visuals finally reflect our values. They didn’t just deliver, they elevated us.",
    name: "Anya K",
    title: "Founder of ThreadMuse",
    image: "/Main/anyaprofile.jpg",
  },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  // Framer Motion variants: Comments come out from the bottom (y: 50 to y: 0)
  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -50, transition: { duration: 0.4, ease: "easeIn" } },
  };

  return (
    <section className="w-full bg-[#F4F5F4] pt-24 pb-32 px-6 md:px-8">
      <div className="max-w-[1600px] mx-auto">
        
        {/* ============================== */}
        {/* LARGE INTRO TEXT BLOCK         */}
        {/* ============================== */}
        <div className="mb-20">
          <h2 className="text-2xl md:text-6xl lg:text-[60px] indent-[100px]  text-[#1A1A1A] tracking-tight leading-[1.05] max-w-[100%%]">
            Real words from brands we’ve partnered with and brought to life through creativity, strategy, and meaningful brand experiences that leave a lasting impression.
          </h2>
          {/* Thin Divider Line */}
          <div className="w-full h-[1px] bg-gray-300 mt-16 md:mt-24" />
        </div>

        {/* ============================== */}
        {/* TESTIMONIAL CAROUSEL AREA      */}
        {/* ============================== */}
        <div className="flex flex-col md:flex-row relative items-start mt-16 md:mt-20">
          
          {/* Left Column - Small Title */}
          <div className="w-full md:w-6/12 mb-12 md:mb-0">
            <h3 className="text-[#1A1A1A] text-lg font-medium">What Our Clients Say</h3>
          </div>

         {/* Right Column - Sliding Comments */}
<div className="w-full md:w-7/12 flex flex-col pl-0 md:pl-8 lg:pl-16">
  
  <div className="relative w-full flex flex-col">
    
    {/* 1. THE GHOST ELEMENT: Renders the longest quote invisibly to hold the perfect amount of space */}
    <div className="invisible pointer-events-none w-full" aria-hidden="true">
      <p className="text-2xl md:text-3xl lg:text-[32px] font-medium tracking-tight leading-tight mb-12">
        The team at Destello brought incredible energy, clarity, and taste to our rebrand. Their ability to combine strategy with stunning visual storytelling was next-level. Our launch felt seamless, and the response from our audience was immediate. We couldn’t have asked for a better creative partner.
      </p>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full" />
        <div className="flex flex-col">
          <h4 className="text-xl font-medium">Name</h4>
          <p className="text-sm mt-1">Title</p>
        </div>
      </div>
    </div>

    {/* 2. THE ANIMATED ELEMENT: Floats absolutely over the perfectly sized ghost element */}
    <div className="absolute top-0 left-0 w-full h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTestimonial.id}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="absolute top-0 left-0 w-full"
        >
          <p className="text-2xl md:text-3xl lg:text-[32px] font-medium text-[#1A1A1A] tracking-tight leading-tight mb-8">
            {currentTestimonial.quote}
          </p>

          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-300">
              <Image
                src={currentTestimonial.image}
                alt={currentTestimonial.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <h4 className="text-xl font-medium text-[#1A1A1A]">{currentTestimonial.name}</h4>
              <p className="text-gray-500 text-sm mt-1">{currentTestimonial.title}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
    
    {/* 3. NAVIGATION BUTTONS: Safely pushed down by the ghost element, they will never overlap! */}
    <div className="flex space-x-4 mt-12 relative z-10">
      <button
        onClick={handlePrev}
        className="w-14 h-14 rounded-full bg-[#EBEBEB] flex items-center justify-center hover:bg-[#E0E0E0] transition-colors"
        aria-label="Previous testimonial"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        onClick={handleNext}
        className="w-14 h-14 rounded-full bg-[#EBEBEB] flex items-center justify-center hover:bg-[#E0E0E0] transition-colors"
        aria-label="Next testimonial"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>

  </div>
</div>

        </div>
      </div>
    </section>
  );
}