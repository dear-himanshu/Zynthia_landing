// src/components/Header.js
import React, { useState } from 'react';
import '../styles/Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <a href="#" className="logo">
            <i className="fas fa-robot"></i>
            ZYNTHIA
          </a>
          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <ul>
              <li><a onClick={() => scrollToSection('features')}>Features</a></li>
              <li><a onClick={() => scrollToSection('how-it-works')}>How It Works</a></li>
              <li><a onClick={() => scrollToSection('testimonials')}>Testimonials</a></li>
              <li><a onClick={() => scrollToSection('pricing')}>Pricing</a></li>
              <li><a href="#" className="secondary-button">Log In</a></li>
            </ul>
          </div>
          <div className="menu-toggle" onClick={toggleMenu}>
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;