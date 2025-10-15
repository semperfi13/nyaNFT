import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🦁</span>
              <span className="logo-text">NyaNFT</span>
            </div>
            <p className="footer-description">
              La lumière de la culture africaine sur la blockchain
            </p>
            <div className="social-links">
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Discord</a>
              <a href="#" className="social-link">Instagram</a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Marketplace</h3>
            <ul className="footer-links">
              <li><a href="#explore">Explorer</a></li>
              <li><a href="#creators">Créateurs</a></li>
              <li><a href="#about">À propos</a></li>
              <li><a href="#">Comment ça marche</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Ressources</h3>
            <ul className="footer-links">
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Newsletter</h3>
            <p className="newsletter-text">
              Restez informé des dernières nouveautés
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="newsletter-input"
              />
              <button className="newsletter-btn">S'abonner</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 NyaNFT. Tous droits réservés.</p>
          <div className="footer-bottom-links">
            <a href="#">Conditions d'utilisation</a>
            <a href="#">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
