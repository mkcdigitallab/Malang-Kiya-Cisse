import {
  siCss, siDocker, siExpress, siHtml5, siJavascript, siLaravel,
  siMysql, siNodedotjs, siPhp, siPostgresql, siPython, siReact,
  siSqlite, siTypescript, siVuedotjs, siTailwindcss, siLivekit, siGit, siGithub,
  siGitlab, siLinux, siNginx, siSwagger, siSequelize, siMariadb, siFlutter, siDart
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
  category: { fr: string; en: string };
  description: { fr: string; en: string };
  projects: string[];
  key: string;
  learning?: boolean;
};

const catalog = [
  ["JavaScript", "javascript", "Langages et web", "Languages and web", "Le langage qui rend les pages web interactives.", "The language that makes web pages interactive.", ["flexedu","signalement-urbain","atelier-cafe"], "J", siJavascript],
  ["TypeScript", "typescript", "Langages et web", "Languages and web", "JavaScript avec un typage statique.", "JavaScript with static typing.", ["flexedu"], "T", siTypescript],
  ["PHP", "php", "Langages et web", "Languages and web", "Langage côté serveur très répandu sur le web.", "Widely used server-side web language.", ["siya-business","signalement-urbain"], "P", siPhp],
  ["Python", "python", "Langages et web", "Languages and web", "Langage polyvalent, lisible, idéal pour automatiser.", "Versatile, readable language, great for automation.", [], "Y", siPython],
  ["SQL", "sql", "Langages et web", "Languages and web", "Langage d'interrogation des bases relationnelles.", "Query language for relational databases.", ["flexedu"], "Q", null],
  ["HTML5", "html5", "Langages et web", "Languages and web", "La structure des pages web.", "The structure of web pages.", ["signalement-urbain","atelier-cafe"], "H", siHtml5],
  ["CSS3", "css3", "Langages et web", "Languages and web", "La mise en forme et la mise en page.", "Styling and layout.", ["signalement-urbain","atelier-cafe"], "C", siCss],
  ["Tailwind CSS", "tailwindcss", "Langages et web", "Languages and web", "Framework CSS à classes utilitaires.", "Utility-first CSS framework.", ["siya-business"], "W", siTailwindcss],
  ["React", "react", "Frameworks et API", "Frameworks and APIs", "Interfaces en composants réutilisables.", "Interfaces built from reusable components.", ["flexedu"], "R", siReact],
  ["Vue.js", "vuedotjs", "Frameworks et API", "Frameworks and APIs", "Framework progressif pour les interfaces.", "Progressive framework for user interfaces.", ["siya-business"], "V", siVuedotjs],
  ["Node.js", "nodedotjs", "Frameworks et API", "Frameworks and APIs", "JavaScript côté serveur.", "JavaScript on the server.", ["flexedu"], "N", siNodedotjs],
  ["Express", "express", "Frameworks et API", "Frameworks and APIs", "Framework minimaliste pour créer des API en Node.js.", "Minimal Node.js framework for APIs.", ["flexedu"], "E", siExpress],
  ["Laravel", "laravel", "Frameworks et API", "Frameworks and APIs", "Framework PHP pour des applications complètes.", "PHP framework for full applications.", ["siya-business","signalement-urbain"], "L", siLaravel],
  ["API REST", "rest-api", "Frameworks et API", "Frameworks and APIs", "Communication entre applications via HTTP.", "Communication between apps over HTTP.", ["flexedu","atelier-cafe"], "A", null],
  ["JWT", "jwt", "Frameworks et API", "Frameworks and APIs", "Jetons signés pour l'authentification.", "Signed tokens for authentication.", ["flexedu"], "J", null],
  ["LiveKit", "livekit", "Frameworks et API", "Frameworks and APIs", "Audio et vidéo en temps réel.", "Real-time audio and video.", ["flexedu"], "K", siLivekit],
  ["PostgreSQL", "postgresql", "Données et outils", "Data and tools", "Base relationnelle robuste.", "Robust relational database.", [], "P", siPostgresql],
  ["MySQL", "mysql", "Données et outils", "Data and tools", "Base relationnelle très utilisée sur le web.", "Popular relational database for the web.", ["flexedu"], "M", siMysql],
  ["MariaDB", "mariadb", "Données et outils", "Data and tools", "Base open source issue de MySQL.", "Open-source database forked from MySQL.", [], "D", siMariadb],
  ["SQLite", "sqlite", "Données et outils", "Data and tools", "Base légère embarquée dans un fichier.", "Lightweight file-based embedded database.", [], "S", siSqlite],
  ["Sequelize", "sequelize", "Données et outils", "Data and tools", "ORM pour Node.js.", "ORM for Node.js.", ["flexedu"], "S", siSequelize],
  ["Git", "git", "Données et outils", "Data and tools", "Suivi des versions du code.", "Version control for code.", ["flexedu","siya-business"], "G", siGit],
  ["GitHub", "github", "Données et outils", "Data and tools", "Hébergement de code et collaboration.", "Code hosting and collaboration.", ["flexedu","siya-business","signalement-urbain","atelier-cafe"], "H", siGithub],
  ["GitLab", "gitlab", "Données et outils", "Data and tools", "Dépôts Git avec pipelines intégrés.", "Git repositories with built-in pipelines.", [], "B", siGitlab],
  ["Docker", "docker", "Infra et mobile", "Infrastructure and mobile", "Environnements reproductibles en conteneurs.", "Reproducible container environments.", ["flexedu"], "D", siDocker],
  ["Linux", "linux", "Infra et mobile", "Infrastructure and mobile", "Système d'exploitation des serveurs.", "The operating system of servers.", ["flexedu"], "I", siLinux],
  ["Nginx", "nginx", "Infra et mobile", "Infrastructure and mobile", "Serveur web et reverse proxy.", "Web server and reverse proxy.", [], "X", siNginx],
  ["Swagger / OpenAPI", "swagger", "Infra et mobile", "Infrastructure and mobile", "Documentation interactive des API.", "Interactive API documentation.", ["flexedu"], "O", siSwagger],
  ["CI/CD", "cicd", "Infra et mobile", "Infrastructure and mobile", "Tests et déploiement automatisés.", "Automated testing and deployment.", ["flexedu"], "C", null],
  ["TCMpp", "tcmpp", "Infra et mobile", "Infrastructure and mobile", "Plateforme de mini-applications de Tencent (WXML, WXSS).", "Tencent's mini-program platform (WXML, WXSS).", ["atelier-cafe"], "T", null],
  ["Flutter (en apprentissage)", "flutter", "Infra et mobile", "Infrastructure and mobile", "Framework d'interfaces mobiles multiplateformes.", "Cross-platform mobile UI framework.", [], "F", siFlutter, true],
  ["Dart (en apprentissage)", "dart", "Infra et mobile", "Infrastructure and mobile", "Le langage utilisé par Flutter.", "The language behind Flutter.", [], "A", siDart, true],
] as const;

export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  catalog.slice(0, 8), catalog.slice(8, 16), catalog.slice(16, 24), catalog.slice(24, 32),
].map((row) => row.map(([title, slug, frCategory, enCategory, frDescription, enDescription, projects, key, icon, learning]) => ({
  title,
  slug,
  path: icon?.path ?? "",
  hex: slug === "livekit" ? "263238" : icon?.hex ?? "263238",
  category: { fr: frCategory, en: enCategory },
  description: { fr: frDescription, en: enDescription },
  projects: [...projects],
  key,
  ...(learning ? { learning: true } : {}),
})));

export const ALL_SKILLS = SKILLS_GRID.flat();
