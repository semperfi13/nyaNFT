import React, { useState } from "react";
import "./styles/Marketplace.css";
import { nftCollections } from "../data/mockData";

const Marketplace = () => {
  const [selectedCountry, setSelectedCountry] = useState("Tous les pays");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter NFTs based on selected country and search term
  const filteredNFTs = nftCollections.filter((nft) => {
    const matchesCountry =
      selectedCountry === "Tous les pays" || nft.country === selectedCountry;
    const matchesSearch =
      nft.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nft.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nft.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCountry && matchesSearch;
  });

  // Get unique countries from NFT collections
  const availableCountries = [
    "Tous les pays",
    ...new Set(nftCollections.map((nft) => nft.country)),
  ];

  return (
    <div className="marketplace">
      <div className="container">
        {/* Header Section */}
        <div className="marketplace-header">
          <h1 className="marketplace-title">
            <span className="title-icon">🛒</span>
            Marketplace
          </h1>
          <p className="marketplace-subtitle">
            Découvrez et collectionnez des NFTs authentiques de toute l'Afrique
          </p>
        </div>

        {/* Filters Section */}
        <div className="marketplace-filters">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Rechercher par titre, artiste ou description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="country-filter">
            <select
              id="country-select"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="country-select"
            >
              {availableCountries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p className="results-count">
            {filteredNFTs.length} NFT{filteredNFTs.length !== 1 ? "s" : ""}{" "}
            trouvé{filteredNFTs.length !== 1 ? "s" : ""}
            {selectedCountry !== "Tous les pays" && ` en ${selectedCountry}`}
          </p>
        </div>

        {/* NFT Grid */}
        <div className="nft-grid">
          {filteredNFTs.length > 0 ? (
            filteredNFTs.map((nft) => (
              <div key={nft.id} className="nft-card">
                <div className="nft-image-container">
                  <img src={nft.image} alt={nft.title} className="nft-image" />
                  <div className="nft-overlay">
                    <button className="btn-view">Voir détails</button>
                  </div>
                </div>
                <div className="nft-info">
                  <div className="nft-header">
                    <h3 className="nft-title">{nft.title}</h3>
                    <span className="nft-country-badge">{nft.country}</span>
                  </div>
                  <p className="nft-artist">Par {nft.artist}</p>
                  <p className="nft-description">{nft.description}</p>
                  <div className="nft-footer">
                    <button className="btn-buy">
                      <span className="btn-icon">🛒</span>
                      Acheter • {nft.price}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <span className="no-results-icon">😔</span>
              <h3>Aucun NFT trouvé</h3>
              <p>Essayez de modifier vos filtres ou votre recherche</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
