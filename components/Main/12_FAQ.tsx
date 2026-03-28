'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqData = [
  {
    question: "What services does Destello Studio offer?",
    answer: "We specialize in brand identity, web design, and digital strategy tailored for modern businesses looking to scale."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes, we collaborate with brands globally using seamless digital communication tools and specialized workflows."
  },
  {
    question: "What types of brands do you work with?",
    answer: "From lifestyle startups to established tech enterprises, we work with anyone who values high-fidelity design."
  },
  {
    question: "How involved will we be in the process?",
    answer: "Our process is highly collaborative. You'll be involved in every major milestone from discovery to final delivery."
  },
  {
    question: "What's your typical project timeline?",
    answer: "A standard project typically spans 4-8 weeks, depending on complexity and specific requirements."
  },
  {
    question: "How do we get started with Destello Studio?",
    answer: "Reach out via our contact page. We'll set up a discovery call to align on your vision and goals."
  }
];

const FAQ = () => {
  const [activeId, setActiveId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const width = useTransform(scrollYProgress, [0, 1], ["70%", "150%"]);
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={containerRef} className="bg-[#F0F0F0] py-24 px-6 md:px-8 font-sans text-[#1A1A1A]">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-300 pb-10 mb-20">
        <h1 className="text-4xl md:text-7xl tracking-tight leading-[0.9] font-medium">
          Frequently <br /> Asked Questions
        </h1>
        
        <Link 
          href="/Journals" 
          className="text-[#1A1A1A] text-lg border-b border-[#1A1A1A] pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors flex items-center gap-1 group w-fit mb-2"
        >
          See all journals
          <span className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
            ↗
          </span>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row items-start">
        
        {/* LEFT COLUMN: 50% width, Sticky Image Window */}
        <div className="w-full md:w-1/2 relative  mb-12 md:mb-0">
          <div className="w-[300px] h-[360px] rounded-[8px] overflow-hidden relative ">
            <motion.div 
              style={{ width, x: "-50%", left: "50%" }} 
              className="absolute h-full"
            >
              <motion.div
                style={{ y }}
                className="absolute top-[-20%] rounded-[8px] left-0 w-full h-[140%]"
              >
                <Image 
                  src="/Main/36.jpg" 
                  alt="FAQ Parallax"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="mt-8">
            <p className="text-[#666666] text-base leading-relaxed max-w-[260px]">
              Got questions? We've gathered the most common answers to help you understand how we work.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: 50% width, Boxed Question Style */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className="bg-[#EBEBEB] rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setActiveId(activeId === index ? null : index)}
                className="w-full flex justify-between items-center py-6 px-4 hover:cursor-pointer text-left group outline-none"
              >
                <span className="text-lg md:text-xl font-bold tracking-tight pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: activeId === index ? 360 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="shrink-0"
                >
                  <Plus size={24} strokeWidth={1.5} />
                </motion.div>
              </button>
              
              <AnimatePresence initial={false}>
                {activeId === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="pb-10 px-8 text-[#555555] text-lg max-w-xl leading-relaxed">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;