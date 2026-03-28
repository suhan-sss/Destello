'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

// ==========================================
// REUSABLE ROLLING TEXT LINK COMPONENT (Desktop)
// ==========================================
const RollingLink = ({ href, text, isActive }: { href: string; text: string; isActive?: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const premiumEase = [0.16, 1, 0.3, 1];

  // Force a hard refresh if the user clicks the active link
  const handleClick = (e: React.MouseEvent) => {
    if (isActive) {
      e.preventDefault();
      window.location.href = href; 
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden block w-fit transition-all ${
        isActive ? 'border-b border-current pb-0.5 opacity-100' : 'opacity-70 hover:opacity-100'
      }`}
    >
      <motion.div
        animate={{ y: isHovered ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: premiumEase }}
        className="flex items-center whitespace-nowrap"
      >
        {text}
      </motion.div>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: isHovered ? '0%' : '100%' }}
        transition={{ duration: 0.4, ease: premiumEase }}
        className="absolute inset-0 flex items-center whitespace-nowrap"
      >
        {text}
      </motion.div>
    </Link>
  );
};

// ==========================================
// MAIN HEADER
// ==========================================
export default function Header() {
  const { scrollY } = useScroll();
  const pathname = usePathname(); 
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactHovered, setIsContactHovered] = useState(false);
  
  // Mobile Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const premiumEase = [0.16, 1, 0.3, 1];

  // Trigger logo swap on scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 100);
  });

  // Helper function to handle case-insensitive URL matching
  const checkActive = (path: string) => pathname?.toLowerCase() === path.toLowerCase();

  // Prevent scrolling on the body when the mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  // Mobile Menu Links Data
  const mobileLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/About' },
    { name: 'Works', path: '/Works' },
    { name: 'Expertise', path: '/Expertise' },
    { name: 'Journals', path: '/Journals' },
    { name: 'Contact', path: '/Contact' }
  ];

  const socialLinks = ['Twitter (X)', 'Instagram', 'Linkedin', 'Framer'];

  return (
    <>
      {/* ============================================== */}
      {/* 1. FIXED MIX-BLEND HEADER (Always on top)      */}
      {/* ============================================== */}
      <header className="fixed top-0 left-0 w-full z-40 px-6 md:px-8 py-6 flex items-center justify-between text-white mix-blend-difference pointer-events-none">
        
        {/* LEFT: SCROLLING LOGO */}
        <div className="flex-1 pointer-events-auto">
          <div className="relative h-7 overflow-hidden flex items-center text-xl md:text-2xl tracking-tight font-medium">
            <motion.div
              animate={{ y: isScrolled ? '-100%' : '0%', opacity: isScrolled ? 0 : 1 }}
              transition={{ duration: 0.6, ease: premiumEase }}
              className="absolute origin-left whitespace-nowrap z-10 pointer-events-auto"
            >
              <Link 
                href="/" 
                // Also refresh if clicking the logo while on the homepage
                onClick={(e) => { 
                  if (checkActive('/')) { 
                    e.preventDefault(); 
                    window.location.href = '/'; 
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }} 
                className="block cursor-pointer hover:opacity-70 transition-opacity"
              >
                Cre8tive digital studio
              </Link>
            </motion.div>
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: isScrolled ? '0%' : '100%', opacity: isScrolled ? 1 : 0 }}
              transition={{ duration: 0.6, ease: premiumEase }}
              className="absolute origin-left whitespace-nowrap z-10 pointer-events-auto"
            >
              <Link 
                href="/" 
                onClick={(e) => { 
                  if (checkActive('/')) { 
                    e.preventDefault(); 
                    window.location.href = '/'; 
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}  
                className="block cursor-pointer hover:opacity-70 transition-opacity"
              >
                Destello
              </Link>
            </motion.div>
          </div>
        </div>

        {/* CENTER: DESKTOP NAVIGATION */}
        <nav className="hidden md:flex gap-8 text-base font-medium pointer-events-auto md:ml-[400px]">
          <RollingLink href="/" text="Home" isActive={checkActive("/")} />
          <RollingLink href="/About" text="About" isActive={checkActive("/About")} />
          <RollingLink href="/Works" text="Works" isActive={checkActive("/Works")} />
          <RollingLink href="/Expertise" text="Expertise" isActive={checkActive("/Expertise")} />
          <RollingLink href="/Journals" text="Journals" isActive={checkActive("/Journals")} />
        </nav>

        {/* RIGHT: DESKTOP CONTACT BUTTON */}
        <div className="hidden md:flex flex-1 justify-end pointer-events-auto">
          <Link 
            href="/Contact" 
            onClick={(e) => {
              if (checkActive("/Contact")) {
                e.preventDefault();
                window.location.href = "/Contact";
              }
            }}
            className={`relative overflow-hidden flex items-center w-fit text-base font-medium transition-all ${
              checkActive("/Contact") ? 'border-b border-current pb-0.5 opacity-100' : 'opacity-70 hover:opacity-100'
            }`}
            onMouseEnter={() => setIsContactHovered(true)}
            onMouseLeave={() => setIsContactHovered(false)}
          >
            <motion.div animate={{ y: isContactHovered ? '-100%' : '0%' }} transition={{ duration: 0.4, ease: premiumEase }} className="flex items-center gap-1 whitespace-nowrap">
              Contact us <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-0.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
            </motion.div>
            <motion.div initial={{ y: '100%' }} animate={{ y: isContactHovered ? '0%' : '100%' }} transition={{ duration: 0.4, ease: premiumEase }} className="absolute inset-0 flex items-center gap-1 whitespace-nowrap">
              Contact us <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-0.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
            </motion.div>
          </Link>
        </div>

        {/* RIGHT: MOBILE MENU BUTTON */}
        <div className="flex md:hidden flex-1 justify-end pointer-events-auto">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-lg font-medium hover:opacity-70 transition-opacity"
          >
            Menu
          </button>
        </div>
      </header>

      {/* ============================================== */}
      {/* 2. FULL SCREEN MOBILE MENU OVERLAY             */}
      {/* ============================================== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: premiumEase }}
            className="fixed inset-0 z-50 bg-[#F0F0F0] text-[#1A1A1A] flex flex-col px-6 py-6 overflow-hidden"
          >
            
            {/* Overlay Header: Logo & Close Button */}
            <div className="flex justify-between items-center text-xl font-medium pt-1">
              <span>Destello</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:opacity-70 transition-opacity"
              >
                Close
              </button>
            </div>

            {/* Giant Navigation Links */}
            <div className="flex-1 flex flex-col justify-center mt-12 gap-1">
              {mobileLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.05), duration: 0.6, ease: premiumEase }}
                >
                  <Link 
                    href={link.path}
                    onClick={(e) => {
                      if (checkActive(link.path)) {
                        e.preventDefault();
                        window.location.href = link.path; // Hard refresh if already active
                      } else {
                        setIsMobileMenuOpen(false); // Close menu normally if navigating elsewhere
                      }
                    }} 
                    className="text-[13vw] leading-[1.1] tracking-tighter font-medium hover:opacity-60 transition-opacity block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom Socials Footer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="border-t border-black/10 pt-6 pb-4 flex flex-col gap-2 mt-auto"
            >
              {socialLinks.map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="text-lg font-light opacity-80 hover:opacity-100 transition-opacity w-fit"
                >
                  {social}
                </a>
              ))}
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}