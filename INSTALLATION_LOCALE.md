# 🚀 Guide d'Installation Locale - Plateforme de Gouvernance LogistiCorp/FastDeliver

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

1. **Node.js** (version 18 ou supérieure)
   - Télécharger : https://nodejs.org/
   - Vérifier l'installation : `node --version`

2. **pnpm** (gestionnaire de packages)
   - Installer : `npm install -g pnpm`
   - Vérifier : `pnpm --version`

3. **MySQL** (version 8.0 ou supérieure) OU **Docker** pour MySQL
   - Option A - MySQL local : https://dev.mysql.com/downloads/mysql/
   - Option B - Docker : `docker run --name mysql-gov -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 -d mysql:8.0`

## 📦 Installation

### Étape 1 : Extraire l'archive

```bash
# Extraire l'archive téléchargée
tar -xzf logisticorp_governance_local.tar.gz
cd logisticorp_fastdeliver_governance
```

### Étape 2 : Installer les dépendances

```bash
pnpm install
```

### Étape 3 : Configurer la base de données

#### Option A : MySQL local

1. Créer une base de données :
```sql
CREATE DATABASE governance_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Créer un fichier `.env` à la racine du projet :
```env
DATABASE_URL=mysql://root:votre_mot_de_passe@localhost:3306/governance_db
JWT_SECRET=votre_secret_jwt_tres_long_et_securise_123456789
VITE_APP_ID=local-dev
VITE_APP_TITLE=Gouvernance Data & Cybersécurité
VITE_APP_LOGO=/logo.png
```

#### Option B : Docker MySQL

```bash
# Démarrer MySQL avec Docker
docker run --name mysql-gov \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=governance_db \
  -p 3306:3306 \
  -d mysql:8.0

# Fichier .env
DATABASE_URL=mysql://root:root@localhost:3306/governance_db
JWT_SECRET=votre_secret_jwt_tres_long_et_securise_123456789
VITE_APP_ID=local-dev
VITE_APP_TITLE=Gouvernance Data & Cybersécurité
VITE_APP_LOGO=/logo.png
```

### Étape 4 : Initialiser la base de données

```bash
pnpm db:push
```

Cette commande va créer automatiquement toutes les tables nécessaires (users, documents).

### Étape 5 : Lancer l'application

```bash
pnpm dev
```

L'application sera accessible à : **http://localhost:3000**

## 🔧 Configuration Avancée

### Variables d'environnement complètes

Créez un fichier `.env` avec toutes les variables :

```env
# Base de données
DATABASE_URL=mysql://root:password@localhost:3306/governance_db

# Sécurité
JWT_SECRET=changez_ce_secret_par_une_valeur_longue_et_aleatoire

# Application
VITE_APP_ID=local-dev
VITE_APP_TITLE=Gouvernance Data & Cybersécurité
VITE_APP_LOGO=/logo.png

# OAuth (optionnel - pour l'authentification Manus)
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=votre_open_id
OWNER_NAME=Votre Nom

# Stockage S3 (optionnel - si vous voulez utiliser le stockage de fichiers)
# Sans ces variables, le stockage de fichiers ne fonctionnera pas
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=votre_cle_api
```

## 📝 Mode Développement vs Production

### Mode Développement (recommandé pour tester localement)

```bash
pnpm dev
```
- Hot reload activé
- Logs détaillés
- Port : 3000

### Mode Production

```bash
# Build
pnpm build

# Démarrer
pnpm start
```

## 🧪 Tester l'application

```bash
# Exécuter les tests
pnpm test

# Vérifier le code TypeScript
pnpm check
```

## 📂 Structure du Projet

```
logisticorp_fastdeliver_governance/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Pages de l'application
│   │   ├── components/    # Composants réutilisables
│   │   └── lib/           # Utilitaires
│   └── public/            # Assets statiques
├── server/                # Backend Express + tRPC
│   ├── routers.ts        # Routes API
│   ├── db.ts             # Fonctions base de données
│   └── documents.ts      # Logique documents
├── drizzle/              # Schéma base de données
│   └── schema.ts
└── shared/               # Code partagé
```

## 🎯 Fonctionnalités Disponibles

✅ **Vue d'ensemble** - Dashboard principal avec contexte de fusion
✅ **Architecture Cible** - Cartographie des composants et flux
✅ **Jeux de Données** - Datasets classifiés (Public, Interne, Confidentiel)
✅ **Dashboard Specs** - Spécifications Power BI avec KPIs
✅ **Roadmap Opérationnelle** - Plan d'action 6/12/24 mois
✅ **Gestion de Documents** - Upload/Download/Suppression (nécessite S3)

## ⚠️ Limitations en Mode Local

### Sans configuration S3 :
- ❌ L'upload de documents ne fonctionnera pas
- ✅ Toutes les autres fonctionnalités sont disponibles

### Sans OAuth Manus :
- ❌ L'authentification utilisateur ne fonctionnera pas
- ✅ Vous pouvez consulter toutes les pages publiques

## 🔒 Authentification Locale (Optionnel)

Pour tester l'authentification sans Manus OAuth, vous pouvez :

1. Insérer manuellement un utilisateur de test dans la base de données :

```sql
INSERT INTO users (openId, name, email, loginMethod, role) 
VALUES ('test-user', 'Utilisateur Test', 'test@example.com', 'local', 'admin');
```

2. Modifier temporairement le code pour bypasser l'authentification (déconseillé en production)

## 🐛 Dépannage

### Erreur de connexion à la base de données
```
Error: Cannot connect to database
```
**Solution** : Vérifiez que MySQL est démarré et que DATABASE_URL est correct

### Port 3000 déjà utilisé
```
Error: Port 3000 is already in use
```
**Solution** : Arrêtez l'autre processus ou changez le port dans `vite.config.ts`

### Erreur lors de l'installation des dépendances
```
Error: Failed to install dependencies
```
**Solution** : Supprimez `node_modules` et `pnpm-lock.yaml`, puis relancez `pnpm install`

## 📞 Support

Pour toute question ou problème :
- Consultez la documentation du projet
- Vérifiez les logs dans la console
- Contactez l'équipe de développement

## 🎉 Bon développement !

Votre plateforme de gouvernance est maintenant prête à être utilisée localement.
