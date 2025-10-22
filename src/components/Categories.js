import React from 'react';
import './styles/Categories.css';
import { categories } from '../data/mockData';

const Categories = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <section className="categories section" id="explore">
      <div className="container">
        <h2 className="section-title">Explorer par catégorie</h2>
        <p className="section-subtitle">
          Découvrez des œuvres uniques dans différentes catégories
        </p>
        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className="category-icon">{category.icon}</div>
              <div className="category-name">{category.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
