import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Projects from './components/Projects';
import Team from './components/Team';
import LiveJournal from './components/LiveJournal';
import Footer from './components/Footer';
import InvestigationDrawer from './components/InvestigationDrawer';
import MatrixReveal from './components/MatrixReveal';
import { ANOMALIES } from './data/anomalies';

const STORAGE_KEY = 'atelier_vera_found_anomalies_v1';

export default function App() {
  const [inspectMode, setInspectMode] = useState(false);
  const [foundIds, setFoundIds] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [revealOpen, setRevealOpen] = useState(false);
  const [bannerMessage, setBannerMessage] = useState(
    'Activez le Mode Loupe et cliquez sur ce qui cloche dans la matrice.'
  );

  useEffect(() => {
    document.body.classList.toggle('inspect-mode', inspectMode);
  }, [inspectMode]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(foundIds));
    } catch {
      // Ignore les restrictions d'accès au sessionStorage
    }
  }, [foundIds]);

  useEffect(() => {
    console.info(
      '%c[MATRIX_KERNEL // ATELIER_VERA]',
      'color: #00a86b; font-weight: bold; font-size: 13px;'
    );
    console.info(
      'Alerte : l’agence « 100 % humaine » présente des anomalies de cohérence. Anomalie #5 détectée si vous lisez ceci !'
    );
  }, []);

  const registerAnomaly = (id, customText) => {
    setFoundIds((prev) => {
      if (prev.includes(id)) {
        setBannerMessage('Cette anomalie est déjà enregistrée dans votre carnet.');
        return prev;
      }
      const updated = [...prev, id];
      setBannerMessage(customText || `Anomalie détectée (${updated.length}/5) !`);
      if (updated.length === 5) {
        setRevealOpen(true);
      }
      return updated;
    });
  };

  const handleSpotAnomaly = (id) => {
    if (!inspectMode) {
      setBannerMessage(
        'Astuce : activez d’abord le bouton « Mode Loupe » pour signaler une anomalie.'
      );
      return;
    }
    registerAnomaly(id);
  };

  const handleTripleClickLogo = () => {
    registerAnomaly(
      'bug-5-console',
      'Triple clic sur le logo : accès au journal système de la Matrice débloqué (Anomalie #5) !'
    );
  };

  const handleQuickHint = () => {
    const nextUnsolved = ANOMALIES.find((a) => !foundIds.includes(a.id));
    if (!nextUnsolved) {
      setRevealOpen(true);
      return;
    }
    setBannerMessage(`Indice (${nextUnsolved.title}) : ${nextUnsolved.hint}`);
  };

  const handleReset = () => {
    setFoundIds([]);
    setRevealOpen(false);
    setDrawerOpen(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore les restrictions d'accès au sessionStorage
    }
    setBannerMessage('Enquête réinitialisée. Activez le Mode Loupe pour recommencer.');
  };

  const allFound = foundIds.length === 5;

  return (
    <>
      <Navbar
        inspectMode={inspectMode}
        onToggleInspect={() => setInspectMode((v) => !v)}
        foundCount={foundIds.length}
        onOpenDrawer={() => setDrawerOpen(true)}
        onTripleClickLogo={handleTripleClickLogo}
        foundIds={foundIds}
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
        <div className="container investigation-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div className="tracker-pills">
              {[1, 2, 3, 4, 5].map((num) => (
                <span
                  key={num}
                  className={`pill ${foundIds.length >= num ? 'solved' : ''}`}
                >
                  {num}
                </span>
              ))}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
              {allFound
                ? 'Bravo ! Les 5 failles de la matrice ont été percées à jour.'
                : bannerMessage}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {!allFound && (
              <button type="button" className="btn-matrix" onClick={handleQuickHint}>
                Indice
              </button>
            )}
            {allFound && (
              <button type="button" className="btn-matrix" onClick={() => setRevealOpen(true)}>
                Voir la révélation
              </button>
            )}
            <button
              type="button"
              className="btn-matrix"
              onClick={() => setDrawerOpen(true)}
            >
              Carnet ({foundIds.length}/5)
            </button>
          </div>
        </div>
      </div>

      <InvestigationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        foundIds={foundIds}
        onManualClaim={(id) =>
          registerAnomaly(id, 'Anomalie validée depuis le carnet d’enquête.')
        }
      />

      <MatrixReveal
        isOpen={revealOpen}
        onClose={() => setRevealOpen(false)}
        onReset={handleReset}
      />
    </>
  );
}