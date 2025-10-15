import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedNFTs from './components/FeaturedNFTs';
import Categories from './components/Categories';
import TopCreators from './components/TopCreators';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <div className="App">
      <Header />
      <Hero />
      <Categories 
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <FeaturedNFTs selectedCategory={selectedCategory} />
      <TopCreators />
      <About />
      <Footer />
    </div>
  );
}

export default App;
