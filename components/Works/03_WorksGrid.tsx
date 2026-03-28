'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link'; // Added Link import
import { motion } from 'framer-motion';

// --- PROJECTS DATA ---
const projectsData = [
  { id: 'proj-1',  num: '1', title: 'Spin Rally', roles: 'Art Direction\nSocial Media\nContent', img: '/Main/3i.jpg', hoverImg: '/Main/3.jpg' },
  { id: 'proj-2',  num: '2', title: 'Velvet Frame', roles: 'Visual Strategy\nCreative Direction', img: '/Main/4i.jpg', hoverImg: '/Main/4.jpg' },
  { id: 'proj-3',  num: '3', title: 'Shoreline', roles: 'Brand Identity\nWeb Design', img: '/Main/5i.jpg', hoverImg: '/Main/5.jpg' },
  { id: 'proj-4',  num: '4', title: 'LuminEdge', roles: '3D Motion\nCampaign', img: '/Main/6i.jpg', hoverImg: '/Main/6.jpg' },
  { id: 'proj-5',  num: '5', title: 'Pulse Narrative', roles: 'UX/UI Design\nDevelopment', img: '/Main/7i.jpg', hoverImg: '/Main/7.jpg' },
  { id: 'proj-6',  num: '6', title: 'Royal Radiance', roles: 'Art Direction\nPhotography', img: '/Main/8i.jpg', hoverImg: '/Main/8.jpg' },
  { id: 'proj-7',  num: '7', title: 'Starry Sky', roles: 'Social Media\nCopywriting', img: '/Main/9i.jpg', hoverImg: '/Main/9.jpg' },
  { id: 'proj-8',  num: '8', title: 'AeroDrive', roles: 'Digital Product\nApp Design', img: '/Main/10i.jpg', hoverImg: '/Main/10.jpg' },
  { id: 'proj-9',  num: '9', title: 'Veloura', roles: 'Branding\nStrategy', img: '/Works/9.jpg', hoverImg: '/Works/9i.jpg' },
  { id: 'proj-10', num: '10', title: 'Midnight Pulse', roles: 'Motion\nCreative Consulting', img: '/Works/10.jpg', hoverImg: '/Works/10i.jpg' },
];

// ==========================================
// ROLLING TEXT INDEX ITEM COMPONENT
// ==========================================
const IndexItem = ({ num, title, onClick }: { num: string; title: string; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex items-center gap-4 py-1.5 cursor-pointer text-[#1A1A1A] font-medium w-fit opacity-70 hover:opacity-100 transition-opacity"
    >
      <span className="text-xs opacity-60 w-6">({num})</span>
      <div className="relative h-6 overflow-hidden flex-1">
        <motion.div
          animate={{ y: isHovered ? '-100%' : '0%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap"
        >
          {title}
        </motion.div>
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: isHovered ? '0%' : '100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 whitespace-nowrap"
        >
          {title}
        </motion.div>
      </div>
    </li>
  );
};

// ==========================================
// MAIN WORKS GRID COMPONENT
// ==========================================
export default function WorksGrid() {
  
  // Smooth scroll function for the Index links
  const scrollToProject = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset by 120px so the sticky header doesn't cover the image when it scrolls
      const y = element.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-[#F0F0F0] text-[#1A1A1A] px-6 md:px-8 pt-16 lg:pt-24 pb-32">
      
      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
        
        {/* ========================================== */}
        {/* LEFT SIDE: Sticky Index Sidebar            */}
        {/* ========================================== */}
        <div className="hidden lg:flex flex-col w-[20%] sticky top-32 h-fit">
          <p className="text-sm opacity-50 mb-8 font-medium">Index</p>
          
          <ul className="flex flex-col gap-1">
            {projectsData.map((project) => (
              <IndexItem 
                key={`index-${project.id}`} 
                num={project.num} 
                title={project.title} 
                onClick={() => scrollToProject(project.id)} 
              />
            ))}
          </ul>
        </div>

        {/* ========================================== */}
        {/* RIGHT SIDE: 2-Column Project Grid          */}
        {/* ========================================== */}
        <div className="w-full lg:w-[80%] grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16 lg:gap-x-12 lg:gap-y-24">
          
          {projectsData.map((project, index) => (
            <motion.div 
              key={project.id}
              id={project.id} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5"
            >
              
              {/* THE FIX: Wrapped the image container in a Link component pointing to the dynamic route */}
              <Link href={`/Works/${project.id}`}>
                {/* Image Container with Floating Image Hover Effect */}
                <motion.div 
                  whileHover="hover"
                  initial="initial"
                  className="relative w-full aspect-[4/5] rounded-xl overflow-hidden cursor-pointer bg-black/5"
                >
                  {/* 1. Base Image (Blurs and scales slightly down on hover) */}
                  <motion.div 
                    variants={{
                      initial: { filter: "blur(0px)", scale: 1, opacity: 1 },
                      hover: { filter: "blur(8px)", scale: 1.05, opacity: 0.8 } 
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full z-0"
                  >
                    <Image 
                      src={project.img} 
                      alt={project.title} 
                      fill 
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </motion.div>

                  {/* 2. Floating Hover Image (Pops up in center) */}
                  <motion.div
                    variants={{
                      initial: { opacity: 0, scale: 0.8 },
                      hover: { opacity: 1, scale: 1 } 
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 m-auto w-[55%] h-[55%] rounded-lg overflow-hidden shadow-2xl z-10 pointer-events-none"
                  >
                    <Image 
                      src={project.hoverImg} 
                      alt={`${project.title} detail`} 
                      fill 
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </motion.div>
                </motion.div>
              </Link>

              {/* Project Meta Details */}
              <div className="flex justify-between items-start pt-1">
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight">
                  {project.title}
                </h3>
                
                <div className="flex flex-col items-end text-sm opacity-50 font-light text-right">
                  {/* Safely splitting the roles string into an array */}
                  {project.roles.split('\n').map((role, i) => (
                    <span key={i}>{role}</span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}