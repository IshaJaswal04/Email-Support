import React from 'react';
import './Customer.css';

const CustomerService = () => {
  return (
    <section className="cs-section">
      <div className="cs-heading">
        <h2>The full customer service experience</h2>
        <p>
          Everything you need to support customers and empower teams—all in one place,
          available out of the box
        </p>
      </div>


      <div className="cs-content">
        <div className="cs-left">
          <h3>Connect seamlessly across chat and voice</h3>
          <p>
            Add chat, social, and voice to your email support and manage every customer conversation
            in one place. Respond faster across channels and shorten wait times. With all your
            channels together, your agents stay efficient and customers get seamless, always-on
            support.
          </p>
          <button className="cs-button">Learn more</button>
        </div>

        <div className="cs-right">
          <img src="/images/brett-jordan-LPZy4da9aRo-unsplash.jpg" alt="Chat UI" />
        </div>
      </div>
    </section>
  );
};

export default CustomerService;
