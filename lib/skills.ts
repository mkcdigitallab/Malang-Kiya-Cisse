import {
  siCss, siDocker, siGit, siHtml5, siJavascript, siNextdotjs, siNodedotjs,
  siMysql, siPhp, siPostgresql, siPython, siReact, siSqlite, siTailwindcss,
  siTypescript, siVuedotjs
} from "simple-icons";

export type SkillIcon = { title: string; slug: string; path: string; hex: string };

export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [siJavascript, siTypescript, siHtml5, siCss, siTailwindcss],
  [siReact, siNextdotjs, siNodedotjs, siVuedotjs, siPhp],
  [siMysql, siPostgresql, siSqlite, siDocker, siGit],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();
