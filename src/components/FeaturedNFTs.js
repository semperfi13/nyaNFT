import React from 'react';
import './styles/FeaturedNFTs.css';
import { nftCollections } from '../data/mockData';

const FeaturedNFTs = ({ selectedCategory }) => {
  const filteredNFTs = selectedCategory === 'all' 
    ? nftCollections 
    : nftCollections.filter(nft => nft.category === selectedCategory);

  return (
    <section className="featured-nfts section">
      <div className="container">
        <h2 className="section-title">Collection en vedette</h2>
        <p className="section-subtitle">
          {filteredNFTs.length} œuvre{filteredNFTs.length > 1 ? 's' : ''} disponible{filteredNFTs.length > 1 ? 's' : ''}
        </p>
        <div className="nfts-grid">
          {filteredNFTs.map((nft) => (
            <div key={nft.id} className="nft-card">
              <div className="nft-image-wrapper">
                <img src={nft.image} alt={nft.title} className="nft-image" />
                <div className="nft-overlay">
                  <button className="btn-view">Voir détails</button>
                </div>
              </div>
              <div className="nft-info">
                <h3 className="nft-title">{nft.title}</h3>
                <p className="nft-description">{nft.description}</p>
                <div className="nft-footer">
                  <div className="nft-artist">
                    <span className="artist-label">Par</span>
                    <span className="artist-name">{nft.artist}</span>
                  </div>
                  <div className="nft-price">{nft.price}</div>
                </div>
                <button className="btn-buy">Acheter maintenant</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedNFTs;
