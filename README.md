# ATELIER VERA — Studio de design « 100 % Humain »

Projet fictif conçu pour le défi **« Bug dans la matrice »** (hub CESI Saint-Nazaire, thème : Créativité humaine) de la Nuit de l'Info 2026.

🔗 **Démo en ligne : https://atelier-vera-mu.vercel.app**

> L'agence, ses membres, ses réalisations et son journal sont entièrement imaginaires et servent de support narratif et interactif.

---

## 1. Présentation rapide du projet

Atelier Vera se présente comme la vitrine minimaliste d'un studio de design éditorial indépendant basé à Saint-Nazaire, qui revendique une création « 100 % main humaine » et « zéro génération IA ».

En explorant attentivement la page, le visiteur découvre que cette façade artisanale cache **5 incohérences** : une erreur chronologique, un artefact visuel typique de l'IA, des chiffres impossibles, un glissement de vocabulaire d'assistant IA et une trace système dans la console.

**Intention :** stimuler l'esprit critique face aux discours d'authenticité. Même derrière une esthétique convaincante, l'œil et le raisonnement humains restent indispensables pour repérer ce qui cloche.

---

## 2. Les 5 anomalies cachées dans la Matrice

**Nombre d'incohérences intégrées : 5**

### Anomalie 1 — Contradiction chronologique
- **Description :** le studio affiche « Fondé en 2018 », mais présente comme première commande un projet livré en **novembre 2016**.
- **Emplacement :** encadré d'informations du hero (« Fondation ») et carte « Almanach des Marées de l'Estuaire » (section Réalisations).
- **Intention narrative :** un studio qui vante son authenticité se contredit sur sa propre histoire.

### Anomalie 2 — Artefact de génération sur l'équipe
- **Description :** la main du portrait de Camille Laurent comporte **6 doigts**, et une trace de prompt (`--check_fingers=6`) apparaît au survol.
- **Emplacement :** section « L'Équipe », carte de Camille Laurent.
- **Intention narrative :** cet artefact est typique des images générées par IA, ce qui dément le discours « zéro génération IA ».

### Anomalie 3 — Logique mathématique et horaire impossibles
- **Description :** 4 + 5 + 3 = 12, mais le total affiché est **14**. Le journal contient aussi l'horodatage **« 31 Fév 2026 • 26:10 »**.
- **Emplacement :** bandeau de chiffres (section Réalisations) et tableau du Journal d'atelier.
- **Intention narrative :** une production « artisanale mesurée » dont les chiffres et les dates sont produits par une machine.

### Anomalie 4 — Glissement lexical d'IA dans le manifeste
- **Description :** la fin du second paragraphe parle d'être « utiles, inoffensifs et sans hallucination dans chaque réponse générée automatiquement ».
- **Emplacement :** section « Manifeste », second paragraphe.
- **Intention narrative :** un texte anti-IA qui adopte le vocabulaire d'un assistant IA trahit son origine.

### Anomalie 5 — Dysfonctionnement système (logo / console)
- **Description :** un message système « MATRIX_KERNEL » est affiché dans la console du navigateur. Un triple clic sur le logo valide aussi cette anomalie.
- **Emplacement :** console développeur (F12) et logo « ATELIER VERA » de la barre de navigation.
- **Intention narrative :** la façade se fissure côté technique, ce qui renforce l'idée d'une simulation prise en défaut.

---

## 3. Mécanisme d'enquête et accessibilité

- **Mode Loupe :** met en évidence les zones suspectes et permet de signaler une anomalie au clic ou au clavier.
- **Carnet d'enquête :** suit la progression (0/5 à 5/5), propose des indices progressifs et permet de valider manuellement une découverte.
- **Révélation de la Matrice :** écran final débloqué lorsque les 5 anomalies sont identifiées, avec possibilité de réinitialiser la partie.
- **Persistance :** la progression est conservée dans `sessionStorage` en cas d'actualisation.
- **Accessibilité :** navigation complète au clavier (Tab + Entrée/Espace), contours `:focus-visible`, fermeture des fenêtres avec Échap, menu mobile sous 860 px.

---

## 4. Stack technique

- **Framework :** React 19 + Vite
- **Langages :** JavaScript (ES6+), HTML5, CSS3 (variables CSS, responsive)
- **Qualité du code :** oxlint
- **Déploiement :** Vercel

---

## 5. Installation et lancement en local

**Prérequis :** Node.js 18 ou supérieur, npm.

```bash
npm install
npm run dev
```

Pour vérifier la qualité du code et générer la version de production :

```bash
npm run lint
npm run build
```

---

## 6. Structure du projet

```text
atelier-vera/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Manifesto.jsx
│   │   ├── Projects.jsx
│   │   ├── Team.jsx
│   │   ├── LiveJournal.jsx
│   │   ├── InvestigationDrawer.jsx
│   │   ├── MatrixReveal.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── anomalies.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
└── package.json
```

---

## 7. Équipe

Projet réalisé pendant la Nuit de l'Info 2026 par l'équipe **[PROTOTYPE]**.