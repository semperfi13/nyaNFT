import React from 'react';
import './styles/TopCreators.css';
import { topCreators } from '../data/mockData';

const TopCreators = () => {
  return (
    <section className="top-creators section" id="creators">
      <div className="container">
        <h2 className="section-title">Créateurs en vedette</h2>
        <p className="section-subtitle">
          Découvrez les artistes les plus talentueux de notre communauté
        </p>
        <div className="creators-grid">
          {topCreators.map((creator, index) => (
            <div key={creator.id} className="creator-card">
              <div className="creator-rank">#{index + 1}</div>
              <div className="creator-avatar-wrapper">
                <img src={creator.avatar} alt={creator.name} className="creator-avatar" />
                {creator.verified && (
                  <div className="verified-badge">✓</div>
                )}
              </div>
              <h3 className="creator-name">{creator.name}</h3>
              <div className="creator-stats">
                <div className="creator-stat">
                  <span className="stat-label">Ventes totales</span>
                  <span className="stat-value">{creator.sales}</span>
                </div>
                <div className="creator-stat">
                  <span className="stat-label">Œuvres</span>
                  <span className="stat-value">{creator.items}</span>
                </div>
              </div>
              <button className="btn-follow">Suivre</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCreators;
