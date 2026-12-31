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

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).fr === "string";
}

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
      fr: "Survolez une touche pour découvrir la technologie",
      en: "Hover over a key to explore the technology",
    },
    hintMobile: {
      fr: "Les outils que j’utilise pour construire.",
      en: "The tools I build with.",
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
    stackLabel: { fr: "Compétences", en: "Compétences" },
    overview: { fr: "Présentation", en: "Overview" },
  },
  contact: {
    kicker: { fr: "contacto", en: "contact" },
    title: { fr: "Parlons de votre projet.", en: "Let's talk?" },
    body: {
      fr: "Vous avez un projet en tête ? Échangeons sur vos idées et vos besoins.",
      en: "If what you've seen interests you, the keyboard is ready for the first message.",
    },
    copyEmail: { fr: "Copier l’adresse", en: "Copy email" },
    openMail: { fr: "Envoyer un email", en: "Open mailto" },
    github: { fr: "GitHub", en: "GitHub" },
    linkedin: { fr: "LinkedIn", en: "LinkedIn" },
    emailToast: { fr: "Adresse copiée", en: "Email copied" },
    footer: {
      fr: "© 2026 Malang Kiya Cissé. Tous droits réservés.",
      en: "© 2026 Malang Kiya Cissé. All rights reserved.",
    },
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

// Resolve a dotted path in the dictionary for a given language.
export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? ref.fr ?? path;
  return path;
}
