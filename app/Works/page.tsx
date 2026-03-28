import React from 'react';

import WorksHero from '@/components/Works/01_WorksHero';
import WorkPreview from '@/components/Works/02_WorkPreview';
import WorksGrid from '@/components/Works/03_WorksGrid';



import ExpandingFooter from "@/components/Main/14_ExpandingFooter";



export default function WorksPage() {
  return (
    <main className="min-h-screen bg-[#F0F0F0]">
      {/* Our newly perfected glass header automatically handles the active state! */}
      
      
      {/* The Hero Section */}
      <WorksHero />
      <WorkPreview/>
      <WorksGrid/>



    

      <ExpandingFooter/>

    </main>
  );
}