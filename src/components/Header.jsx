import React from 'react';

const Header = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header>
      <nav>
        <div className="logo">FT</div>
        <ul className="nav-links">
          <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}>Início</a></li>
          <li><a href="#experience" onClick={(e) => { e.preventDefault(); scrollTo('experience'); }}>Experiência</a></li>
          <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}>Projetos</a></li>
          <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }}>Habilidades</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>Contato</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;