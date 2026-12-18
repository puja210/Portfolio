import { useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Puja Adhikary, home">
        <span className="wordmark-mark">P<span>.</span></span>
        <span className="wordmark-name">Puja Adhikary</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span>{menuOpen ? 'Close' : 'Menu'}</span>
        <span className={menuOpen ? 'menu-lines is-open' : 'menu-lines'} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      <nav
        className={menuOpen ? 'primary-navigation is-open' : 'primary-navigation'}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>
          Let&apos;s connect <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  )
}

export default Header
