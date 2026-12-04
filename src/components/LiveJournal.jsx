const LOGS = [
  { date: '14 Oct 2026 • 10:15', entry: 'Relecture des épreuves typographiques en atelier.' },
  { date: '31 Fév 2026 • 26:10', entry: 'Synchronisation automatique du dépôt distant (hors horaires).' },
  { date: '02 Nov 2026 • 15:40', entry: 'Validation des nuanciers Pantone avec l’imprimeur.' },
];

export default function LiveJournal({ foundIds, onSpotAnomaly }) {
  const isBug3Found = foundIds.includes('bug-3-maths');

  return (
    <section id="journal">
      <div className="container">
        <span className="section-label">04 / Journal d&apos;atelier</span>
        <h2>Traces récentes</h2>

        <table className="journal-table">
          <thead>
            <tr>
              <th>Horodatage</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {LOGS.map((item, idx) => {
              const isImpossibleStamp = item.date.includes('31 Fév');
              return (
                <tr
                  key={idx}
                  className={isImpossibleStamp ? `suspect-target ${isBug3Found ? 'found' : ''}` : ''}
                 role="button"
tabIndex={0}
onClick={() => onSpotAnomaly('ID_ANOMALIE')}
onKeyDown={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onSpotAnomaly('ID_ANOMALIE');
  }
}}
                >
                  <td>{item.date}</td>
                  <td>{item.entry}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}