import { useEffect, useRef, useState } from 'react';

import { ANOMALIES } from '../data/anomalies';

export default function InvestigationDrawer({ isOpen, onClose, foundIds, onManualClaim }) {
  const [revealedHints, setRevealedHints] = useState([]);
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

  const toggleHint = (id) => {
    setRevealedHints((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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