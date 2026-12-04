export default function Team({ foundIds, onSpotAnomaly }) {
  const isBug2Found = foundIds.includes('bug-2-portrait');

  return (
    <section id="equipe">
      <div className="container">
        <span className="section-label">03 / L&apos;Équipe</span>
        <h2>Trois mains, zéro machine</h2>

        <div className="team-grid">
          <div className="member-card">
            <div className="member-avatar">
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem' }}>M.D.</span>
            </div>
            <h3>Marc Delacroix</h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              Direction artistique &amp; architecture de l&apos;information.
            </p>
          </div>

          {/* Anomalie #2 : Main à 6 doigts + fuite de prompt */}
         <div
  className={`member-card suspect-target ${isBug2Found ? 'found' : ''}`}
  role="button"
  tabIndex={0}
  onClick={() => onSpotAnomaly('bug-2-portrait')}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSpotAnomaly('bug-2-portrait');
    }
  }}
>
            <div className="member-avatar">
              {/* Main stylisée avec 6 doigts */}
              <svg
                width="120"
                height="130"
                viewBox="0 0 120 130"
                fill="none"
                aria-label="Illustration de main"
              >
                <rect x="34" y="66" width="52" height="46" rx="10" stroke="#141413" strokeWidth="2" />
                <line x1="38" y1="66" x2="34" y2="24" stroke="#141413" strokeWidth="2" />
                <line x1="47" y1="66" x2="45" y2="18" stroke="#141413" strokeWidth="2" />
                <line x1="56" y1="66" x2="56" y2="15" stroke="#141413" strokeWidth="2" />
                <line x1="65" y1="66" x2="67" y2="18" stroke="#141413" strokeWidth="2" />
                <line x1="74" y1="66" x2="78" y2="23" stroke="#141413" strokeWidth="2" />
                <line x1="83" y1="66" x2="89" y2="31" stroke="#141413" strokeWidth="2" />
              </svg>
            </div>
            <h3>Camille Laurent</h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              Typographie &amp; identités visuelles.
            </p>
            <div className="prompt-leak">
              [prompt_cache: editorial_portrait --v6.1 --check_fingers=6]
            </div>
          </div>

          <div className="member-card">
            <div className="member-avatar">
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem' }}>S.K.</span>
            </div>
            <h3>Sonia Khelifi</h3>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              Développement front-end &amp; accessibilité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}