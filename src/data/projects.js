const projects = [
  {
    id: 1,
    title: "Oh My Skin",
    description:
      "Application e-commerce skincare développée en équipe. Questionnaire personnalisé, navigation par catégorie et marque, favoris, authentification, paiement Stripe et génération de routine PDF envoyée par email.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Axios",
      "Stripe",
      "Resend",
      "PDF-lib",
    ],
    githubFront: "https://github.com/ohmyskinroutine/OhMySkin",
    githubBack: "https://github.com/ohmyskinroutine/OhMySkin-Backend",
    // live: "https://oh-my-skin.netlify.app",
  },
  {
    id: 2,
    title: "Vinted Clone",
    description:
      "Marketplace d'achat et de vente de vêtements. Authentification, dépôt d'annonces, filtres de recherche par prix et paiement via Stripe.",
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Axios",
      "Stripe",
      "Cloudinary",
    ],
    githubFront: "https://github.com/Eva-caruana/Projet-front-end-Vinted",
    githubBack: "https://github.com/Eva-caruana/Projet-back-end-Vinted",
    live: "https://eva-marketplace.netlify.app",
  },
  {
    id: 3,
    title: "Marvel App",
    description:
      "Explorateur de l'univers Marvel : personnages, comics et leurs associations. Système de favoris avec persistance en localStorage.",
    stack: ["React", "React Router", "Axios", "Vite", "CSS"],
    githubFront: "https://github.com/Eva-caruana/Projet-marvel-front",
    githubBack: "https://github.com/Eva-caruana/marvel-back",
    live: "https://my-comics-website.netlify.app",
  },
  {
    id: 4,
    title: "Airbnb Clone",
    description:
      "Application mobile de location de logements. Authentification, listings, navigation protégée et gestion du token via AsyncStorage.",
    stack: [
      "React Native",
      "Expo Router",
      "Context API",
      "Axios",
      "AsyncStorage",
    ],
    githubFront: "https://github.com/Eva-caruana/airbnb-project-react-native",
    githubBack: null,
    live: null,
  },
  {
    id: 5,
    title: "Deliveroo Clone",
    description:
      "Application de commande de repas en ligne. Affichage par catégories, ajout/retrait au panier et calcul du total en temps réel.",
    stack: ["React", "Vite", "Axios", "CSS"],
    githubFront: "https://github.com/Eva-caruana/deliveroo-frontend",
    githubBack: "https://github.com/Eva-caruana/deliveroo-backend",
    live: null,
  },
  {
    id: 6,
    title: "Netflix Clone",
    description:
      "Interface Netflix avec affichage dynamique des films par catégories et carrousel de défilement horizontal.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    githubFront: "https://github.com/Eva-caruana/Projet-React---Netflix",
    githubBack: null,
    live: "https://front-end-movie-project.netlify.app/",
  },
  {
    id: 7,
    title: "Emoji Search",
    description:
      "Application React de recherche d'emojis par mot-clé avec copie en un clic dans le presse-papier.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    githubFront: "https://github.com/Eva-caruana/emoji-search",
    githubBack: null,
    live: "https://my-emoji-search.netlify.app/",
  },
];

export default projects;
