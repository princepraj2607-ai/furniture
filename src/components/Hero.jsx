import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content container animate-fade-in-up">
        <h1 className="hero-title">Redefining Your <br/> Living Space.</h1>
        <p className="hero-subtitle">Discover premium furniture and bespoke interior design solutions crafted to elevate your home aesthetics.</p>
        <div className="hero-actions">
          <a href="#collections" className="btn btn-accent">Explore Collections</a>
          <a href="#about" className="btn btn-primary" style={{ backgroundColor: 'transparent', border: '1px solid var(--text-light)' }}>Our Story</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
