# 🚀 Guide de Démarrage Rapide

## Installation en 3 étapes

### 1️⃣ Installer les dépendances
```bash
npm install
```

### 2️⃣ Démarrer le serveur de base de données
Ouvrir un premier terminal et lancer:
```bash
npm run server
```

✅ Le serveur JSON sera disponible sur http://localhost:3001

### 3️⃣ Démarrer l'application
Ouvrir un deuxième terminal et lancer:
```bash
npm run dev
```

✅ L'application sera disponible sur http://localhost:5173

## 🔑 Se connecter

Utilisez un des comptes suivants:

**Admin:**
- Email: admin@example.com
- Mot de passe: admin123

**Utilisateur:**
- Email: user@example.com
- Mot de passe: user123

## 🎯 Navigation

### Dashboard (/)
- Vue d'ensemble des statistiques
- Rendez-vous du jour
- Prochains rendez-vous

### Calendrier (/calendar)
- Cliquez sur une plage horaire pour créer un rendez-vous
- Cliquez sur un rendez-vous pour le modifier/supprimer
- Changez entre les vues: Mois / Semaine / Jour / Agenda

### Liste des RDV (/appointments)
- Recherchez par nom, email ou téléphone
- Filtrez par statut, service ou date
- Exportez en CSV

### Services (/services)
- Créez/Modifiez/Supprimez des services
- Activez/Désactivez des services
- Personnalisez prix, durée et couleur

## 📱 Fonctionnalités Principales

### ✨ Créer un rendez-vous
1. Aller dans Calendrier
2. Cliquer sur l'heure souhaitée
3. Remplir le formulaire
4. Cliquer sur "Créer"

### ✏️ Modifier un rendez-vous
1. Cliquer sur le rendez-vous
2. Cliquer sur "Modifier"
3. Modifier les informations
4. Cliquer sur "Mettre à jour"

### 🗑️ Supprimer un rendez-vous
1. Cliquer sur le rendez-vous
2. Cliquer sur "Supprimer"
3. Confirmer

### 📊 Export CSV
1. Aller dans Liste des RDV
2. Appliquer les filtres (optionnel)
3. Cliquer sur "Exporter CSV"

## 🎨 Personnalisation

### Changer les horaires de travail
Fichier: `src/utils/helpers.js`
```javascript
generateTimeSlots(8, 18, 30) // 8h-18h, intervalles de 30min
```

### Ajouter des services
1. Aller dans Services
2. Cliquer sur "Nouveau service"
3. Remplir le formulaire
4. Sauvegarder

## 🛠️ Scripts disponibles

- `npm run dev` - Démarrer en mode développement
- `npm run build` - Construire pour la production
- `npm run preview` - Prévisualiser la build
- `npm run server` - Démarrer le serveur JSON

## 💡 Conseils

1. **Utilisez les filtres** pour trouver rapidement des rendez-vous
2. **Code couleur** - Vert = Confirmé, Jaune = En attente, Rouge = Annulé
3. **Cliquez directement sur le calendrier** pour créer un rendez-vous rapidement
4. **Exportez régulièrement** vos données en CSV pour backup

## 📞 Support

Pour toute question ou problème:
- Vérifiez que les deux serveurs sont lancés (port 3001 et 5173)
- Consultez le README.md pour plus de détails
- Vérifiez la console du navigateur pour les erreurs

## 🎉 Bon travail!

Vous êtes prêt à gérer vos rendez-vous efficacement!