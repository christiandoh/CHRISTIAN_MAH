# Portfolio MAH GOGBEU CHRISTIAN

Portfolio professionnel moderne avec design Apple Vision Pro inspiré - Glassmorphisme, animations fluides et effets 3D.

## 🎨 Caractéristiques

- **Design Glassmorphisme** - Cartes en verre avec effet de flou
- **Animations Fluides** - Powered by Framer Motion
- **Responsive** - Optimisé pour tous les écrans
- **Performance** - Chargement rapide et optimisé
- **SEO Ready** - Métadonnées complètes

## 🚀 Technologies

- React 18
- Framer Motion (animations)
- Lucide React (icônes)
- CSS Variables
- Glassmorphisme UI

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start

# Build pour production
npm build
```

## 📁 Structure du Projet

```
portfolio-mah/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Background.jsx        # Effets d'arrière-plan animés
│   │   ├── Hero.jsx              # Section héro
│   │   ├── About.jsx             # Section à propos
│   │   ├── Experience.jsx        # Expériences professionnelles
│   │   ├── Skills.jsx            # Compétences et langues
│   │   ├── Projects.jsx          # Réalisations et projets
│   │   ├── Education.jsx         # Formation académique
│   │   ├── Contact.jsx           # Informations de contact
│   │   ├── Footer.jsx            # Pied de page
│   │   └── GlassCard.jsx         # Composant réutilisable
│   ├── data/
│   │   └── content.js            # Données du CV
│   ├── styles/
│   │   └── global.css            # Styles globaux
│   ├── App.js                    # Composant principal
│   └── index.js                  # Point d'entrée
└── package.json
```

## 🎯 Sections du Portfolio

1. **Hero** - Introduction avec photo de profil et informations de contact
2. **À Propos** - Présentation personnelle
3. **Expériences** - Parcours professionnel détaillé
4. **Compétences** - Expertise technique et linguistique
5. **Réalisations** - Projets professionnels et humanitaires
6. **Formation** - Cursus académique
7. **Contact** - Moyens de communication

## 🎨 Personnalisation

### Modifier les Données

Éditez le fichier `src/data/content.js` pour mettre à jour :
- Informations personnelles
- Expériences professionnelles
- Compétences
- Projets
- Formation
- Langues

### Modifier les Couleurs

Les couleurs sont définies dans `src/styles/global.css` via des variables CSS :

```css
:root {
  --primary-blue: #60a5fa;
  --primary-purple: #a78bfa;
  --dark-bg: #0a0e27;
  /* ... */
}
```

### Ajouter une Photo de Profil

Remplacez le placeholder SVG dans `src/components/Hero.jsx` par :

```jsx
<img 
  src="/path/to/your/photo.jpg" 
  alt="MAH GOGBEU CHRISTIAN"
  className="profile-photo"
/>
```

## 🌐 Déploiement

### Netlify
```bash
npm run build
# Glissez-déposez le dossier build/ sur Netlify
```

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
# Configurez GitHub Pages pour servir depuis /build
```

## 📱 Responsive Design

Le portfolio est optimisé pour :
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Screen (1440px+)

## ⚡ Performance

- Lazy loading des composants
- Optimisation des animations
- CSS minifié en production
- Images optimisées

## 🔧 Configuration Avancée

### Variables d'Environnement

Créez un fichier `.env` :

```env
REACT_APP_EMAIL=christianmah33@gmail.com
REACT_APP_PHONE=+225078870483
```

### Analytics

Ajoutez Google Analytics dans `public/index.html` :

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

## 📄 License

Ce portfolio est sous licence MIT. Vous êtes libre de l'utiliser et de le modifier.

## 👤 Auteur

**MAH GOGBEU CHRISTIAN**
- Email: christianmah33@gmail.com
- Téléphone: +225 07 88 70 47 83
- Localisation: Abidjan, Côte d'Ivoire

## 🙏 Remerciements

Design inspiré par :
- Apple iOS 26 & VisionOS
- Glassmorphisme UI
- Framer Motion