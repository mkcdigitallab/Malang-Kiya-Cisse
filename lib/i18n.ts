// Minimal i18n layer: a single dictionary keyed by dot-path, with each leaf
// carrying both the FR and EN copy. Consumers read via `useLanguage().t()`
// which resolves the path for the active language. Keeping it flat and
// co-located (rather than adding a dependency like next-intl) keeps the
// project tiny and makes the strings easy to audit.
export type Lang = "fr" | "en";

export const LANGUAGES: Lang[] = ["fr", "en"];
export const DEFAULT_LANG: Lang = "fr";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

export const DICT = {
  picker: {
    season: { fr: "Thème", en: "Season" },
    language: { fr: "Langue", en: "Language" },
  },
  seasons: {
    spring: { fr: "Printemps", en: "Spring" },
    summer: { fr: "Été", en: "Summer" },
    autumn: { fr: "Automne", en: "Autumn" },
    winter: { fr: "Hiver", en: "Winter" },
  },
  nav: {
    aria: { fr: "Sections", en: "Sections" },
    home: { fr: "Accueil", en: "Home" },
    stack: { fr: "Compétences", en: "Skills" },
    experience: { fr: "Parcours", en: "Background" },
    project: { fr: "Projet", en: "Project" },
    contact: { fr: "Contact", en: "Contact" },
    projects: { fr: "Projets", en: "Projects" },
  recruiter: { fr: "Recruteur", en: "Recruiter" },
    homeLabel: { fr: "Accueil — Malang Kiya Cissé", en: "Home — Malang Kiya Cissé" },
  },
  header: {
    availability: {
      fr: "Ouvert aux opportunités",
      en: "Open to opportunities",
    },
  },
  hero: {
    greeting: { fr: "Bonjour, je suis", en: "Hi, I am" },
    roleLine: {
      fr: "Développeur web et mobile full stack.",
      en: "Full-stack web and mobile developer.",
    },
    tagline: {
      fr: "Je conçois des applications web et mobiles, du frontend au backend.",
      en: "I build web and mobile applications, from frontend to backend.",
    },
    cv: { fr: "Voir mon CV", en: "View my CV" },
    hire: { fr: "Me contacter", en: "Get in touch" },
    scroll: { fr: "Faites défiler pour explorer", en: "Scroll to explore" },
    keysHint: {
      fr: "· survolez les touches",
      en: "· hover over the keys",
    },
  },
  stack: {
    title: { fr: "Technologies", en: "Tech Stack" },
    hint: {
      fr: "Cliquez sur une touche pour découvrir la technologie",
      en: "Click a key to explore the technology",
    },
    hintMobile: {
      fr: "Cliquez sur une touche pour découvrir la technologie.",
      en: "Click a key to explore the technology.",
    },
  },
  experience: {
    title: { fr: "Parcours", en: "Experience" },
    subtitle: {
      fr: "Formation et progression",
      en: "Education and learning journey.",
    },
  },
  projects: {
    kicker: { fr: "projet", en: "project" },
    viewMore: { fr: "En savoir plus", en: "View more" },
    openSite: { fr: "Voir le site", en: "Visit site" },
    viewCode: { fr: "Voir le code", en: "View code" },
    close: { fr: "Fermer", en: "Close" },
    stackLabel: { fr: "Technologies", en: "Skills" },
    overview: { fr: "Présentation", en: "Overview" },
  },
  contact: {
    kicker: { fr: "contact", en: "contact" },
    title: { fr: "Parlons de votre projet.", en: "Let's talk?" },
    body: {
      fr: "Vous avez un projet en tête ? Échangeons sur vos idées et vos besoins.",
      en: "Have a project in mind? Let’s discuss your ideas and needs.",
    },
    copyEmail: { fr: "Copier l’adresse", en: "Copy email" },
    openMail: { fr: "Envoyer un email", en: "Send an email" },
    github: { fr: "GitHub", en: "GitHub" },
    linkedin: { fr: "LinkedIn", en: "LinkedIn" },
    emailToast: { fr: "Adresse copiée", en: "Email copied" },
    footer: {
      fr: "© 2026 Malang Kiya Cissé. Tous droits réservés.",
      en: "© 2026 Malang Kiya Cissé. All rights reserved.",
    },
  },
  form: {
    name: { fr: "Votre nom", en: "Your name" },
    namePlaceholder: { fr: "Nom et prénom", en: "First and last name" },
    email: { fr: "Votre adresse email", en: "Your email address" },
    emailPlaceholder: { fr: "vous@exemple.com", en: "you@example.com" },
    message: { fr: "Votre message", en: "Your message" },
    messagePlaceholder: { fr: "Parlez-moi de votre projet ou de votre opportunité…", en: "Tell me about your project or opportunity…" },
    website: { fr: "Ne pas remplir", en: "Leave this field empty" },
    submit: { fr: "Envoyer le message", en: "Send message" },
    sending: { fr: "Envoi en cours", en: "Sending…" },
    success: { fr: "Message envoyé. Merci pour votre contact.", en: "Message sent. Thank you for reaching out." },
    invalid: { fr: "Vérifiez les champs : nom, email et message.", en: "Please check the name, email and message fields." },
    failed: { fr: "L’envoi a échoué. Réessayez plus tard.", en: "Message could not be sent. Please try again later." },
    unexpected: { fr: "Une erreur est survenue.", en: "Something went wrong." },
  },
  carousel: {
    prev: { fr: "Diapositive précédente", en: "Previous slide" },
    next: { fr: "Diapositive suivante", en: "Next slide" },
    slide: { fr: "Diapositive", en: "Slide" },
  },
  recruiter: {
    title: { fr: "Mode recruteur", en: "Recruiter overview" },
    description: { fr: "Une vue synthétique du profil, des projets et des compétences de Malang Kiya Cissé.", en: "A concise overview of Malang Kiya Cissé’s profile, projects and skills." },
    breadcrumb: { fr: "ACCUEIL / MODE RECRUTEUR", en: "HOME / RECRUITER OVERVIEW" },
    kicker: { fr: "PROFIL PROFESSIONNEL / 01", en: "PROFESSIONAL PROFILE / 01" },
    intro: { fr: "Développeur web et mobile, orientation full stack. Je conçois des applications utiles en reliant interface, logique métier, API et données.", en: "Web and mobile developer focused on full-stack development. I build useful applications by connecting interfaces, business logic, APIs and data." },
    contact: { fr: "Me contacter", en: "Get in touch" },
    skills: { fr: "Technologies utilisées ou abordées", en: "Technologies used or explored" },
    skillNote: { fr: "Les technologies sont présentées comme utilisées ou abordées ; aucun niveau de maîtrise n’est revendiqué.", en: "Technologies are listed as used or explored; no proficiency level is claimed." },
    skillProject: { fr: "Projet associé", en: "Project-linked" },
    skillExplored: { fr: "Abordée", en: "Explored" },
    skillLearning: { fr: "En apprentissage", en: "Learning" },
    projects: { fr: "Projets sélectionnés", en: "Selected projects" },
    education: { fr: "Formation", en: "Education" },
    sonatel: { fr: "Développement web et mobile", en: "Web and mobile development" },
    university: { fr: "Ingénierie logicielle, 2e année", en: "Software engineering, 2nd year" },
    back: { fr: "Retour au portfolio interactif", en: "Back to interactive portfolio" },
    github: { fr: "Ouvrir GitHub", en: "Open GitHub" },
  },
  projectPage: {
    notFound: { fr: "Projet introuvable", en: "Project not found" },
    breadcrumb: { fr: "PROJETS", en: "PROJECTS" },
    repository: { fr: "Voir le dépôt", en: "View repository" },
    demo: { fr: "Voir la démo", en: "View demo" },
    role: { fr: "Mon rôle", en: "My role" },
    outcome: { fr: "Résultat & validation", en: "Outcome & validation" },
    xray: { fr: "RAYON X FULL STACK", en: "FULL-STACK X-RAY" },
    decompose: { fr: "Décomposer le projet.", en: "Breaking down the project." },
    back: { fr: "Retour aux projets", en: "Back to projects" },
  },
  keyboard: {
    taglines: {
      javascript: {
        fr: "Le point de départ du web moderne, toujours indispensable.",
        en: "Where it all started. Still here, still in charge.",
      },
      typescript: {
        fr: "JavaScript avec un typage plus strict et prévisible.",
        en: "Same JS, with a seatbelt.",
      },
      html5: {
        fr: "La structure de chaque page web.",
        en: "The bones of any page.",
      },
      css: {
        fr: "Le soin du détail et de la mise en page.",
        en: "What separates good from beautiful.",
      },
      tailwindcss: {
        fr: "Des interfaces rapides à composer.",
        en: "Utility-first. Design inside the HTML.",
      },
      python: {
        fr: "Un langage polyvalent pour automatiser et construire.",
        en: "Reads like English, scales like a rocket.",
      },
      react: {
        fr: "Des interfaces construites en composants réutilisables.",
        en: "Components, components, components.",
      },
      nextdotjs: {
        fr: "Le framework React pour des applications complètes.",
        en: "React all grown up: routing, SSR, edge.",
      },
      vuedotjs: {
        fr: "Un framework progressif pour construire des interfaces.",
        en: "The most relaxed frontend.",
      },
      nodedotjs: {
        fr: "JavaScript côté serveur.",
        en: "JavaScript on the server.",
      },
      php: {
        fr: "Un langage qui propulse une grande partie du web.",
        en: "Runs more of the web than you think.",
      },
      odoo: {
        fr: "Des outils pour structurer les processus métier.",
        en: "ERP that doesn't make you cry.",
      },
      mysql: { fr: "Base relationnelle utilisée dans les applications métier.", en: "Relational database used in business applications." },
      sqlite: { fr: "Base légère et embarquée pour des applications autonomes.", en: "Lightweight embedded database for self-contained apps." },
      postgresql: {
        fr: "Une base relationnelle robuste et fiable.",
        en: "The boring database that always works.",
      },
      docker: {
        fr: "Des environnements cohérents du développement à la production.",
        en: "Same on my machine, same in production.",
      },
      git: {
        fr: "L’historique et le travail collaboratif sur le code.",
        en: "History and a time machine for your code.",
      },
    },
  },
} as const satisfies Record<string, Node>;

// Derive valid dot-paths from the dictionary so misspelled keys fail type-checking.
type Dictionary = typeof DICT;
type LeafPath<T> = {
  [K in keyof T & string]: T[K] extends { readonly fr: string; readonly en: string }
    ? K
    : T[K] extends object ? `${K}.${LeafPath<T[K]>}` : never
}[keyof T & string];

export type TranslationKey = LeafPath<Dictionary>;

export function translate(path: TranslationKey, lang: Lang): string {
  const value = path.split(".").reduce<unknown>((node, key) => {
    if (node && typeof node === "object" && key in node) {
      return (node as Record<string, unknown>)[key];
    }
    return undefined;
  }, DICT);
  if (value && typeof value === "object" && lang in value) {
    return (value as Leaf)[lang];
  }
  throw new Error(`Missing translation: ${path}`);
}
