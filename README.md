# terminal-diffusion

> Simulateur de **réaction-diffusion** (modèle Gray-Scott) affiché dans le terminal avec des couleurs ANSI.

## Description

Ce projet implémente le modèle de **Gray-Scott** — un système de réaction-diffusion entre deux substances chimiques U et V. Les motifs organiques qui émergent (spots, stries, vagues, labyrinthes) rappellent ceux observés dans la nature : pelage d'animaux, colonies bactériennes, motifs de Turing.

Entièrement en **JavaScript** (Node.js), **sans dépendances externes** — 100 % stdlib.

## Installation

```bash
git clone https://github.com/DevCode01/terminal-diffusion.git
cd terminal-diffusion
node diffusion.js
```

Aucune installation de paquets nécessaire. Node.js 12+ suffit.

## Utilisation

```bash
node diffusion.js
```

La simulation démarre immédiatement. Vous verrez des motifs organiques évoluer en temps réel dans votre terminal :

- **80×30** cellules
- **600 itérations** (~30 secondes)
- Palette de **10 niveaux** du clair au foncé
- Fond ANSI 256 couleurs

## Paramètres

Vous pouvez modifier les constantes en haut de `diffusion.js` :

| Variable | Défaut | Effet |
|----------|--------|-------|
| `DU`     | 0.16   | Diffusion de U |
| `DV`     | 0.08   | Diffusion de V |
| `FEED`   | 0.035  | Taux d'alimentation |
| `KILL`   | 0.065  | Taux de disparition |
| `ITERS`  | 600    | Nombre d'itérations |

Quelques combinaisons à essayer :

| Feed | Kill | Motif obtenu |
|------|------|-------------|
| 0.035 | 0.065 | Spots (défaut) |
| 0.025 | 0.060 | Labyrinthe / worms |
| 0.045 | 0.062 | Vagues travelling |
| 0.030 | 0.055 | Stries parallèles |
| 0.018 | 0.050 | Taches très larges |
| 0.050 | 0.065 | Motifs chaotiques |

## Exemple de sortie

```
 .:-=+*#%@
 .:-==+*#@%
 ..:-=+*#@@
  ..:-=+*##%
```

*(Avec ANSI couleurs dans un vrai terminal)*

## Licence

MIT — faites ce que vous voulez.