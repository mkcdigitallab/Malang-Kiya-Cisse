export type ProjectLayer = {
  name: string;
  description: string;
  technologies: string[];
};

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  role: string;
  outcome: string;
  technologies: string[];
  repository?: string;
  demo?: string;
  layers: ProjectLayer[];
};

export const projects: PortfolioProject[] = [
  {
    slug: "flexedu",
    number: "01",
    title: "FlexEdu",
    category: "Éducation · Plateforme full stack",
    summary: "Une plateforme d’apprentissage avec des espaces dédiés aux enseignants et aux apprenants.",
    description: "FlexEdu rassemble les cours, les leçons, les inscriptions, les évaluations, le suivi de progression et les classes virtuelles. Le dépôt documente un frontend React/Vite et une API Node.js, Express et TypeScript.",
    role: "À COMPLÉTER — préciser les fonctionnalités réalisées personnellement et les responsabilités exactes.",
    outcome: "À COMPLÉTER — ajouter une démonstration et des résultats vérifiables.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Sequelize", "MySQL", "LiveKit", "Swagger / OpenAPI"],
    repository: "https://github.com/mkcdigitallab/FlexEdu",
    layers: [
      { name: "Interface", description: "Application d’apprentissage et espaces enseignant / apprenant.", technologies: ["React", "Vite", "TypeScript"] },
      { name: "API", description: "Services métier, autorisations, évaluations et sessions live.", technologies: ["Node.js", "Express", "TypeScript", "LiveKit"] },
      { name: "Données", description: "Persistance relationnelle et documentation des endpoints.", technologies: ["MySQL", "Sequelize", "Swagger / OpenAPI"] }
    ]
  },
  {
    slug: "siya-business",
    number: "02",
    title: "SIYA Business",
    category: "Commerce · Application métier",
    summary: "Un parcours de demande, de devis et de validation pour une activité de textile et d’impression personnalisés.",
    description: "Le produit organise les demandes autour d’un parcours métier : configuration, confirmation du prix, validation de maquette, production et suivi. Le dépôt décrit également un espace d’administration.",
    role: "À COMPLÉTER — préciser les parties conçues et développées personnellement.",
    outcome: "À COMPLÉTER — ajouter une URL de démonstration et des résultats vérifiables.",
    technologies: ["Vue 3", "Inertia 2", "Laravel 12", "Tailwind CSS 3"],
    repository: "https://github.com/mkcdigitallab/sya-business",
    layers: [
      { name: "Interface", description: "Catalogue, configurateur, panier et suivi de commande.", technologies: ["Vue 3", "Inertia 2", "Tailwind CSS 3"] },
      { name: "API / métier", description: "Règles de commande, devis, workflow et administration.", technologies: ["Laravel 12", "PHP"] },
      { name: "Données", description: "Schéma et moteur de stockage utilisés.", technologies: ["À COMPLÉTER"] }
    ]
  },
  {
    slug: "signalement-urbain",
    number: "03",
    title: "Signalement Urbain",
    category: "Service citoyen · Application web",
    summary: "Une application destinée à signaler et suivre des problèmes dans l’espace urbain.",
    description: "Le projet met l’accent sur un parcours de signalement clair, la structuration des informations et le suivi de l’évolution d’un signalement.",
    role: "À COMPLÉTER — préciser les tâches réalisées et le contexte du projet.",
    outcome: "À COMPLÉTER — ajouter une démonstration et des résultats vérifiables.",
    technologies: ["Laravel", "PHP", "JavaScript"],
    repository: "https://github.com/mkcdigitallab/Signalement-Urbain",
    layers: [
      { name: "Interface", description: "Parcours de création et de suivi des signalements.", technologies: ["JavaScript", "HTML", "CSS — À COMPLÉTER"] },
      { name: "API / métier", description: "Traitement et règles de gestion des signalements.", technologies: ["Laravel", "PHP"] },
      { name: "Données", description: "Modèle de données et moteur de base.", technologies: ["À COMPLÉTER"] }
    ]
  },
  {
    slug: "fonde-44",
    number: "04",
    title: "Fondé 44",
    category: "Commerce local · Expérience mobile-first",
    summary: "Une expérience mobile-first pour présenter des produits, recevoir des commandes et accompagner une activité familiale.",
    description: "Le frontend documente les parcours client, la commande, le suivi, le profil ainsi que des espaces métier pour la gestion et la livraison. Plusieurs données du frontend sont encore mockées.",
    role: "À COMPLÉTER — préciser les contributions exactes.",
    outcome: "À COMPLÉTER — confirmer les fonctionnalités réellement utilisées en production.",
    technologies: ["Vue.js", "PWA", "JavaScript"],
    repository: "https://github.com/mkcdigitallab/fonde-44",
    layers: [
      { name: "Interface", description: "Parcours client et interfaces métier mobile-first.", technologies: ["Vue.js", "PWA"] },
      { name: "API / métier", description: "Backend et intégration des paiements.", technologies: ["À COMPLÉTER — frontend documenté avec données mockées"] },
      { name: "Données", description: "Persistance et stockage des commandes.", technologies: ["À COMPLÉTER"] }
    ]
  },
  {
    slug: "cap-reussite",
    number: "05",
    title: "Cap Réussite",
    category: "Éducation · PWA",
    summary: "Une application web pour aider un élève de troisième à organiser son travail et préparer ses demandes d’aide.",
    description: "L’application permet d’organiser des tâches scolaires, de conserver un historique local et de préparer des demandes à envoyer à un accompagnateur via WhatsApp. Le dépôt précise que les données restent dans le navigateur.",
    role: "À COMPLÉTER — préciser les contributions exactes et le nom public définitif du projet.",
    outcome: "À COMPLÉTER — ajouter une démonstration et des retours vérifiables.",
    technologies: ["JavaScript", "PWA", "Service Worker", "HTML", "CSS"],
    repository: "https://github.com/mkcdigitallab/ma-reussite",
    layers: [
      { name: "Interface", description: "Gestion des tâches et préparation de demandes d’aide.", technologies: ["HTML", "CSS", "JavaScript"] },
      { name: "API / métier", description: "Pas de backend distant documenté dans le dépôt.", technologies: ["Traitement local dans le navigateur"] },
      { name: "Données", description: "Stockage local et cache hors connexion.", technologies: ["Local Storage", "Service Worker"] }
    ]
  },
  {
    slug: "atelier-cafe",
    number: "06",
    title: "Atelier Café",
    category: "Mobile · Mini-app TCMPP",
    summary: "Une mini-application mobile native autour d’un catalogue de café et d’un parcours de commande.",
    description: "Le projet s’appuie sur le boilerplate TCMPP et une API Coffee Shop. Le périmètre fonctionnel comprend notamment le catalogue, les favoris, le panier, les commandes et une connexion téléphonique de démonstration.",
    role: "À COMPLÉTER — préciser les écrans et fonctionnalités réalisés personnellement.",
    outcome: "À COMPLÉTER — ajouter une démonstration et des résultats vérifiables.",
    technologies: ["TCMPP", "WXML", "WXSS", "JavaScript", "JSON"],
    repository: "https://github.com/mkcdigitallab/atelier-cafe-tcmpp",
    layers: [
      { name: "Interface", description: "Écrans natifs et navigation mobile.", technologies: ["WXML", "WXSS", "JavaScript"] },
      { name: "API / métier", description: "Connexion au service Coffee Shop.", technologies: ["API REST"] },
      { name: "Données", description: "Données du catalogue et commandes de démonstration.", technologies: ["À COMPLÉTER"] }
    ]
  }
];

export const skillGroups = [
  {
    title: "Frontend",
    description: "Technologies utilisées dans les interfaces de projets.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue.js", "Vite"]
  },
  {
    title: "Backend & API",
    description: "Construction de services et règles métier.",
    items: ["PHP", "Laravel", "Node.js", "Express", "REST API", "JWT", "Sequelize"]
  },
  {
    title: "Données",
    description: "Bases relationnelles utilisées ou abordées.",
    items: ["PostgreSQL", "MySQL", "MariaDB", "SQLite"]
  },
  {
    title: "Outils & livraison",
    description: "Environnement de développement et qualité.",
    items: ["Git", "GitHub", "GitLab", "Docker", "Linux", "Nginx", "Swagger / OpenAPI", "Vitest", "CI/CD"]
  }
];

export const exploringSkills = ["Next.js", "Three.js", "React Three Fiber", "Tailwind CSS", "Motion"];
