import React from 'react';
import './styles/Footer.css';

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
              <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="https://discord.com" className="social-link" target="_blank" rel="noopener noreferrer">Discord</a>
              <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Marketplace</h3>
            <ul className="footer-links">
              <li><a href="#explore">Explorer</a></li>
              <li><a href="#creators">Créateurs</a></li>
              <li><a href="#about">À propos</a></li>
              <li><a href="#how-it-works">Comment ça marche</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Ressources</h3>
            <ul className="footer-links">
              <li><a href="#documentation">Documentation</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#support">Support</a></li>
              <li><a href="#faq">FAQ</a></li>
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
