import React from 'react';
import { Link } from "react-router-dom";
import './HeroSection.css'

function Home() {
  return (
    <div className="Home">
      <div className="content">
          <span className="brand">EMAIL SUPPORT</span>
          <h1 className="title">The expert solution for email data recovery</h1>
          <p className="subtitle">With our service, you get fast, secure, and intelligent help to recover your lost or inaccessible email data—instantly and reliably.</p>
          <div className="actions">
            <Link to = "/contact">
            <button className="btn primary">Try it free</button>
            </Link>

            <Link to ="/contact">
            <button className="btn secondary">Book a demo &rarr;</button>
            </Link>
          </div>
        </div>
    </div>
  );
}

export default Home; 