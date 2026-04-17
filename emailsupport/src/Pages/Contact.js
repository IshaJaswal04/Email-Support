import React from "react";
import "./Contact.css";

const ContactUs = () => {
  return (
    <section className="contact-page">
      {/* ✅ Banner Section */}
      <div className="contact-banner">
        <h1>Contact Us</h1>
        <p>We are here to help you recover your lost emails quickly and securely.</p>
      </div>

      {/* ✅ Contact Details Section (Now Below Banner) */}
      <div className="contact-details">
        <h2>Get in Touch</h2>
        <div className="details-grid">
          <div>
            <strong>Email:</strong> support@emailrecovery.com
          </div>
          <div>
            <strong>Phone:</strong> +1 (234) 567-890
          </div>
          <div>
            <strong>Address:</strong> 123 Data Recovery St, Tech City
          </div>
          <div>
            <strong>Support Hours:</strong> 24/7 Assistance Available
          </div>
        </div>
      </div>

      {/* ✅ Form + Map Section */}
      <div className="contact-container">
        <div className="contact-wrapper">
          {/* Contact Form */}
          <form className="contact-form">
            <h2>Send Us a Message</h2>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="Enter your name" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" placeholder="Describe your issue" rows="5" required></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>

          {/* Google Map */}
          <div className="map-container">
            <iframe
              title="Our Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.83543450837!2d144.9537353159044!3d-37.81627974202171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577f52ebf36d8a!2sTech%20City!5e0!3m2!1sen!2sin!4v1603099959816!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
