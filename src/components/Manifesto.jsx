export default function Manifesto({ foundIds, onSpotAnomaly }) {
  const isBug4Found = foundIds.includes('bug-4-manifeste');

  function handleSpot() {
    onSpotAnomaly('bug-4-manifeste');
  }

  return (
    <section id="manifeste">
      <div className="container">
        <span className="section-label">01 / Manifeste</span>
        <h2>Pourquoi nous rejetons l&apos;esthétique standardisée</h2>

        <div className="manifesto-grid">
          <p className="manifesto-lead">
            À force de copier les mêmes modèles, les interfaces finissent par avoir le même visage,
            les mêmes tournures et le même silence.
          </p>

          <div className="manifesto-body">
            <p>
              Chaque projet chez Atelier Vera commence sur une feuille de papier avant d&apos;ouvrir
              un éditeur. Nous assumons les hésitations, les ratures et les choix tranchés qui
              donnent du caractère à une marque.
            </p>

            {/* Anomalie #4 : glissement lexical typique d'un assistant IA */}
            <p
              className={`llm-slip suspect-target ${isBug4Found ? 'found' : ''}`}
              role="button"
              tabIndex={0}
              onClick={handleSpot}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSpot();
                }
              }}
            >
              Notre engagement reste inchangé : aucune automatisation créative ne remplace l&apos;œil
              d&apos;un designer. En tant que studio humain, nous veillons à rester utiles,
              inoffensifs et sans hallucination dans chaque réponse générée automatiquement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}