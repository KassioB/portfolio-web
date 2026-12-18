import { Cable, Database, Gamepad2, Route } from "lucide-react"
import {
  siDocker,
  siExpress,
  siFirebase,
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
  siVite,
} from "simple-icons"
import type { TechIcon } from "./types"

// Ícone de cada tecnologia usada em `tags` dos projetos. O nome tem que ser igual ao da tag.
// Marcas vêm do simple-icons (https://simpleicons.org, "si" + slug); quando a marca não existe lá,
// use um ícone do lucide-react (https://lucide.dev). Tag sem ícone aparece só com o texto.
const techIcons: Record<string, TechIcon> = {
  "API Routes": Route,
  Docker: siDocker,
  Express: siExpress,
  Firebase: siFirebase,
  "Jetpack Compose": siJetpackcompose,
  Kotlin: siKotlin,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  "PostgreSQL (Neon)": siPostgresql,
  Prisma: siPrisma,
  Pygame: Gamepad2,
  Python: siPython,
  React: siReact,
  Room: Database,
  "Tailwind CSS": siTailwindcss,
  TypeScript: siTypescript,
  Vite: siVite,
  WebSocket: Cable,
}

export function getTechIcon(tag: string): TechIcon | undefined {
  return techIcons[tag]
}
