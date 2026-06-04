# SupBook 

Application de gestion de bibliothèque personnelle inspirée de Goodreads. Permet à un utilisateur de gérer, organiser et suivre sa collection de livres numériques ou physiques.

---

## Schéma relationnel

```
User (Strapi built-in)
  │
  ├──< Livre (1-N)
  │      │
  │      ├──> Auteur (N-1)
  │      │
  │      └──< Collection (N-N)
  │
  ├──< Auteur (1-N)
  │
  └──< Collection (1-N)
```

### Modèles

**Livre**
- `titre` (string) — obligatoire
- `description` (text)
- `couverture` (string) — URL de l'image de couverture
- `statut` (enum) — `a_lire` | `en_cours` | `termine`
- `note` (integer) — de 1 à 5
- `avis` (text) — avis personnel du lecteur
- `auteur` → relation Many-to-One avec Auteur
- `collections` → relation Many-to-Many avec Collection
- `user` → relation Many-to-One avec User

**Auteur**
- `nom` (string) — obligatoire
- `prenom` (string)
- `users_permissions_user` → relation Many-to-One avec User

**Collection**
- `nom` (string) — obligatoire
- `users_permissions_user` → relation Many-to-One avec User
---

## Structure du projet

```
supbook-backend/                        ← Backend Strapi
├── config/
│   ├── admin.js                        ← Configuration admin
│   ├── api.js                          ← Configuration API
│   ├── database.js                     ← Configuration base de données
│   ├── middlewares.js                  ← Middlewares globaux
│   ├── plugins.js                      ← Plugins Strapi
│   └── server.js                       ← Configuration serveur
├── database/
│   └── migrations/                     ← Migrations base de données
├── public/
│   └── uploads/                        ← Fichiers uploadés
├── src/
│   └── api/
│       ├── auteur/                     ← Content type Auteur
│       │   ├── content-types/
│       │   ├── controllers/
│       │   ├── routes/
│       │   └── services/
│       ├── collection/                 ← Content type Collection
│       │   ├── content-types/
│       │   ├── controllers/
│       │   ├── routes/
│       │   └── services/
│       └── livre/                      ← Content type Livre
│           ├── content-types/
│           ├── controllers/
│           ├── middlewares/
│           │   └── livre-owner.js      ← Middleware sécurité
│           ├── routes/
│           │   └── livre.js
│           └── services/
├── types/
│   └── generated/                      ← Types TypeScript générés
├── .env                                ← Variables d'environnement
├── .env.example                        ← Exemple de variables
├── package.json
└── README.md

supbook-backend/supbook-frontend/       ← Frontend React
├── public/
│   ├── index.html                      ← HTML principal
│   └── logo.png                        ← Logo SupBook
├── src/
│   ├── pages/
│   │   ├── Bibliotheque.js             ← Page principale bibliothèque
│   │   ├── Auteurs.js                  ← Gestion des auteurs
│   │   ├── Collections.js              ← Gestion des collections
│   │   ├── Connexion.js                ← Page de connexion
│   │   └── Inscription.js              ← Page d'inscription
│   ├── services/
│   │   └── api.js                      ← Appels API vers Strapi
│   ├── App.js                          ← Routage principal
│   ├── index.js                        ← Point d'entrée React
│   └── index.css                       ← Styles globaux
└── package.json
```

---

## Installation Backend (Strapi)

### Prérequis
- Node.js v18+
- npm v9+

### Étapes

```bash
# 1. Aller dans le dossier backend
cd supbook-backend

# 2. Installer les dépendances
npm install

# 3. Créer le fichier .env à partir de l'exemple
cp .env.example .env

# 4. Lancer Strapi en développement
npm run develop
```

Strapi sera accessible sur `http://localhost:1337/admin`

### Configuration des permissions dans Strapi

1. Aller dans **Settings → Users & Permissions → Roles → Authenticated**
2. Activer les permissions suivantes :
   - **Livre** : find, findOne, create, update, delete
   - **Auteur** : find, findOne, create, update, delete
   - **Collection** : find, findOne, create, update, delete

---

## Installation Frontend (React)

### Prérequis
- Node.js v18+
- npm v9+

### Étapes

```bash
# 1. Aller dans le dossier frontend
cd supbook-backend/supbook-frontend

# 2. Installer les dépendances
npm install

# 3. Lancer l'application
npm start
```

L'application sera accessible sur `http://localhost:3000`

> ⚠️ Le backend Strapi doit être lancé avant le frontend.

---

## Variables d'environnement

### Backend — `supbook-backend/.env`

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=<généré automatiquement par Strapi>
API_TOKEN_SALT=<généré automatiquement par Strapi>
ADMIN_JWT_SECRET=<généré automatiquement par Strapi>
TRANSFER_TOKEN_SALT=<généré automatiquement par Strapi>
JWT_SECRET=<généré automatiquement par Strapi>
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

> ⚠️ Ne jamais commiter le fichier `.env` dans un dépôt public. Il est déjà dans `.gitignore`.

---

## Choix techniques

| Technologie | Rôle | Justification |
|-------------|------|---------------|
| **React 18** | Frontend | Composants réutilisables, gestion d'état simple avec useState/useEffect |
| **Strapi v5** | Backend / API REST | CMS headless, API REST générée automatiquement, gestion des rôles intégrée |
| **SQLite** | Base de données | Légère, sans configuration serveur, idéale pour le développement local |
| **CSS inline (React)** | Styling | Pas de dépendances supplémentaires, styles scopés par composant |
| **Playfair Display** | Typographie | Police serif élégante qui rappelle l'univers des livres et bibliothèques |
| **localStorage** | Persistance de session | Stockage du token JWT et userId côté client entre les sessions |
| **JWT (JSON Web Token)** | Authentification | Standard sécurisé fourni nativement par Strapi |
| **fetch API** | Requêtes HTTP | API native du navigateur, pas de librairie externe nécessaire |

---

## Guide utilisateur

### Créer un compte
1. Aller sur `http://localhost:3000`
2. Cliquer sur **S'inscrire**
3. Remplir le nom d'utilisateur, l'email et le mot de passe
4. Après inscription réussie, redirection automatique vers la connexion

### Se connecter
1. Entrer l'email et le mot de passe
2. Cliquer sur **Se connecter**
3. Redirection automatique vers la bibliothèque

### Ajouter un livre
1. Cliquer sur **+ Ajouter un livre**
2. Remplir le titre (obligatoire), la description, l'URL de couverture
3. Choisir un statut : À lire / En cours / Terminé
4. Optionnel : ajouter une note (1-5), un avis personnel
5. Optionnel : associer un auteur et une collection existants
6. Cliquer sur **Ajouter le livre**

### Modifier un livre
1. Cliquer sur **Modifier** sur la carte du livre
2. Une fenêtre modale s'ouvre avec tous les champs
3. Modifier les champs souhaités (titre, couverture, statut, note, avis, auteur, collection)
4. Cliquer sur **Sauvegarder**

### Supprimer un livre
1. Cliquer sur **Supprimer** sur la carte du livre
2. Confirmer la suppression dans la boîte de dialogue

### Gérer les auteurs
1. Cliquer sur **Auteurs** dans la barre de navigation
2. Cliquer sur **+ Ajouter un auteur**
3. Remplir le nom et le prénom
4. Les auteurs peuvent ensuite être associés aux livres

### Gérer les collections
1. Cliquer sur **Collections** dans la barre de navigation
2. Cliquer sur **+ Créer une collection**
3. Donner un nom à la collection (ex: "Romans", "SF", "À lire cet été")
4. Les collections peuvent ensuite être associées aux livres

### Rechercher et filtrer
- **Recherche** : taper dans la barre de recherche pour filtrer par titre en temps réel
- **Filtre statut** : cliquer sur Tous / À lire / En cours / Terminé
- **Filtre auteur** : cliquer sur un auteur pour voir ses livres
- **Filtre collection** : cliquer sur une collection pour voir ses livres
- **Tri** : Par défaut / Titre A→Z / Meilleure note / Statut

### Se déconnecter
1. Cliquer sur **Se déconnecter** dans la barre de navigation
2. Le token est supprimé et l'utilisateur est redirigé vers la connexion