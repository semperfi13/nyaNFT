import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🦁</span>
            <span className="logo-text">NyaNFT</span>
          </div>

          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <a href="#home" className="nav-link">Accueil</a>
            <a href="#explore" className="nav-link">Explorer</a>
            <a href="#creators" className="nav-link">Créateurs</a>
            <a href="#about" className="nav-link">À propos</a>
          </nav>

          <div className="header-actions">
            <button className="btn btn-secondary">
              <span className="wallet-icon">👛</span>
              Connecter
            </button>
            <button 
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
