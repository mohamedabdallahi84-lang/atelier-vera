import { useState } from 'react';

export const ANOMALIES = [
  {
    id: 'bug-1-date',
    title: '1. Contradiction chronologique',
    hint: 'Comparez l’année de fondation affichée dans l’encadré en haut à droite avec la date de la première archive.',
    explanation: 'Le studio indique « Fondé en 2018 », mais cite un projet livré en novembre 2016.',
  },
  {
    id: 'bug-2-portrait',
    title: '2. Artefact de génération sur l’équipe',
    hint: 'Observez attentivement la main sur le portrait de Camille Laurent et passez la souris dessus.',
    explanation: 'La main comporte 6 doigts et laisse fuiter une trace de prompt (--check_fingers=6).',
  },
  {
    id: 'bug-3-maths',
    title: '3. Logique mathématique & horaire impossible',
    hint: 'Additionnez les projets par catégorie (4 + 5 + 3) ou regardez l’horodatage dans le journal.',
    explanation: '4 + 5 + 3 = 12 (et non 14), et le journal mentionne un « 31 Fév à 26:10 ».',
  },
  {
    id: 'bug-4-manifeste',
    title: '4. Glissement lexical d’IA dans le manifeste',
    hint: 'Lisez attentivement la fin du second paragraphe du manifeste.',
    explanation: 'Un texte anti-IA glisse vers le vocabulaire typique d’un assistant IA (« utiles, inoffensifs », « réponses générées automatiquement »).',
  },
  {
    id: 'bug-5-console',
    title: '5. Dysfonctionnement système (Logo / Console)',
    hint: 'Ouvrez la console développeur (F12) ou cliquez 3 fois de suite sur le logo ATELIER VERA.',
    explanation: 'Un triple clic sur le logo ou l’inspection de la console révèle l’avertissement système de la Matrice.',
  },
];

export default function InvestigationDrawer({ isOpen, onClose, foundIds, onManualClaim }) {
  const [revealedHints, setRevealedHints] = useState([]);

  if (!isOpen) return null;

  const toggleHint = (id) => {
    setRevealedHints((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3>Carnet d&apos;enquête — {foundIds.length} / 5 anomalies repérées</h3>
          <button type="button" className="inspect-toggle" onClick={onClose}>
            Fermer
          </button>
        </div>

        <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
          Activez le <strong>Mode Loupe</strong> dans la barre du haut puis cliquez sur l&apos;élément
          anormal directement sur la page pour le valider, ou demandez un indice ci-dessous.
        </p>

        {ANOMALIES.map((anom) => {
          const isFound = foundIds.includes(anom.id);
          const showHint = revealedHints.includes(anom.id);

          return (
            <div key={anom.id} className={`clue-item ${isFound ? 'solved' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <strong>{anom.title}</strong>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  {isFound ? 'TROUVÉE ✓' : 'À DÉCOUVRIR'}
                </span>
              </div>

              <div style={{ marginTop: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="inspect-toggle"
                  onClick={() => toggleHint(anom.id)}
                >
                  {showHint ? 'Masquer l’indice' : 'Voir un indice'}
                </button>

                {!isFound && (
                  <button
                    type="button"
                    className="inspect-toggle"
                    onClick={() => onManualClaim(anom.id)}
                  >
                    Marquer comme trouvée
                  </button>
                )}
              </div>

              {showHint && (
                <p style={{ marginTop: '10px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  <strong>Indice :</strong> {anom.hint}
                </p>
              )}

              {isFound && (
                <p style={{ marginTop: '8px', fontSize: '0.86rem', color: 'var(--accent-matrix)' }}>
                  {anom.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}