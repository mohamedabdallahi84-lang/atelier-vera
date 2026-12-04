export const ANOMALIES = [
  {
    id: 'bug-1-date',
    title: '1. Contradiction chronologique',
    hints: [
      'Toutes les dates du site sont-elles compatibles entre elles ?',
      'Comparez ce que le studio dit de sa naissance avec sa première archive.',
      'Regardez l’année de fondation dans l’encadré du haut et la date du premier projet.',
    ],
    explanation: 'Le studio indique « Fondé en 2018 », mais cite un projet livré en novembre 2016.',
  },
  {
    id: 'bug-2-portrait',
    title: '2. Artefact de génération sur l’équipe',
    hints: [
      'Un portrait peut en dire long sur la façon dont il a été fabriqué.',
      'Observez la section Équipe, en particulier une main.',
      'Comptez les doigts de Camille Laurent et survolez (ou touchez) sa carte.',
    ],
    explanation: 'La main comporte 6 doigts et laisse fuiter une trace de prompt (--check_fingers=6).',
  },
  {
    id: 'bug-3-maths',
    title: '3. Logique mathématique & horaire impossible',
    hints: [
      'Les chiffres et les horloges ne mentent pas… en principe.',
      'Additionnez les catégories de projets, puis lisez le journal d’atelier.',
      '4 + 5 + 3 ne donne pas 14, et un 31 février à 26:10 n’existe pas.',
    ],
    explanation: '4 + 5 + 3 = 12 (et non 14), et le journal mentionne un « 31 Fév à 26:10 ».',
  },
  {
    id: 'bug-4-manifeste',
    title: '4. Glissement lexical d’IA dans le manifeste',
    hints: [
      'Écoutez la voix du texte, pas seulement son message.',
      'Relisez la fin du manifeste : qui parlerait ainsi ?',
      'Les mots « utiles, inoffensifs » et « réponse générée » sont ceux d’un assistant IA.',
    ],
    explanation: 'Un texte anti-IA glisse vers le vocabulaire typique d’un assistant IA (« utiles, inoffensifs », « réponses générées automatiquement »).',
  },
  {
    id: 'bug-5-console',
    title: '5. Dysfonctionnement système (Logo / Console)',
    hints: [
      'Tout ne se passe pas à l’écran.',
      'Les développeurs ont leurs outils : touche F12, onglet Console.',
      'Ouvrez la console, ou cliquez trois fois de suite sur le logo ATELIER VERA.',
    ],
    explanation: 'Un triple clic sur le logo ou l’inspection de la console révèle l’avertissement système de la Matrice.',
  },
];