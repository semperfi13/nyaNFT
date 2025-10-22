import React from 'react';
import './styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="hero-pattern"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              La lumière de la culture
              <span className="highlight"> africaine</span>
              <br />
              sur la blockchain
            </h1>
            <p className="hero-description">
              Découvrez, collectionnez et vendez des NFTs extraordinaires
              célébrant l'art, la culture et le patrimoine africain.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">
                Explorer la collection
              </button>
              <button className="btn btn-outline">
                Créer un NFT
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">10K+</div>
                <div className="stat-label">Œuvres</div>
              </div>
              <div className="stat">
                <div className="stat-value">5K+</div>
                <div className="stat-label">Artistes</div>
              </div>
              <div className="stat">
                <div className="stat-value">15K+</div>
                <div className="stat-label">Collectionneurs</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card card-1">
              <img src="https://images.unsplash.com/photo-1583225214464-9296029427aa?w=400&q=80" alt="NFT" />
              <div className="card-info">
                <span className="card-title">Reine d'Afrique</span>
                <span className="card-price">250 HBAR</span>
              </div>
            </div>
            <div className="floating-card card-2">
              <img src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=400&q=80" alt="NFT" />
              <div className="card-info">
                <span className="card-title">Masque Ancestral</span>
                <span className="card-price">180 HBAR</span>
              </div>
            </div>
            <div className="floating-card card-3">
              <img src="https://images.unsplash.com/photo-1484876065684-b683cf17d276?w=400&q=80" alt="NFT" />
              <div className="card-info">
                <span className="card-title">Danse du Feu</span>
                <span className="card-price">320 HBAR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
