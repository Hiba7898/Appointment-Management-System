# 📅 Appointment Management System

Un système complet de gestion de rendez-vous construit avec React + Vite, TailwindCSS, et React Big Calendar.

## ✨ Fonctionnalités

### 🔐 Authentification
- Connexion / Inscription
- Gestion des rôles (Admin / User)
- Protection des routes

### 📊 Dashboard
- Statistiques en temps réel
- Vue d'ensemble des rendez-vous
- Rendez-vous du jour
- Prochains rendez-vous

### 📅 Calendrier Interactif
- Vue Mois / Semaine / Jour / Agenda
- Création rapide de rendez-vous (clic sur une plage horaire)
- Modification/Suppression de rendez-vous
- Code couleur par statut (Confirmé, En attente, Annulé)
- Support multi-langues (Français)

### 📋 Liste des Rendez-vous
- Recherche avancée (nom, email, téléphone)
- Filtres multiples (statut, service, date)
- Tri personnalisable
- Pagination
- Export CSV
- Actions en masse

### 🛠️ Gestion des Services
- CRUD complet des services
- Prix et durée personnalisables
- Code couleur pour chaque service
- Activation/Désactivation
- Description détaillée

## 🚀 Installation

### Prérequis
- Node.js >= 18
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
```bash
cd appointment-management
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Démarrer le serveur JSON (Base de données mock)**
```bash
npm run server
```
Le serveur sera disponible sur `http://localhost:3001`

4. **Démarrer l'application (nouveau terminal)**
```bash
npm run dev
```
L'application sera disponible sur `http://localhost:5173`

## 🔑 Comptes de démonstration

### Compte Admin
- **Email:** admin@example.com
- **Mot de passe:** admin123

### Compte Utilisateur
- **Email:** user@example.com
- **Mot de passe:** user123

## 📁 Structure du projet

```
src/
├── api/                    # Services API
│   ├── apiClient.js
│   ├── auth.js
│   ├── appointments.js
│   └── services.js
│
├── components/             # Composants réutilisables
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── Modal.jsx
│   └── AppointmentForm.jsx
│
├── context/               # Contextes React
│   └── AuthContext.jsx
│
├── hooks/                 # Custom Hooks
│   └── useAppointments.jsx
│
├── pages/                 # Pages principales
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── CalendarPage.jsx
│   ├── AppointmentList.jsx
│   └── ServicesPage.jsx
│
├── utils/                 # Fonctions utilitaires
│   └── helpers.js
│
├── App.jsx               # Composant principal
├── main.jsx              # Point d'entrée
└── index.css             # Styles globaux
```

## 🎨 Technologies utilisées

### Frontend
- **React 18** - Interface utilisateur
- **Vite** - Build tool ultra-rapide
- **React Router DOM** - Routing
- **TailwindCSS** - Styling
- **React Big Calendar** - Calendrier interactif
- **Moment.js** - Manipulation de dates
- **Lucide React** - Icônes
- **React Hot Toast** - Notifications
- **SweetAlert2** - Modales élégantes

### Backend (Mock)
- **JSON Server** - API REST mock

## 📝 Utilisation

### Créer un rendez-vous
1. Aller sur la page Calendrier
2. Cliquer sur une plage horaire OU cliquer sur "Nouveau rendez-vous"
3. Remplir le formulaire
4. Cliquer sur "Créer"

### Modifier un rendez-vous
1. Cliquer sur un rendez-vous dans le calendrier OU dans la liste
2. Cliquer sur "Modifier"
3. Mettre à jour les informations
4. Cliquer sur "Mettre à jour"

### Supprimer un rendez-vous
1. Cliquer sur un rendez-vous
2. Cliquer sur "Supprimer"
3. Confirmer la suppression

### Gérer les services
1. Aller sur la page Services
2. Créer/Modifier/Supprimer des services
3. Activer/Désactiver des services

### Exporter les données
1. Aller sur la page Liste des rendez-vous
2. Appliquer les filtres souhaités
3. Cliquer sur "Exporter CSV"

## 🔧 Configuration

### Modifier l'URL de l'API
Éditer `src/api/apiClient.js`:
```javascript
const API_URL = 'http://localhost:3001';
```

### Personnaliser les horaires
Éditer `src/utils/helpers.js`:
```javascript
generateTimeSlots(startHour = 8, endHour = 18, interval = 30)
```

### Modifier la langue du calendrier
Le calendrier est configuré en français. Pour changer:
```javascript
import 'moment/locale/fr';
moment.locale('fr');
```

## 🎯 Fonctionnalités bonus à implémenter

- [ ] Export PDF des rendez-vous
- [ ] Envoi d'emails de confirmation
- [ ] Rappels automatiques
- [ ] Mode sombre
- [ ] Historique des rendez-vous
- [ ] Gestion multi-utilisateurs
- [ ] Statistiques avancées
- [ ] Intégration calendrier Google

## 🐛 Dépannage

### Le serveur JSON ne démarre pas
```bash
# Vérifier si le port 3001 est disponible
lsof -i :3001

# Ou changer le port dans package.json
"server": "json-server --watch db.json --port 3002"
```

### Erreur de connexion à l'API
Vérifier que le serveur JSON est bien démarré sur le port 3001

### Problèmes de style
```bash
# Reconstruire les styles Tailwind
npm run build
```

## 📄 License

MIT License - Libre d'utilisation

## 👨‍💻 Développé par

MinDev Studio - Casablanca, Morocco

## 🤝 Contribution

Les contributions sont les bienvenues! N'hésitez pas à ouvrir une issue ou un pull request.

---

**Note:** Ce projet utilise JSON Server pour simuler une API. Pour une utilisation en production, remplacez-le par une vraie API backend (Node.js + Express + MySQL/PostgreSQL).