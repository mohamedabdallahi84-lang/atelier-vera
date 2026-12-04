import { useEffect, useRef, useState } from 'react';

import { ANOMALIES } from '../data/anomalies';

export default function InvestigationDrawer({ isOpen, onClose, foundIds, onManualClaim }) {
  const [hintLevels, setHintLevels] = useState({});
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    modalRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const revealNextHint = (id, max) => {
    setHintLevels((prev) => ({ ...prev, [id]: Math.min((prev[id] || 0) + 1, max) }));
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div
        ref={modalRef}
        className="drawer-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Carnet d'enquête"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <h3>
            Carnet d&apos;enquête — {foundIds.length} / {ANOMALIES.length} anomalies repérées
          </h3>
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
          const level = hintLevels[anom.id] || 0;
          const canShowMore = level < anom.hints.length;

          return (
            <div key={anom.id} className={`clue-item ${isFound ? 'solved' : ''}`}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <strong>{anom.title}</strong>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  {isFound ? 'TROUVÉE ✓' : 'À DÉCOUVRIR'}
                </span>
              </div>

              {!isFound && (
                <div style={{ marginTop: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="inspect-toggle"
                    disabled={!canShowMore}
                    onClick={() => revealNextHint(anom.id, anom.hints.length)}
                  >
                    {level === 0 ? 'Voir un indice' : canShowMore ? 'Indice suivant' : 'Plus d’indice'}
                  </button>

                  {level >= 2 && (
                    <button
                      type="button"
                      className="inspect-toggle"
                      onClick={() => onManualClaim(anom.id)}
                    >
                      Révéler la solution
                    </button>
                  )}
                </div>
              )}

              {!isFound &&
                anom.hints.slice(0, level).map((hint, i) => (
                  <p
                    key={i}
                    style={{ marginTop: '10px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}
                  >
                    <strong>Indice {i + 1} :</strong> {hint}
                  </p>
                ))}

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