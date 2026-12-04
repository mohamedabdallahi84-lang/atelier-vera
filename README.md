ATELIER VERA — Studio de Design « 100 % Humain »

Projet fictif conçu pour le défi « Bug dans la matrice » (thème : Créativité humaine).

L'agence, ses membres, ses réalisations et son journal sont entièrement imaginaires et servent de support narratif et interactif.

1. Concept et intention

Atelier Vera se présente au premier abord comme la vitrine minimaliste et soignée d'un studio de design éditorial indépendant basé à Saint-Nazaire, revendiquant une création « 100 % main humaine » et « zéro génération IA ».

En explorant attentivement la page et en activant le Mode Loupe, l'utilisateur découvre peu à peu que cette façade artisanale présente 5 anomalies de cohérence : erreurs chronologiques, artefacts visuels, calculs impossibles, tics de langage d'un modèle génératif et traces système dans la console.

L'objectif est de stimuler l'esprit critique face aux discours d'authenticité automatisés : même derrière une esthétique éditoriale convaincante, l'œil et le raisonnement humains restent indispensables pour repérer ce qui cloche.

2. Les 5 anomalies cachées dans la Matrice
3. Fonctionnalités interactives et accessibilité

Mode Loupe (inspect-mode) : met en évidence les zones suspectes et permet de signaler directement les anomalies au clic ou au clavier.

Carnet d'enquête (InvestigationDrawer) : suit la progression (0/5 à 5/5), propose des indices progressifs et permet de valider manuellement une découverte.

Révélation de la Matrice (MatrixReveal) : débloque l'écran final une fois les 5 failles identifiées, avec possibilité de réinitialiser la partie.

Persistance de session (sessionStorage) : conserve la progression de l'enquête en cas d'actualisation de l'onglet.

Accessibilité clavier & responsive : navigation mobile dédiée sous 860px, activation des cibles au clavier (Tab + Entrée/Espace), contours :focus-visible et fermeture des modales via Échap (Escape).

4. Stack technique

Framework : React + Vite

Langages : JavaScript (ES6+), HTML5, CSS3 (variables CSS, mise en page responsive)

Déploiement : Vercel ( atelier-vera-mu.vercel.app )

5. Installation et lancement en local


![alt text](<Screenshot 2026-12-04 021759-1.png>)



Prérequis
Node.js (version 18 ou supérieure recommandée)
npm
Étapes


![alt text](<Screenshot 2026-12-04 022054-1.png>)

Pour vérifier la qualité du code et générer la version de production :


![alt text](<Screenshot 2026-12-04 022215-1.png>)


6. Structure du projet


![alt text](<Screenshot 2026-12-04 022330-1.png>)