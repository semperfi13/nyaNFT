import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedNFTs from './components/FeaturedNFTs';
import Categories from './components/Categories';
import TopCreators from './components/TopCreators';
import Marketplace from './components/Marketplace';
import About from './components/About';
import Footer from './components/Footer';
import initSmoothScroll from './utils/smoothScroll';

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <>
      <section id="home">
        <Hero />
      </section>
      <section id="explore">
        <Categories 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        <FeaturedNFTs selectedCategory={selectedCategory} />
      </section>
      <section id="creators">
        <TopCreators />
      </section>
      <section id="about">
        <About />
      </section>
    </>
  );
}

function App() {
  // Initialize smooth scroll polyfill for browsers that don't support it natively
  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/marketplace" element={<Marketplace />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
