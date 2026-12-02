# 🏗️ ArchiBuilder - Architecture pour tous

Application web de conception architecturale accessible à tous, permettant de créer et modifier des édifices, gérer leur environnement, planifier des travaux de A à Z et estimer les coûts de réalisation.

## ✨ Fonctionnalités

- **Éditeur de bâtiment 2D/3D** : Dessinez vos plans en 2D et visualisez-les en 3D isométrique
- **Gestion de l'environnement** : Ajoutez arbres, allées, piscines, jardins autour de votre construction
- **Planificateur de travaux** : 12 étapes prédéfinies avec suivi de progression
- **Estimateur de coûts** : Calcul automatique basé sur la surface et les matériaux
- **Multi-devises** : 8 devises disponibles (EUR, USD, GBP, CHF, CAD, JPY, MAD, XOF)
- **Interface intuitive** : Conçue pour les novices en architecture

## 🚀 Installation et démarrage

### Prérequis

- **Node.js** version 18 ou supérieure
- **npm** (inclus avec Node.js)

### Installation

1. **Cloner ou télécharger le projet**

```bash
# Si vous avez cloné le projet
cd archibuilder
```

2. **Installer les dépendances**

```bash
npm install
```

### Lancer l'application en mode développement

```bash
npm run dev
```

L'application s'ouvrira automatiquement dans votre navigateur à l'adresse :
**http://localhost:3000**

### Construire la version de production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Prévisualiser la version de production

```bash
npm run preview
```

## 📁 Structure du projet

```
archibuilder/
├── src/
│   ├── components/           # Composants React
│   │   ├── BuildingEditor.tsx      # Éditeur 2D/3D
│   │   ├── BuildingView3D.tsx      # Vue 3D isométrique
│   │   ├── EnvironmentManager.tsx  # Gestion du terrain
│   │   ├── WorkPlanner.tsx         # Planificateur de travaux
│   │   ├── CostEstimator.tsx       # Estimateur de coûts
│   │   ├── Dashboard.tsx           # Tableau de bord
│   │   └── LandingPage.tsx         # Page d'accueil
│   ├── context/
│   │   └── CurrencyContext.tsx     # Contexte multi-devises
│   ├── types.ts              # Types TypeScript
│   ├── data.ts               # Données et configurations
│   ├── App.tsx               # Composant principal
│   ├── main.tsx              # Point d'entrée
│   └── index.css             # Styles globaux
├── public/                   # Assets statiques
├── dist/                     # Build de production
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Technologies utilisées

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS 4** - Styling utility-first
- **CSS 3D Transforms** - Rendu 3D isométrique

## 💡 Utilisation

1. **Page d'accueil** : Cliquez sur "Commencer mon projet"
2. **Éditeur de bâtiment** : Dessinez des pièces par glisser-déposer, basculez entre 2D et 3D
3. **Environnement** : Ajoutez des éléments paysagers autour du bâtiment
4. **Plan de travaux** : Suivez les 12 étapes de construction
5. **Estimation coûts** : Ajustez les paramètres et consultez le budget détaillé
6. **Changer la devise** : Utilisez le sélecteur dans le header ou dans l'estimateur

## 🔧 Scripts disponibles

- `npm run dev` - Lance le serveur de développement avec hot-reload
- `npm run build` - Construit la version de production optimisée
- `npm run preview` - Prévisualise le build de production
- `npm run typecheck` - Vérifie les types TypeScript

## 📝 Notes

- L'application fonctionne entièrement côté client (navigateur)
- Aucune base de données requise pour le fonctionnement de base
- Les données sont conservées en mémoire pendant la session
- Compatible avec tous les navigateurs modernes

## 🌍 Support des navigateurs

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## 📄 Licence

Projet éducatif - Libre d'utilisation

---

**Développé avec ❤️ pour rendre l'architecture accessible à tous**
