# ATELIER VERA — Défi « Bug dans la matrice »

**Thème :** Créativité humaine  
**Lien en ligne :** atelier-vera-mu.vercel.app 
**Dépôt :** https://github.com/mohamedabdallahi84-lang/atelier-vera

## 1. Présentation rapide du projet
*ATELIER VERA* est une application web interactive développée avec React et Vite présentant un studio de design éditorial fictif à Saint-Nazaire qui revendique une production 100 % humaine, sans aucune intelligence artificielle. À l'aide d'un **Mode Loupe**, d'un **Carnet d'enquête** et d'indices progressifs, le visiteur observe la page pour repérer les incohérences qui trahissent un dysfonctionnement de la simulation.

## 2. Nombre d'incohérences intégrées
**5 incohérences** ont été intégrées volontairement.

## 3. Description détaillée de chaque incohérence
1. **Contradiction chronologique :** Le studio indique « Fondé en 2018 » dans l'encadré d'accueil, alors qu'une première réalisation archivée est datée de « Novembre 2016 ».
2. **Artefact de génération sur l'équipe :** L'illustration de la main associée à Camille Laurent comporte six doigts et affiche au survol une fuite de prompt (`[prompt_cache: editorial_portrait --v6.1 --check_fingers=6]`).
3. **Erreur mathématique et horaire impossible :** Les compteurs de projets indiquent 4 + 5 + 3 pour un total affiché de 14 (au lieu de 12), et le journal d'atelier mentionne une entrée datée du « 31 Fév 2026 • 26:10 ».
4. **Glissement lexical d'IA dans le manifeste :** Le second paragraphe du manifeste anti-IA adopte le ton et le vocabulaire d'un assistant IA (« veillons à rester utiles, inoffensifs et sans hallucination dans chaque réponse générée automatiquement ») avec un style de sélection dédié.
5. **Dysfonctionnement système (Logo / Console) :** Un triple clic sur le logo *ATELIER VERA* (ou l'ouverture de la console navigateur `F12`) révèle le message système de la Matrice et valide la cinquième anomalie.

## 4. Emplacement ou contexte d'apparition
- **Anomalie 1 :** Encadré latéral de la section d'accueil (*Hero*) et première carte de *02 / Chiffres & Réalisations*.
- **Anomalie 2 :** Carte de *Camille Laurent* dans *03 / L'Équipe*.
- **Anomalie 3 :** Bande de chiffres clés dans *02 / Chiffres & Réalisations* et deuxième ligne du tableau dans *04 / Journal d'atelier*.
- **Anomalie 4 :** Dernier paragraphe de *01 / Manifeste*.
- **Anomalie 5 :** Logo *ATELIER VERA* dans la barre supérieure et console développeur (`F12`).

## 5. Intention ou mécanisme narratif associé
Mettre en tension un discours revendiquant l'authenticité absolue d'un studio humain avec des failles subtiles de cohérence (calendrier, calcul, illustration, formulation et trace système). Le *Mode Loupe* et le *Carnet d'enquête* guident l'investigation avec des indices optionnels et une révélation finale une fois les 5 anomalies trouvées.