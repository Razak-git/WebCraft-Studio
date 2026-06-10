# WebCraft Studio

> Constructeur de sites web visuel — 100% statique, sans backend

![Version](https://img.shields.io/badge/version-2.1.0-6366f1)
![Technologies](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-brightgreen)
![Hébergement](https://img.shields.io/badge/hébergement-GitHub%20Pages-black)

## Aperçu

WebCraft Studio est un constructeur de sites web visuel qui permet de générer des landing pages professionnelles sans écrire une seule ligne de code. L'utilisateur choisit un modèle, personnalise les couleurs, les textes et la typographie, puis télécharge son site en un clic.

## Fonctionnalités

- **5 templates** : Restaurant, Portfolio, Agence Web, Hôtel, Startup
- **Personnalisation complète** : couleurs, polices, textes, animations
- **Aperçu temps réel** : visualisation instantanée des modifications
- **Responsive preview** : desktop, tablette, mobile
- **Mode sombre/clair** : thème adaptatif
- **Export HTML** : fichier autonome prêt à l'emploi
- **Export ZIP** : pack complet (HTML + CSS + JS)

## Structure

```
webcraft-studio/
├── index.html          # Interface principale
├── css/
│   ├── style.css       # Design system & composants
│   └── responsive.css  # Media queries
├── js/
│   ├── app.js          # Contrôleur & state management
│   ├── templates.js    # Générateurs HTML des 5 templates
│   └── export.js       # Export HTML et ZIP
└── assets/
    └── icons/
```

## Technologies

- **HTML5** : Structure sémantique
- **CSS3** : Custom Properties, Grid, Flexbox, animations
- **JavaScript Vanilla** : ES6+, IntersectionObserver, Blob API
- **JSZip** (CDN) : Génération d'archives ZIP côté client

## Hébergement

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
gh repo create webcraft-studio --public --push
# Activer GitHub Pages dans Settings > Pages
```

### Netlify (drag & drop)
Glissez le dossier sur [app.netlify.com](https://app.netlify.com)

---

Développé avec ❤️ — Projet portfolio stage
