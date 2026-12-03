export default function MatrixReveal({ isOpen, onClose, onReset }) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div
        className="drawer-modal"
        style={{ borderColor: 'var(--accent-matrix)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="section-label"
          style={{ color: 'var(--accent-matrix)', marginBottom: '8px' }}
        >
          SYSTÈME DÉVERROUILLÉ • 5/5 ANOMALIES IDENTIFIÉES
        </span>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '12px' }}>
          La façade « 100 % humaine » a cédé.
        </h3>

        <p style={{ color: 'var(--ink-secondary)', marginBottom: '16px' }}>
          Derrière le discours artisanal d&apos;<strong>Atelier Vera</strong>, les failles repérées
          révèlent une simulation prise en défaut : calendrier impossible, calcul erroné, main à six
          doigts, réflexe de modèle de langage et trace système dans la console.
        </p>

        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-line)',
            padding: '16px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            marginBottom: '20px',
          }}
        >
          <div>&gt; STATUS: HUMAN_PURITY_CHECK = FAILED</div>
          <div>&gt; DISCREPANCIES_FOUND: 5 / 5</div>
          <div>&gt; MESSAGE: L&apos;esprit critique humain reste le meilleur débogueur.</div>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button type="button" className="inspect-toggle active" onClick={onClose}>
            Continuer l&apos;exploration
          </button>
          <button type="button" className="inspect-toggle" onClick={onReset}>
            Réinitialiser l&apos;enquête
          </button>
        </div>
      </div>
    </div>
  );
}