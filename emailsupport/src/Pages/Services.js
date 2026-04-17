import React from 'react';
import ServicesHeroSection from '../Components/ServicesComp/SerHero/SerHero/ServicesHeroSection';
import ServiceOverview from '../Components/ServicesComp/SerIntro/ServiceOverview';
import Work from '../Components/ServicesComp/Works/Work';

import FAQ from '../Components/HomeComp/FAQ/FAQ';
import Action from '../Components/ServicesComp/Action/Action'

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
