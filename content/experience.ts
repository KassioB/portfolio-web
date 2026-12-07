import type { ExperienceItem } from "./types"

// Ordem da lista = ordem na linha do tempo (mais recente primeiro).
// start/end são texto livre ("2024", "03/2025"). bullets vazio ou ausente não aparece.
export const experience: ExperienceItem[] = [
  {
    kind: "work",
    title: "Estagiário de Suporte de TI",
    organization: "Laboratório Martins Pinto",
    current: true,
  },
  {
    kind: "work",
    title: "Suporte técnico",
    organization: "Grupo A4",
    start: "2024",
    end: "2025",
  },
  {
    kind: "work",
    title: "Suporte técnico",
    organization: "Casa do Coração",
    start: "2024",
    end: "2025",
  },
  {
    kind: "education",
    title: "Bacharelado em Sistemas de Informação",
    organization: "IFAL",
    detail: "Campus Maceió · Noturno",
    end: "2027",
    expectedEnd: true,
  },
]
