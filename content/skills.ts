import {
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons"
import type { SkillGroup } from "./types"

// Para adicionar: importe o ícone do simple-icons (https://simpleicons.org, nome "si" + slug)
// ou salve um SVG em public/skills e use `iconSrc: "/skills/arquivo.svg"`.
export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end",
    skills: [
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS3", icon: siCss },
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "Back-end",
    skills: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "Prisma", icon: siPrisma },
      { name: "Python", icon: siPython },
    ],
  },
  {
    title: "Banco de dados",
    skills: [{ name: "PostgreSQL", icon: siPostgresql }],
  },
  {
    title: "Mobile e nuvem",
    skills: [
      { name: "Kotlin", icon: siKotlin },
      { name: "Jetpack Compose", icon: siJetpackcompose },
      { name: "Firebase", icon: siFirebase },
    ],
  },
  {
    title: "Ferramentas",
    skills: [
      { name: "Git", icon: siGit },
      { name: "GitHub Actions", icon: siGithubactions },
      { name: "Docker", icon: siDocker },
      { name: "Figma", icon: siFigma },
      { name: "Vercel", icon: siVercel },
    ],
  },
]
