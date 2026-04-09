import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education">
      <div className="container">
        <h2>Formação Acadêmica</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {portfolioData.education.map((edu, index) => (
            <div key={index} style={{ padding: '1rem', background: 'var(--gray-light)', borderRadius: '0.5rem' }}>
              <h3>{edu.degree}</h3>
              <p>{edu.institution}</p>
              <p style={{ color: 'var(--gray)', fontSize: '0.875rem' }}>{edu.year}</p>
            </div>
          ))}
        </div>
        
        <h2 style={{ marginTop: '2rem' }}>Cursos Complementares</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {portfolioData.courses.map((course, index) => (
            <p key={index}>• {course}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;