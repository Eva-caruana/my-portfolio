const projects = [
  {
    id: 1,
    number: "01",
    title: "Oh My Skin",
    description:
      "Application e-commerce skincare développée en équipe. Questionnaire personnalisé, navigation par catégorie et marque, favoris, authentification, paiement Stripe et génération de routine PDF envoyée par email.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Resend", "PDF-lib"],
    githubFront: "https://github.com/ohmyskinroutine/OhMySkin",
    githubBack: "https://github.com/ohmyskinroutine/OhMySkin-Backend",
    live:"https://oh-my-skin.netlify.app",
    isGroup: true,
  },
  {
    id: 2,
    number: "02",
    title: "Vinted Clone",
    description:
      "Marketplace d'achat et de vente de vêtements. Authentification, dépôt d'annonces, filtres de recherche par prix et paiement via Stripe.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Stripe", "Cloudinary"],
    githubFront: "https://github.com/Eva-caruana/Projet-front-end-Vinted",
    githubBack: "https://github.com/Eva-caruana/Projet-back-end-Vinted",
    live: "https://eva-marketplace.netlify.app",
    isGroup: false,
  },
  {
    id: 3,
    number: "03",
    title: "Marvel App",
    description:
      "Explorateur de l'univers Marvel : personnages, comics et leurs associations. Système de favoris avec persistance en localStorage.",
    stack: ["React", "React Router", "Axios", "Vite", "CSS"],
    githubFront: "https://github.com/Eva-caruana/Projet-marvel-front",
    githubBack: "https://github.com/Eva-caruana/marvel-back",
    live: "https://my-comics-website.netlify.app",
    isGroup: false,
  },
  {
    id: 4,
    number: "04",
    title: "Airbnb Clone",
    description:
      "Application mobile de location de logements. Authentification, listings, navigation protégée et gestion du token via AsyncStorage.",
    stack: ["React Native", "Expo Router", "Context API", "Axios", "AsyncStorage"],
    githubFront: "https://github.com/Eva-caruana/airbnb-project-react-native",
    githubBack: null,
    live: null,
    isGroup: false,
  },
  {
    id: 5,
    number: "05",
    title: "Deliveroo Clone",
    description:
      "Application de commande de repas en ligne. Affichage par catégories, ajout/retrait au panier et calcul du total en temps réel.",
    stack: ["React", "Vite", "Axios", "CSS"],
    githubFront: "https://github.com/Eva-caruana/deliveroo-frontend",
    githubBack: "https://github.com/Eva-caruana/deliveroo-backend",
    live: null,
    isGroup: false,
  },
  {
    id: 6,
    number: "06",
    title: "Netflix Clone",
    description:
      "Interface Netflix avec affichage dynamique des films par catégories et carrousel de défilement horizontal.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    githubFront: "https://github.com/Eva-caruana/Projet-React---Netflix",
    githubBack: null,
    live: null,
    isGroup: false,
  },
]

export default projects