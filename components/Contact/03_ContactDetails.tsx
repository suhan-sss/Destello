'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ContactDetails() {
  return (
    <section className="w-full bg-[#F0F0F0] text-[#1A1A1A] px-6 md:px-8 pb-32">
      <div className="max-w-[1600px] mx-auto flex flex-col">
        
        {/* ROW 1: Let's Talk */}
        <div className="border-t border-black/10 py-12 flex flex-col md:flex-row gap-10 md:gap-8">
          {/* Label */}
          <div className="w-full md:w-1/3">
            <h3 className="text-xl md:text-2xl tracking-tight">/ Let's Talk</h3>
          </div>
          {/* Primary Info */}
          <div className="w-full md:w-1/3 flex flex-col gap-2">
            <span className="text-[#1A1A1A] opacity-50 text-lg">Say hello!</span>
            <Link 
              href="mailto:hello@destello.com" 
              className="text-xl md:text-2xl tracking-tight border-b border-[#1A1A1A] w-fit hover:opacity-70 transition-opacity pb-0.5"
            >
              hello@destello.com
            </Link>
          </div>
          {/* Secondary Info */}
          <div className="w-full md:w-1/3 flex flex-col gap-2">
            <span className="text-[#1A1A1A] opacity-50 text-lg">For Enquiries</span>
            <Link 
              href="mailto:contact@destello.com" 
              className="text-xl md:text-2xl tracking-tight border-b border-[#1A1A1A] w-fit hover:opacity-70 transition-opacity pb-0.5"
            >
              contact@destello.com
            </Link>
          </div>
        </div>

        {/* ROW 2: Location */}
        <div className="border-t border-black/10 py-12 flex flex-col md:flex-row gap-10 md:gap-8">
          <div className="w-full md:w-1/3">
            <h3 className="text-xl md:text-2xl tracking-tight">/ Location</h3>
          </div>
          <div className="w-full md:w-1/3 flex flex-col gap-2 pr-8">
            <span className="text-[#1A1A1A] opacity-50 text-lg">Address</span>
            <p className="text-xl md:text-2xl tracking-tight leading-[1.4]">
              23 Curtain Road Shoreditch,<br />
              London EC2A 3LT United<br />
              Kingdom
            </p>
          </div>
          <div className="w-full md:w-1/3 flex flex-col gap-2">
            <span className="text-[#1A1A1A] opacity-50 text-lg">Google Map</span>
            <Link 
              href="#" 
              target="_blank"
              className="text-xl md:text-2xl tracking-tight border-b border-[#1A1A1A] w-fit hover:opacity-70 transition-opacity pb-0.5"
            >
              Get Direction
            </Link>
          </div>
        </div>

        {/* ROW 3: Contact (Socials & Phone) */}
        <div className="border-t border-black/10 py-12 flex flex-col md:flex-row gap-10 md:gap-8 border-b">
          <div className="w-full md:w-1/3">
            <h3 className="text-xl md:text-2xl tracking-tight">/ Contact</h3>
          </div>
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <span className="text-[#1A1A1A] opacity-50 text-lg">Socials</span>
            <div className="flex flex-col items-start gap-1">
              {['Twitter (X)', 'Instagram', 'Linkedin', 'Framer'].map((social) => (
                <Link 
                  key={social}
                  href="#" 
                  className="text-xl md:text-2xl tracking-tight border-b border-[#1A1A1A] w-fit hover:opacity-70 transition-opacity pb-0.5"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <span className="text-[#1A1A1A] opacity-50 text-lg">Phone</span>
            <div className="flex flex-col items-start gap-1">
              <Link href="tel:+001234567890" className="text-xl md:text-2xl tracking-tight border-b border-[#1A1A1A] w-fit hover:opacity-70 transition-opacity pb-0.5">
                +00 1234567890
              </Link>
              <Link href="tel:+021234567890" className="text-xl md:text-2xl tracking-tight border-b border-[#1A1A1A] w-fit hover:opacity-70 transition-opacity pb-0.5">
                +02 1234567890
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}