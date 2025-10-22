import React from 'react';
import './styles/About.css';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">À propos de NyaNFT</h2>
            <p className="about-description">
              NyaNFT est une plateforme dédiée à la célébration et à la préservation 
              de la culture africaine à travers l'art numérique et la technologie blockchain.
            </p>
            <p className="about-description">
              Notre mission est de donner aux artistes africains les outils pour 
              partager leur créativité avec le monde entier, tout en préservant 
              l'authenticité et la richesse de notre patrimoine culturel.
            </p>
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">🎨</div>
                <h3 className="feature-title">Art Authentique</h3>
                <p className="feature-description">
                  Des œuvres originales créées par des artistes africains talentueux
                </p>
              </div>
              <div className="feature">
                <div className="feature-icon">🔒</div>
                <h3 className="feature-title">Sécurisé</h3>
                <p className="feature-description">
                  Propulsé par la blockchain Hedera pour une sécurité maximale
                </p>
              </div>
              <div className="feature">
                <div className="feature-icon">🌍</div>
                <h3 className="feature-title">Communauté</h3>
                <p className="feature-description">
                  Rejoignez une communauté mondiale de collectionneurs passionnés
                </p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&q=80" 
                alt="African culture" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
