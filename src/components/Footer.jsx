export default function Footer() {
  return (
    <footer
      style={{
        padding: '36px 0 24px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        color: 'var(--ink-secondary)',
      }}
    >
      <div
        className="container"
        style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}
      >
        <span>ATELIER VERA • SAINT-NAZAIRE</span>
        <span>Défi « Bug dans la matrice » — Créativité humaine</span>
      </div>
      <div className="container" style={{ marginTop: '8px', fontSize: '0.74rem' }}>
        <span>
          Projet fictif réalisé à des fins de démonstration — studio, projets et profils imaginaires.
        </span>
      </div>
    </footer>
  );
}