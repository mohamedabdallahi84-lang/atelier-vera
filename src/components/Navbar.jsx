import { useState } from 'react';

export default function Navbar({
  inspectMode,
  onToggleInspect,
  foundCount,
  onOpenDrawer,
  onTripleClickLogo,
  foundIds,
}) {
  const [clicks, setClicks] = useState(0);

  const handleLogoClick = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= 3) {
      setClicks(0);
      onTripleClickLogo();
    }
  };

  const isBug5Found = foundIds.includes('bug-5-console');

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div
          className={`brand-logo suspect-target ${isBug5Found ? 'found' : ''}`}
          onClick={handleLogoClick}
          title="Atelier Vera — Cliquez 3 fois pour vérifier l'intégrité système"
        >
          <span className="brand-dot" />
          <span>ATELIER VERA</span>
        </div>

        <nav className="nav-links">
          <a href="#manifeste">Manifeste</a>
          <a href="#projets">Réalisations</a>
          <a href="#equipe">Équipe</a>
          <a href="#journal">Journal</a>
        </nav>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            type="button"
            className={`inspect-toggle ${inspectMode ? 'active' : ''}`}
            onClick={onToggleInspect}
          >
            {inspectMode ? 'Loupe : ON' : 'Mode Loupe'}
          </button>

          <button
            type="button"
            className="btn-matrix"
            style={{ color: 'var(--ink-primary)', borderColor: 'var(--ink-primary)' }}
            onClick={onOpenDrawer}
          >
            Enquête ({foundCount}/5)
          </button>
        </div>
      </div>
    </header>
  );
}