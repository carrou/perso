# Site perso — Vue 3 + TypeScript

Site vitrine statique construit avec Vue 3, Vue Router, TypeScript, Vite et Tailwind CSS v4. Servi en production via une image Docker nginx.

## Stack

- **Vue 3** + **Vue Router 4**
- **TypeScript** (vérifié par `vue-tsc`)
- **Vite 5** pour le dev/build
- **Tailwind CSS v4** (plugin Vite)
- **Docker** multi-stage (build node + runtime nginx)

## Arborescence

```
.
├── Dockerfile
├── nginx.conf
├── index.html
├── vite.config.ts
├── tsconfig.json
├── public/
└── src/
    ├── main.ts
    ├── App.vue
    ├── env.d.ts
    ├── router/
    ├── assets/
    ├── data/
    │   └── site.ts            # contenu éditorial (nom, liens, nav…)
    ├── components/
    │   ├── AppHeader.vue
    │   ├── AppFooter.vue
    │   ├── AppLogo.vue
    │   └── HeroSection.vue
    └── views/
        ├── HomeView.vue
        ├── AboutView.vue
        └── NotFoundView.vue
```
