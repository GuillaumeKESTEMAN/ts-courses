# Exercice : Migration Express JS → TypeScript

Ce projet est une API REST Express en JavaScript qui gère des articles (CRUD).

**Objectif :** Migrer ce projet en TypeScript en appliquant les notions vues en cours.

## Structure du projet

```
src/
  index.js            // Point d'entrée Express
routes/
  articles.js         // Routes CRUD
controllers/
  articlesController.js
services/
  articleService.js
models/
  article.js
middleware/
  errorHandler.js
```

## Démarrage

```bash
npm install
npm run dev
```

L’API démarre sur <http://localhost:3000>

## Routes API disponibles

| Méthode | Route                  | Description                |
|---------|------------------------|----------------------------|
| GET     | /api/articles          | Récupère tous les articles |
| GET     | /api/articles/:id      | Récupère un article par ID |
| POST    | /api/articles          | Crée un nouvel article     |
| PUT     | /api/articles/:id      | Met à jour un article      |
| DELETE  | /api/articles/:id      | Supprime un article        |

## Consigne

- Migrez tous les fichiers JavaScript en TypeScript.
- Ajoutez des types et utilisez les fonctionnalités avancées de TypeScript.
- Respectez la structure en couches déjà présente (model, service, controller, route).
- Le code doit compiler sans erreur en mode strict.
- Et comme toujours je ne veux pas voir de `any`
