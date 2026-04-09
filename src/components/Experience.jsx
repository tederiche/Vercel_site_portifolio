import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" style={{ background: 'var(--gray-light)' }}>
      <div className="container">
        <h2>Experiência Profissional</h2>
        <div className="timeline">
          {portfolioData.experience.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-date">{exp.period}</div>
              <h3>{exp.title} | {exp.company}</h3>
              <p style={{ color: 'var(--gray)', marginBottom: '1rem' }}>{exp.location}</p>
              <ul style={{ paddingLeft: '1.5rem' }}>
                {exp.achievements.map((item, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;