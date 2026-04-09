import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const skillCategories = {
    'Linguagens': portfolioData.skills.languages,
    'Bancos de Dados': portfolioData.skills.databases,
    'Ferramentas': portfolioData.skills.tools,
    'Metodologias': portfolioData.skills.methodologies
  };

  return (
    <section id="skills" style={{ background: 'var(--gray-light)' }}>
      <div className="container">
        <h2>Habilidades Técnicas</h2>
        <div className="skills-grid">
          {Object.entries(skillCategories).map(([category, items]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <div className="skill-items">
                {items.map((skill, i) => (
                  <span key={i} className="skill-item">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;