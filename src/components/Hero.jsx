export default function Hero({ foundIds, onSpotAnomaly }) {
  const isBug1Found = foundIds.includes('bug-1-date');

  return (
    <section>
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span>CERTIFIÉ 100 % MAIN HUMAINE</span>
            <span>•</span>
            <span>ZÉRO GÉNÉRATION IA</span>
          </div>

          <h1>
            Le design éditorial qui refuse la <em>ressemblance</em> algorithmique.
          </h1>

          <p style={{ marginTop: '24px', maxWidth: '580px', color: 'var(--ink-secondary)' }}>
            Installé sur les bords de la Loire à Saint-Nazaire, Atelier Vera conçoit des identités,
            typographies et interfaces dessinées à la main, sans prompts ni modèles génératifs.
          </p>
        </div>

        <aside className="hero-meta-box">
          <div className="hero-meta-row">
            <span>Statut</span>
            <span>Actif — Saint-Nazaire</span>
          </div>
          <div
            className={`hero-meta-row suspect-target ${isBug1Found ? 'found' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => onSpotAnomaly('bug-1-date')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSpotAnomaly('bug-1-date');
              }
            }}
          >
            <span>Fondation</span>
            <strong>Fondé en 2018</strong>
          </div>
          <div className="hero-meta-row">
            <span>Horaires</span>
            <span>Lun–Ven • 09:00–18:00</span>
          </div>
          <div className="hero-meta-row">
            <span>Outils</span>
            <span>Crayon, Figma, Code</span>
          </div>
        </aside>
      </div>
    </section>
  );
}