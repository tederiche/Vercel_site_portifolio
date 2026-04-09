import React from 'react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <h2>Sobre mim</h2>
        <p style={{ fontSize: '1.1rem', maxWidth: '800px' }}>
          {portfolioData.description}
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <strong>📍 Localização</strong>
            <p>{portfolioData.contact.location}</p>
          </div>
          <div>
            <strong>📧 Email</strong>
            <p>{portfolioData.contact.email}</p>
          </div>
          <div>
            <strong>🔗 GitHub</strong>
            <p>{portfolioData.contact.github}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;