import { useState } from 'react';

export default function Navbar({ loupeActive, onToggleLoupe, onBrandTripleClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleLogoClick = (e) => {
    e.preventDefault();
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 3) {
      setClickCount(0);
      onBrandTripleClick?.();
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-logo" onClick={handleLogoClick}>
          ATELIER VERA
        </a>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navigation principale">
          <a href="#manifeste" onClick={() => setMenuOpen(false)}>Manifeste</a>
          <a href="#realisations" onClick={() => setMenuOpen(false)}>Réalisations</a>
          <a href="#equipe" onClick={() => setMenuOpen(false)}>Équipe</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`loupe-btn ${loupeActive ? 'active' : ''}`}
            aria-pressed={loupeActive}
            onClick={onToggleLoupe}
          >
            Mode Loupe
          </button>

          <button
            type="button"
            className="menu-toggle-btn"
            aria-expanded={menuOpen}
            aria-label="Ouvrir le menu de navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}