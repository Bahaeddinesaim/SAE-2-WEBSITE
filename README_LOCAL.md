# 🚀 Démarrage Rapide - Exécution Locale

## Installation en 3 étapes

### 1️⃣ Installer les dépendances
```bash
pnpm install
```

### 2️⃣ Configurer la base de données

Créez un fichier `.env` à la racine avec :
```env
DATABASE_URL=mysql://root:votre_mot_de_passe@localhost:3306/governance_db
JWT_SECRET=un_secret_tres_long_et_securise_123456789
VITE_APP_ID=local-dev
VITE_APP_TITLE=Gouvernance Data & Cybersécurité
VITE_APP_LOGO=/logo.png
```

Puis initialisez la base de données :
```bash
pnpm db:push
```

### 3️⃣ Lancer l'application
```bash
pnpm dev
```

🎉 **Accédez à l'application sur : http://localhost:3000**

---

## 📖 Documentation Complète

Pour plus de détails, consultez **INSTALLATION_LOCALE.md**

## ⚠️ Prérequis

- Node.js 18+
- pnpm
- MySQL 8.0+

## 🔗 Liens Utiles

- [Documentation Node.js](https://nodejs.org/)
- [Documentation pnpm](https://pnpm.io/)
- [Documentation MySQL](https://dev.mysql.com/doc/)
