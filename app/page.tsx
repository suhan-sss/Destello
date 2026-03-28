
import Hero from "@/components/Main/01_Hero";
import AboutPreview from "@/components/Main/02_AboutPreview";
import ShowcaseImage from "@/components/Main/03_ShowcaseImage";
import SelectedWorks from "@/components/Main/04_selectedWorks";
import LogoMarquee from "@/components/Main/05_LogoMarquee";
import ExpertiseGrid from "@/components/Main/06_ExpertiseGrid";
import Process from "@/components/Main/07_Process";
import WhyChooseUs from "@/components/Main/08_WhyChooseUs";
import TestimonialSection from "@/components/Main/09_TestimonialSection";
import ShowcaseImage2 from "@/components/Main/10_ShowcaseImage2";
import CreativeJournals from "@/components/Main/11_CreativeJournals";
import FAQ from "@/components/Main/12_FAQ";

import ExpandingFooter from "@/components/Main/14_ExpandingFooter";


export default function Home() {
  return (
    <main>
     
      <Hero />
      <AboutPreview />
      <ShowcaseImage />
      <SelectedWorks/>
      <LogoMarquee/>
      <ExpertiseGrid/>
      <Process/>
      <WhyChooseUs/>
      <TestimonialSection/>
       <ShowcaseImage2 />
       <CreativeJournals/>
       <FAQ/>
       
       <ExpandingFooter/>
    </main>
  );
}