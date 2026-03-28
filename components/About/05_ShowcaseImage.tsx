'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ShowcaseImage() {
const containerRef = useRef<HTMLDivElement>(null);

const { scrollYProgress: expandProgress } = useScroll({
target: containerRef,
offset: ["start end", "end start"]
});

const { scrollYProgress: parallaxProgress } = useScroll({
target: containerRef,
offset: ["start end", "end start"]
});

const width = useTransform(expandProgress, [0, 1], ["70%", "150%"]);

const y = useTransform(parallaxProgress, [0, 1], ["-15%", "15%"]);

return (
<section ref={containerRef} className="relative w-full h-[100dvh] bg-[#F0F0F0] z-10">

  {/* 1. Restored your px-6 md:px-8 padding! */}
  {/* 2. Fixed the "absolute" typo */}
  <div className="absolute top-0 w-full h-[100dvh] flex items-center justify-center px-6 md:px-8 overflow-hidden">
    
    {/* THE WINDOW */}
    <motion.div 
      style={{ width }} 
      // 3. Restored your rounded-[16px]!
      // 4. Made it h-full so it takes up the full vertical height of the container
      className="relative h-full overflow-hidden bg-[#F0F0F0] rounded-[16px]"
    >
      
      <motion.div
        style={{ y }}
        className="absolute top-[-20%] left-0 w-full h-[140%]"
      >
        <Image 
          src="/About/3.jpg" 
          alt="Destello Showcase"
          fill
          className="object-cover"
          priority
        />
      </motion.div>

    </motion.div>

  </div>
</section>
);
}