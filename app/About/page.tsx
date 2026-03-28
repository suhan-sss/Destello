import React from 'react';
// Assuming your header is here
import AboutHero from '@/components/About/01_AboutHero';
import AboutSecond from '@/components/About/02_AboutSecond';
import AboutMission from '@/components/About/03_AboutMission';
import AboutDetails from '@/components/About/04_AboutDetails';
import ShowcaseImage from '@/components/About/05_ShowcaseImage';
import AboutTeamIntro from '@/components/About/06_AboutTeamIntro';
import AboutTeam from '@/components/About/07_AboutTeam';
import AboutFeatures from '@/components/About/08_AboutFeatures';




import TestimonialSection from "@/components/Main/09_TestimonialSection";

import ShowcaseImage2 from "@/components/Main/10_ShowcaseImage2";

import FAQ from "@/components/Main/12_FAQ";

import ExpandingFooter from "@/components/Main/14_ExpandingFooter";



export default function AboutPage() {
  return (
   
    <main>  


      <AboutHero />
      <AboutSecond />
      <AboutMission />
      <AboutDetails/>
      <ShowcaseImage/>
        <AboutTeamIntro/>
        <AboutTeam />
        <AboutFeatures />

{/* from main page  */
/* from main page  */
/* from main page  */
/* from main page  */}
        <TestimonialSection/>
       <ShowcaseImage2 />
       
       <FAQ/>
       <ExpandingFooter/>



     </main> 
      
  );
}