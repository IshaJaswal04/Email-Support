import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <ul>
        <li><Link to="/privacy-policy">Privacy Policy</Link></li>
        <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
      </ul>
    </footer>
  );
}

export default Footer; 