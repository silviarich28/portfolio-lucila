import React, { useState } from 'react'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      closeMenu()
    }
  }

  return (
    <header className="site-header">
      <nav className="nav container">
        <div className="brand">Lucila Manso</div>
        <button 
          className="nav-toggle" 
          aria-label="Alternar menu"
          onClick={toggleMenu}
        >
          ☰
        </button>
        <ul className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <li><a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>Início</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>Sobre</a></li>
          <li><a href="#experience" onClick={(e) => { e.preventDefault(); scrollTo('experience') }}>Experiência</a></li>
          <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects') }}>Projetos</a></li>
          <li><a href="#results" onClick={(e) => { e.preventDefault(); scrollTo('results') }}>Resultados</a></li>
          <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills') }}>Habilidades</a></li>
          <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollTo('testimonials') }}>Depoimentos</a></li>
          <li><a href="#contact" className="btn btn-sm" onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>Contato</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header

