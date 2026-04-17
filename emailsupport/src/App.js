import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Home from './Pages/Home';

import Service from './Pages/Services'
import Contact from './Pages/Contact'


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
