ATELIER VERA — Studio de Design « 100 % Humain »Projet fictif conçu pour le défi « Bug dans la matrice » (thème : Créativité humaine).L'agence, ses membres, ses réalisations et son journal sont entièrement imaginaires et servent de support narratif et interactif.1. Concept et intentionAtelier Vera se présente au premier abord comme la vitrine minimaliste et soignée d'un studio de design éditorial indépendant basé à Saint-Nazaire, revendiquant une création « 100 % main humaine » et « zéro génération IA ».En explorant attentivement la page et en activant le Mode Loupe, l'utilisateur découvre peu à peu que cette façade artisanale présente 5 anomalies de cohérence : erreurs chronologiques, artefacts visuels, calculs impossibles, tics de langage d'un modèle génératif et traces système dans la console.L'objectif est de stimuler l'esprit critique face aux discours d'authenticité automatisés : même derrière une esthétique éditoriale convaincante, l'œil et le raisonnement humains restent indispensables pour repérer ce qui cloche.2. Les 5 anomalies cachées dans la Matrice#AnomalieOù la trouverCe qui cloche1Contradiction chronologiqueEncadré d'informations du Hero (Fondé en 2018) & section RéalisationsLe studio affirme avoir été fondé en 2018, mais présente une première commande livrée en novembre 2016 (Almanach des Marées de l'Estuaire).2Artefact de génération sur l'équipeSection L'Équipe — carte de Camille LaurentL'illustration de main comporte 6 doigts et laisse fuiter une trace de prompt au survol ou au focus (--check_fingers=6).3Logique mathématique & horaire impossibleSection Chiffres & Réalisations & section JournalLe total affiché indique 14 projets livrés alors que 4 + 5 + 3 = 12, et le journal mentionne un horodatage impossible (31 Fév à 26:10).4Glissement lexical d'IA dans le manifesteSection Manifeste — fin du second paragrapheUn manifeste anti-IA dérape vers la formulation caractéristique d'un assistant IA (« utiles, inoffensifs et sans hallucination dans chaque réponse générée automatiquement »).5Dysfonctionnement système (Logo / Console)Barre de navigation (ATELIER VERA) ou console navigateur (F12)Un triple clic sur le logo ATELIER VERA ou l'ouverture de la console développeur révèle le message noyau [MATRIX_KERNEL // ATELIER_VERA].3. Fonctionnalités interactives et accessibilitéMode Loupe (inspect-mode) : met en évidence les zones suspectes et permet de signaler directement les anomalies au clic ou au clavier.Carnet d'enquête (InvestigationDrawer) : suit la progression (0/5 à 5/5), propose des indices progressifs et permet de valider manuellement une découverte.Révélation de la Matrice (MatrixReveal) : débloque l'écran final une fois les 5 failles identifiées, avec possibilité de réinitialiser la partie.Persistance de session (sessionStorage) : conserve la progression de l'enquête en cas d'actualisation de l'onglet.Accessibilité clavier & responsive : navigation mobile dédiée sous 860px, activation des cibles au clavier (Tab + Entrée/Espace), contours :focus-visible et fermeture des modales via Échap (Escape).4. Stack techniqueFramework : React + ViteLangages : JavaScript (ES6+), HTML5, CSS3 (variables CSS, mise en page responsive)Déploiement : Vercel (https://atelier-vera-mu.vercel.app)5. Installation et lancement en localPrérequisNode.js (version 18 ou supérieure recommandée)npmÉtapes# 1. Cloner le dépôt
git clone https://github.com/<TON_UTILISATEUR>/atelier-vera.git
cd atelier-vera

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
Pour vérifier la qualité du code et générer la version de production :npm run lint
npm run build
6. Structure du projetsrc/
├── components/
│   ├── Footer.jsx               # Pied de page et mention du cadre fictif
│   ├── Hero.jsx                 # En-tête éditorial et encadré de métadonnées (Anomalie #1)
│   ├── InvestigationDrawer.jsx  # Carnet d'enquête et système d'indices
│   ├── LiveJournal.jsx          # Journal d'activité du studio (Anomalie #3)
│   ├── Manifesto.jsx            # Manifeste éditorial du studio (Anomalie #4)
│   ├── MatrixReveal.jsx         # Modale de révélation finale (5/5)
│   ├── Navbar.jsx               # Navigation responsive, Mode Loupe et triple clic (Anomalie #5)
│   ├── Projects.jsx             # Compteurs et archives de projets (Anomalies #1 & #3)
│   └── Team.jsx                 # Présentation de l'équipe et fuite de prompt (Anomalie #2)
├── data/
│   └── anomalies.js             # Définition centralisée des 5 anomalies et indices
├── App.jsx                      # État global de l'enquête, sessionStorage et barre de suivi
├── index.css                    # Charte graphique éditoriale, Mode Loupe et styles responsive
└── main.jsx                     # Point d'entrée React
