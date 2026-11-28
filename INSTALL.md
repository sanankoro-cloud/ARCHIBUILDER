# 🚀 Guide d'installation rapide - ArchiBuilder

## ⚡ Démarrage express (3 étapes)

### 1️⃣ Installer Node.js

Téléchargez et installez Node.js depuis : **https://nodejs.org**

Choisissez la version **LTS** (Long Term Support) recommandée.

Vérifiez l'installation :
```bash
node --version
npm --version
```

### 2️⃣ Installer les dépendances

**Option A - Avec les scripts (recommandé)**

- **Windows** : Double-cliquez sur `install.bat`
- **Mac/Linux** : Ouvrez un terminal et exécutez :
  ```bash
  chmod +x install.sh
  ./install.sh
  ```

**Option B - En ligne de commande**

```bash
npm install
```

### 3️⃣ Lancer l'application

**Option A - Avec les scripts (recommandé)**

- **Windows** : Double-cliquez sur `start.bat`
- **Mac/Linux** : Exécutez :
  ```bash
  ./start.sh
  ```

**Option B - En ligne de commande**

```bash
npm run dev
```

L'application s'ouvrira automatiquement sur **http://localhost:3000**

---

## 📋 Commandes disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance le serveur de développement (http://localhost:3000) |
| `npm run build` | Construit la version de production (dossier `dist/`) |
| `npm run preview` | Prévisualise la version de production |
| `npm run typecheck` | Vérifie les types TypeScript |

---

## 🎯 Utilisation de l'application

1. **Page d'accueil** → Cliquez sur "Commencer mon projet"
2. **Éditeur de bâtiment** → Dessinez des pièces, basculez entre 2D et 3D
3. **Environnement** → Ajoutez arbres, allées, piscine, etc.
4. **Plan de travaux** → Suivez les 12 étapes de construction
5. **Estimation coûts** → Consultez le budget détaillé
6. **Changer la devise** → Utilisez le sélecteur dans le header

---

## ❓ Dépannage

### Erreur "npm: command not found"
→ Node.js n'est pas installé. Téléchargez-le depuis https://nodejs.org

### Erreur "EACCES: permission denied" (Mac/Linux)
→ Exécutez : `sudo chown -R $USER .`

### Le port 3000 est déjà utilisé
→ Modifiez le port dans `vite.config.ts` ou utilisez : `npm run dev -- --port 3001`

### L'application ne s'ouvre pas automatiquement
→ Ouvrez manuellement votre navigateur sur http://localhost:3000

---

## 📁 Structure des fichiers importants

```
archibuilder/
├── install.bat / install.sh    # Scripts d'installation
├── start.bat / start.sh        # Scripts de démarrage
├── package.json                # Configuration npm
├── vite.config.ts              # Configuration Vite
├── tsconfig.json               # Configuration TypeScript
├── README.md                   # Documentation complète
└── src/                        # Code source de l'application
```

---

## 💡 Conseils

- **Mode développement** : Utilisez `npm run dev` pour le développement (hot-reload activé)
- **Version production** : Utilisez `npm run build` pour générer les fichiers optimisés
- **Navigateurs supportés** : Chrome, Firefox, Safari, Edge (versions récentes)

---

**Besoin d'aide ?** Consultez le README.md pour plus de détails.
