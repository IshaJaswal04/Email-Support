import React from 'react';
import HeroSection from '../Components/HomeComp/HeroSection/HeroSection.js';
import Support from '../Components/HomeComp/Support/Support.js';
import Customer from '../Components/HomeComp/Customer/Customer.js';

import FAQ from '../Components/HomeComp/FAQ/FAQ.js'
import Compliance from '../Components/HomeComp/Compliance/Compliance.js';
function Home() {
  return (
    <div className="home-page">
      <div className="layout">
        <HeroSection />
        <Support/>
        <Customer/>
       
        <Compliance/>
        <FAQ/>
      </div>
    </div>
  );
}

export default Home; 