import React from 'react';
import { Link } from 'react-router-dom'
import './Compliance.css';

const complianceItems = [
  {
    icon: '/images/2008.i301.008.Personal data protection GDPR isometric background.jpg',
    title: 'GDPR',
    description: 'Full support for EU data protection laws, with tools for consent, deletion, and access control.',
  },
  {
    icon: '/images/20945658.jpg',
    title: 'AI Pact',
    description: 'Our commitment to safe, ethical, and transparent use of AI—aligned with EU and global standards.',
  },
  {
    icon: '/images/standard-quality-control-concept-m.jpg',
    title: 'CCPA',
    description: 'Comprehensive privacy features to meet California’s consumer data regulations.',
  },
  {
    icon: '/images/5666022.jpg',
    title: 'SOC2',
    description: 'Certified controls for data security, availability, integrity, privacy, and confidentiality.',
  },
];

const ComplianceGrid = () => {
  return (
    <section className="compliance-section">
      <h2>Your data stays safe. Your team stays compliant.</h2>

      <div className="compliance-grid">
        {complianceItems.map((item, index) => (
          <div className="compliance-card" key={index}>
            <img src={item.icon} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <button className="learnMore">Learn more →</button>
    </section>
  );
};

export default ComplianceGrid;
