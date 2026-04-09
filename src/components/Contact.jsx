import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  return (
    <section id="contact" style={{ background: 'var(--gray-light)' }}>
      <div className="container">
        <h2>Contato</h2>
        <div className="contact-grid">
          <div className="contact-card">
            <span>📧 {portfolioData.contact.email}</span>
          </div>
          <div className="contact-card">
            <span>📱 {portfolioData.contact.phone}</span>
          </div>
          <div className="contact-card">
            <span>🐙 {portfolioData.contact.github}</span>
          </div>
          <div className="contact-card">
            <span>📍 {portfolioData.contact.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;