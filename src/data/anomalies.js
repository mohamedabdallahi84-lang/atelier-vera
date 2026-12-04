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