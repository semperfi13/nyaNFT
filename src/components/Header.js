import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './styles/Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🦁</span>
            <span className="logo-text">NyaNFT</span>
          </Link>

          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            {location.pathname === '/' ? (
              <>
                <a href="#home" onClick={() => scrollToSection('home')} className="nav-link">Accueil</a>
                <Link to="/marketplace" className="nav-link">Marketplace</Link>
                <a href="#explore" onClick={() => scrollToSection('explore')} className="nav-link">Explorer</a>
                <a href="#creators" onClick={() => scrollToSection('creators')} className="nav-link">Créateurs</a>
                <a href="#about" onClick={() => scrollToSection('about')} className="nav-link">À propos</a>
              </>
            ) : (
              <>
                <Link to="/" className="nav-link">Accueil</Link>
                <Link to="/marketplace" className="nav-link active">Marketplace</Link>
                <Link to="/#explore" className="nav-link">Explorer</Link>
                <Link to="/#creators" className="nav-link">Créateurs</Link>
                <Link to="/#about" className="nav-link">À propos</Link>
              </>
            )}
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
