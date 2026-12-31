import {
  siCss, siDocker, siExpress, siHtml5, siJavascript, siLaravel,
  siMysql, siNodedotjs, siPhp, siPostgresql, siPython, siReact,
  siSqlite, siTypescript, siVuedotjs
} from "simple-icons";

export type SkillIcon = { title: string; slug: string; path: string; hex: string };

export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [siJavascript, siTypescript, siHtml5, siCss, siReact],
  [siVuedotjs, siNodedotjs, siExpress, siLaravel, siPhp],
  [siPython, siMysql, siPostgresql, siSqlite, siDocker],
] as const;

export const SKILL_GROUPS = [
  { title: { fr: "Langages", en: "Languages" }, items: ["JavaScript", "TypeScript", "PHP", "SQL", "Python"] },
  { title: { fr: "Frontend", en: "Frontend" }, items: ["HTML5", "CSS3", "React", "Vue.js", "Tailwind CSS"] },
  { title: { fr: "Backend & API", en: "Backend & APIs" }, items: ["Node.js", "Express.js", "Laravel", "API REST", "Authentification JWT"] },
  { title: { fr: "Bases de données & ORM", en: "Databases & ORM" }, items: ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "Sequelize"] },
  { title: { fr: "Outils & environnements", en: "Tools & environments" }, items: ["Git", "GitHub", "GitLab", "Docker", "Linux", "Nginx", "Swagger / OpenAPI", "CI/CD"] },
  { title: { fr: "Temps réel & intégration", en: "Real-time & integrations" }, items: ["LiveKit", "Intégration d’API"] },
  { title: { fr: "Développement mobile", en: "Mobile development" }, items: ["Tencent Cloud TCMpp", "WXML", "WXSS", "JavaScript", "JSON"] },
  { title: { fr: "En cours d’apprentissage", en: "Currently learning" }, items: ["Flutter", "Dart"] },
] as const;
