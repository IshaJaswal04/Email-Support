import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar.js';
import Footer from './Components/Footer/Footer.js';
import Home from './Pages/Home.js';

import Service from './Pages/Services.js';
import Contact from './Pages/Contact.js';


import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path= "/services" element={<Service />} />
            <Route path="/contact" element={<Contact />} />
 
            
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
