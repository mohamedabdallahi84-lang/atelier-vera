const PROJECTS = [
  {
    id: 'p1',
    tag: 'ARCHIVE • NOVEMBRE 2016',
    title: 'Almanach des Marées de l’Estuaire',
    desc: 'Première commande documentée du studio : mise en page manuelle et cartes bathymétriques imprimées en risographie en novembre 2016.',
    hasDateConflict: true,
  },
  {
    id: 'p2',
    tag: 'IDENTITÉ • 2023',
    title: 'Boulangerie Le Four du Port',
    desc: 'Logotype calligraphié à la plume biseautée et emballages en papier kraft recyclé.',
    hasDateConflict: false,
  },
  {
    id: 'p3',
    tag: 'INTERFACE • 2024',
    title: 'Cinémathèque Atlantique',
    desc: 'Catalogue web sobre pensé pour la lecture longue et l’archivage de programmes indépendants.',
    hasDateConflict: false,
  },
];

export default function Projects({ foundIds, onSpotAnomaly }) {
  const isBug1Found = foundIds.includes('bug-1-date');
  const isBug3Found = foundIds.includes('bug-3-maths');

  return (
    <section id="realisations">
      <div className="container">
        <span className="section-label">02 / Chiffres &amp; Réalisations</span>
        <h2>Une production artisanale mesurée</h2>

        {/* Anomalie #3 : 4 + 5 + 3 = 12, mais le total affiché est 14 */}
        <div
          className={`stats-strip suspect-target ${isBug3Found ? 'found' : ''}`}
          role="button"
          tabIndex={0}
          aria-label="Inspecter la statistique des projets livrés"
          onClick={() => onSpotAnomaly('bug-3-maths')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSpotAnomaly('bug-3-maths');
            }
          }}
        >
          <div className="stat-card">
            <div className="stat-number">4</div>
            <div className="stat-label">Identités visuelles</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5</div>
            <div className="stat-label">Sites &amp; éditions web</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">3</div>
            <div className="stat-label">Éditions imprimées</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">14</div>
            <div className="stat-label">Total projets livrés</div>
          </div>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) =>
            project.hasDateConflict ? (
              <article
                key={project.id}
                className={`project-card suspect-target ${isBug1Found ? 'found' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`Inspecter le projet ${project.title}`}
                onClick={() => onSpotAnomaly('bug-1-date')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSpotAnomaly('bug-1-date');
                  }
                }}
              >
                <div>
                  <div className="project-tag">{project.tag}</div>
                  <h3>{project.title}</h3>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                    {project.desc}
                  </p>
                </div>
              </article>
            ) : (
              <article key={project.id} className="project-card">
                <div>
                  <div className="project-tag">{project.tag}</div>
                  <h3>{project.title}</h3>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                    {project.desc}
                  </p>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}