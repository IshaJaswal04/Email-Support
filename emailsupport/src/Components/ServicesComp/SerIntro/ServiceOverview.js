import React from 'react';
import './ServiceOverview.css';

function ServiceOverview() {
  return (
    <section className="service-overview">
      <div className="service-header">
        <h2>Service Overview</h2>
        <span className="service-subtitle">Empowering your business with reliable email solutions</span>
      </div>
      <p className="service-description">
        At Email Support, we offer a comprehensive suite of email management solutions tailored to your business needs. Our services are designed to streamline communication, enhance productivity, and ensure the security of your correspondence.
      </p>
      <div className="service-list-container">
        <ul className="service-list">
          <li><span role="img" aria-label="support">💬</span> 24/7 Customer Support</li>
          <li><span role="img" aria-label="spam">🚫</span> Advanced Spam Filtering</li>
          <li><span role="img" aria-label="encryption">🔒</span> Secure Email Encryption</li>
          <li><span role="img" aria-label="customize">⚙️</span> Customizable Email Solutions</li>
          <li><span role="img" aria-label="analytics">📊</span> Analytics & Reporting</li>
        </ul>
      </div>
    </section>
  );
}

export default ServiceOverview; 