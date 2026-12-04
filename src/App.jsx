import { useEffect, useState } from 'react';
import { ANOMALIES } from './data/anomalies';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Projects from './components/Projects';
import Team from './components/Team';
import LiveJournal from './components/LiveJournal';
import Footer from './components/Footer';
import InvestigationDrawer from './components/InvestigationDrawer';
import MatrixReveal from './components/MatrixReveal';

const STORAGE_KEY = 'atelier_vera_found_anomalies_v1';

function readInitialFoundIds() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ANOMALIES.map((a) => a.id));
    return [...new Set(parsed.filter((id) => validIds.has(id)))];
  } catch {
    return [];
  }
}

export default function App() {
  const [foundIds, setFoundIds] = useState(readInitialFoundIds);
  const [inspectMode, setInspectMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [revealOpen, setRevealOpen] = useState(false);

  // Anomalie #5 : message système visible dans la console développeur
  useEffect(() => {
    console.info(
      '%c[MATRIX_KERNEL // ATELIER_VERA]',
      'color: #00a86b; font-weight: bold; font-size: 13px;'
    );
    console.info(
      'Alerte : l’agence « 100 % humaine » présente des anomalies de cohérence. Anomalie #5 détectée si vous lisez ceci.'
    );
  }, []);

  // Sauvegarde de la progression
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(foundIds));
    } catch {
      // Stockage indisponible : on ignore
    }
  }, [foundIds]);

  // Mode Loupe : classe sur le body
  useEffect(() => {
    document.body.classList.toggle('inspect-mode', inspectMode);
    return () => {
      document.body.classList.remove('inspect-mode');
    };
  }, [inspectMode]);

  function handleSpotAnomaly(id) {
    if (!ANOMALIES.some((a) => a.id === id)) return;
    if (foundIds.includes(id)) return;

    const next = [...foundIds, id];
    setFoundIds(next);
    if (next.length === ANOMALIES.length) {
      setRevealOpen(true);
    }
  }

  function handleReset() {
    setFoundIds([]);
    setRevealOpen(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Stockage indisponible : on ignore
    }
  }

  const allFound = foundIds.length === ANOMALIES.length;

  return (
    <div className={inspectMode ? 'loupe-active' : ''}>
      <Navbar
        loupeActive={inspectMode}
        onToggleLoupe={() => setInspectMode((v) => !v)}
        onBrandTripleClick={() => handleSpotAnomaly('bug-5-console')}
      />

      <main>
        <Hero foundIds={foundIds} onSpotAnomaly={handleSpotAnomaly} />
        <Manifesto foundIds={foundIds} onSpotAnomaly={handleSpotAnomaly} />
        <Projects foundIds={foundIds} onSpotAnomaly={handleSpotAnomaly} />
        <Team foundIds={foundIds} onSpotAnomaly={handleSpotAnomaly} />
        <LiveJournal foundIds={foundIds} onSpotAnomaly={handleSpotAnomaly} />
      </main>

      <Footer />

      <div className={`investigation-bar ${allFound ? 'complete' : ''}`}>
        <div className="investigation-inner">
          <div>
            <strong>
              Enquête : {foundIds.length}/{ANOMALIES.length} anomalies détectées
            </strong>
          </div>

          <div className="tracker-pills" aria-label="Progression des anomalies">
            {ANOMALIES.map((item, index) => {
              const solved = foundIds.includes(item.id);
              return (
                <span key={item.id} className={`pill ${solved ? 'solved' : ''}`}>
                  {solved ? '✓' : index + 1}
                </span>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="btn-matrix"
              onClick={() => setDrawerOpen(true)}
            >
              Carnet d’enquête
            </button>
            {allFound && (
              <button
                type="button"
                className="btn-matrix"
                onClick={() => setRevealOpen(true)}
              >
                Révélation
              </button>
            )}
            <button type="button" className="btn-matrix" onClick={handleReset}>
              Réinitialiser
            </button>
          </div>
        </div>
      </div>

      <InvestigationDrawer
        isOpen={drawerOpen}
        foundIds={foundIds}
        onClose={() => setDrawerOpen(false)}
        onManualClaim={handleSpotAnomaly}
      />

      <MatrixReveal
        isOpen={revealOpen}
        onClose={() => setRevealOpen(false)}
        onReset={handleReset}
      />
    </div>
  );
}