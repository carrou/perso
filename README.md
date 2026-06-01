# Site Vitrine — Vue 3

Site vitrine statique construit avec Vue 3, Vue Router et Vite.

## Démarrer

```bash
npm install
npm run dev
```

Ouvre http://localhost:5173

## Build production

```bash
npm run build
npm run preview
```

## Arborescence

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.js                 # Point d'entrée
    ├── App.vue                 # Layout (header + router-view + footer)
    ├── router/index.js         # Routes
    ├── assets/styles/main.css  # Variables CSS + styles globaux
    ├── data/                   # ⬅️ À COMPLÉTER : contenu du site
    │   ├── site.js             # Nom, email, liens, navigation
    │   ├── services.js         # Liste des services
    │   ├── projects.js         # Portfolio
    │   └── about.js            # Bio, valeurs, parcours, stats
    ├── components/
    │   ├── AppHeader.vue
    │   ├── AppFooter.vue
    │   ├── HeroSection.vue
    │   ├── ServiceCard.vue
    │   ├── ProjectCard.vue
    │   └── ContactForm.vue
    └── views/
        ├── HomeView.vue
        ├── AboutView.vue
        ├── ServicesView.vue
        ├── ProjectsView.vue
        ├── ContactView.vue
        └── NotFoundView.vue
```

## Personnalisation

- **Contenu** : tout est dans `src/data/`. Modifie ces fichiers pour adapter le site.
- **Couleurs / style** : variables CSS en haut de `src/assets/styles/main.css` (`--primary`, `--gradient`, etc.).
- **Mode clair** : détecté automatiquement via `prefers-color-scheme`.
- **Formulaire de contact** : à brancher dans `src/components/ContactForm.vue` (méthode `submit`) — Formspree, EmailJS, ou une API perso.
