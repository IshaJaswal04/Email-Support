import React from 'react';
import ServicesHeroSection from '../Components/ServicesComp/SerHero/SerHero/ServicesHeroSection.js';
import ServiceOverview from '../Components/ServicesComp/SerIntro/ServiceOverview.js';
import Work from '../Components/ServicesComp/Works/Work.js';

import FAQ from '../Components/HomeComp/FAQ/FAQ.js';
import Action from '../Components/ServicesComp/Action/Action.js';

function Service() {
  return (
    <>
      <ServicesHeroSection />
      <ServiceOverview />
      <Work />
      
      <FAQ />
      <Action />
    </>
  );
}

export default Service;
