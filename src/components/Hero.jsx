import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="badge">{portfolioData.badge}</span>
          <h1>Olá, sou <br/>{portfolioData.name}</h1>
          <p>{portfolioData.description}</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={scrollToContact} className="btn btn-primary">Entre em contato</button>
            <button className="btn btn-outline">Ver projetos</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;