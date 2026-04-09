import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const categories = [
    'all',
    'Automação',
    'Web Scraping',
    'ETL',
    'Banco de Dados'
  ];

  const filteredProjects =
    filter === 'all'
      ? portfolioData.projects
      : portfolioData.projects.filter(p => p.category === filter);

  return (
    <section id="projects">
      <div className="container">
        <h2>Projetos com Problemas Reais Resolvidos</h2>

        {/* FILTRO MELHORADO */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn ${filter === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.5rem 1rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PROJETOS */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card">

              <h3>{project.name}</h3>

              {/* PROBLEMA */}
              <p><strong>Problema:</strong> {project.problem}</p>

              {/* SOLUÇÃO */}
              <p><strong>Solução:</strong> {project.solution}</p>

              {/* RESULTADO */}
              <p><strong>Resultado:</strong> {project.result}</p>

              {/* TECH */}
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <p>Precisa resolver um problema parecido?</p>
          <a href="https://wa.me/+5511983793564" className="btn btn-primary">
            Falar comigo
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;