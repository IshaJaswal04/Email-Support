import React from 'react';
import './ServicesHeroSection.css';

function ServicesHeroSection() {
  return (
    <div className="ServicesHeroSection">
      <div className="hero-image-container">
        <img
          src={process.env.PUBLIC_URL + '/images/maxim-ilyahov-0aRycsfH57A-unsplash.jpg'}
          alt="Email Recovery Service"
          className="hero-image"
        />
      </div>
      <div className="content">
        <span className="brand">OUR SERVICES</span>
        <h1 className="title">Comprehensive Email Recovery & Support Services</h1>
        <div className="tagline">Professional Email Data Recovery Services – Restore Your Emails Now!</div>
        <p className="subtitle">Explore our range of expert solutions designed to recover, secure, and manage your email data with confidence and ease.</p>
        <div className="actions">
          <button className="btn primary">View All Services</button>
          <button className="btn secondary">Contact Support &rarr;</button>
        </div>
      </div>
    </div>
  );
}

export default ServicesHeroSection; 