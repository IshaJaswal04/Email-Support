import React from 'react';
import './Work.css';

function Work() {
  return (
    <section className="work-section">
      <h2 className="work-title">How Our Service Works</h2>
      <div className="work-steps">
        <div className="work-step">
          <div className="work-step-number">1</div>
          <div className="work-step-content">
            <h3>Contact Us</h3>
            <p>Reach out via our website or email to let us know your support needs.</p>
          </div>
        </div>
        <div className="work-step">
          <div className="work-step-number">2</div>
          <div className="work-step-content">
            <h3>Consultation</h3>
            <p>We discuss your requirements and tailor our services to fit your business.</p>
          </div>
        </div>
        <div className="work-step">
          <div className="work-step-number">3</div>
          <div className="work-step-content">
            <h3>Onboarding</h3>
            <p>Our team sets up your account and integrates with your existing systems.</p>
          </div>
        </div>
        <div className="work-step">
          <div className="work-step-number">4</div>
          <div className="work-step-content">
            <h3>Support Delivery</h3>
            <p>We start handling your email support, ensuring timely and professional responses.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Work;
