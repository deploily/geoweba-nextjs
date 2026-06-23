const fr = {
  // Navbar
  nav: {
    data: "DONNÉES",
    layers: "Couches",
    maps: "CARTES",
    geoapps: "GÉOAPPS",
    about: "À PROPOS",
    search: "Rechercher",
    register: "S'INSCRIRE",
    signIn: "SE CONNECTER",
  },

  // Language names
  languages: {
    en: "English",
    fr: "Français",
    ar: "العربية",
  },

  // Hero
  hero: {
    tagline: "Là où l'analyse géospatiale rencontre les besoins des entreprises",
    getStarted: "Commencer »",
  },

  // How it works
  howItWorks: {
    title: "Comment ça fonctionne ?",
    signup: "S'inscrire",
    ingest: {
      badge: "Ingérer",
      title: "Téléversez vos couches de données",
      desc: "Téléversez vos propres données géolocalisées, dans différents formats (CSV, GeoJSON, SHP, ..) et gérez-les facilement dans Geoweba.",
    },
    visualize: {
      badge: "Visualiser",
      title: "Créez des cartes",
      desc: "Créez de nouvelles cartes en combinant vos données avec les couches disponibles dans Geoweba.",
    },
    analyse: {
      badge: "Analyser",
      title: "Utilisez les GéoApps",
      desc: "Utilisez les outils d'analyse géospatiale intégrés de Geoweba (GéoApps) pour extraire des informations utiles et prendre de meilleures décisions.",
    },
  },

  // Data section
  data: {
    title: "Données",
    layers: {
      count: "30 Couches",
      desc: "Cliquez pour rechercher des données géospatiales publiées par d'autres utilisateurs, organisations et sources publiques. Téléchargez les données dans des formats standard.",
      cta: "Explorer les couches",
    },
    maps: {
      count: "13 Cartes",
      desc: "Les données sont disponibles pour la navigation, l'agrégation et le stylage pour générer des cartes pouvant être enregistrées, téléchargées, partagées publiquement ou restreintes à des utilisateurs spécifiques.",
      cta: "Explorer les cartes",
    },
    searchPlaceholder: "Rechercher des données.",
    discoverTitle: "Découvrez les jeux de données disponibles.",
    categories: {
      location: "LOCALISATION",
      farming: "AGRICULTURE",
      economy: "ÉCONOMIE",
      boundaries: "FRONTIÈRES",
      administration: "ADMINISTRATI...",
    },
  },

  // Featured datasets
  featured: {
    title: "Jeux de données en vedette",
    agriculture: "AGRICULTURE",
    datasets: {
      liberalProfessions: "PROFESSIONS LIBÉRALES",
      governmentSupport: "SOUTIEN GOUVERNEMENTAL...",
      finance: "FINANCE",
    },
  },

  // GeoApps
  geoapps: {
    title: "GéoApps",
    companyGuide: {
      title: "Guide de création d'entreprise",
      desc: "Suivez ce guide étape par étape pour la création d'une entreprise en Algérie avec la description de chaque étape et la localisation des institutions et administrations sur la carte.",
      cta: "Découvrir le guide",
    },
    startBusiness: {
      title: "Lancer une entreprise",
      desc: "Sélectionnez le meilleur emplacement pour lancer une entreprise, analysez la concurrence et les clients potentiels, et plus encore ...",
      tryIt: "Essayer",
      demo: "Démo",
    },
  },

  // Footer
  footer: {
    data: "DONNÉES",
    layers: "COUCHES",
    maps: "CARTES",
    exploreMaps: "EXPLORER LES CARTES",
    about: "À PROPOS",
    geoweba: "GEOWEBA",
    contactUs: "NOUS CONTACTER",
    copyright: "COPYRIGHT © 2021 SARL TRANSFORMATEK",
  },

  // Socials
  socials: {
    facebook: "Facebook",
    twitter: "Twitter",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    github: "GitHub",
    youtube: "YouTube",
  },
} as const;

export default fr;