'use client';



import React from 'react';

import { motion } from 'framer-motion';



export default function Hero() {

  const fadeUpConfig = {

    initial: { opacity: 0, y: 30 },

    animate: { opacity: 1, y: 0 },

    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }

  };



  return (

    // Replaced pt-32 with pt-8 on mobile so the flex-center works perfectly

    // Desktop remains pt-40

    <section className="relative w-full h-[100dvh] md:h-[80dvh] bg-[#F0F0F0] flex flex-col justify-between pt-8 md:pt-40 px-6 md:px-8 pb-2 md:pb-4 overflow-hidden z-10">

     

      {/* =========================================

          TOP SECTION: TWO-COLUMN TEXT

      ========================================= */}

      {/* This new wrapper acts as a vertically centered flexbox ONLY on mobile.

        On desktop (md:block), it reverts to your original top-aligned behavior.

      */}

      <div className="flex-1 flex flex-col justify-center md:block w-full pb-10 md:pb-0">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 w-full">

         

          {/* Left Small Text */}

          <motion.div

            {...fadeUpConfig}

            className="col-span-1 md:col-span-3 md:col-start-1"

          >

            <p className="text-[#4A4A4A] text-lg md:text-xl leading-snug tracking-tight max-w-[280px]">

              Designing striking <br className="hidden md:block" />

              visions and digital worlds for <br className="hidden md:block" />

              iconic brands.

            </p>

          </motion.div>



          {/* Right Large Text */}

          <motion.div

            {...fadeUpConfig} transition={{ ...fadeUpConfig.transition, delay: 0.1 }}

            className="col-span-1 md:col-span-6 md:col-start-6 lg:col-start-7"

          >

           
            <h2 className="text-[#1A1A1A] text-2xl lg:text-[32px] indent-[40px] md:indent-[100px] leading-[1.1] tracking-tight font-medium max-w-[600px]">

              Since 2014, crafting transform <br/>digital experiences that matter.

            </h2>

          </motion.div>



        </div>

      </div>



      {/* =========================================

          BOTTOM SECTION: GIANT "DESTELLO"

      ========================================= */}

      <motion.div

        initial={{ opacity: 0, y: 50 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}

        className="w-full flex items-end justify-center mt-auto"

      >

        <h1

          
          className="text-[21vw] md:text-[25vw] leading-[0.75] tracking-[-0.06em] font-medium text-[#1A1A1A] w-full text-center select-none"

        >

          destello

        </h1>

      </motion.div>



    </section>

  );

}