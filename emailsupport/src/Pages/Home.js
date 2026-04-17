import React from 'react';
import HeroSection from '../Components/HomeComp/HeroSection/HeroSection'
import Support from '../Components/HomeComp/Support/Support';
import Customer from '../Components/HomeComp/Customer/Customer';

import FAQ from '../Components/HomeComp/FAQ/FAQ'
import Compliance from '../Components/HomeComp/Compliance/Compliance';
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