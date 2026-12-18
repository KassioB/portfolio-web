import type { Project, ProjectCategory } from "./types"

export const projects: Project[] = [
  {
    slug: "mente-aberta",
    title: "Mente Aberta",
    summary:
      "Plataforma que aproxima pessoas de consultas gratuitas com psicólogos e psiquiatras, com diretório de instituições e avaliações.",
    category: "web",
    status: "published",
    order: 1,
    tags: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "API Routes"],
    cover: "/projects/mente-aberta.png",
    coverAlt: "Interface da plataforma Mente Aberta",
    links: { demo: "https://menteaberta.vercel.app/" },
  },
  {
    slug: "uzumadle",
    title: "Uzumadle",
    summary:
      "Jogo de adivinhar personagens de Naruto no estilo Wordle, com modo diário e infinito e pistas por cor.",
    category: "jogo",
    status: "published",
    order: 4,
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    cover: "/projects/uzumadle.jpg",
    coverAlt: "Tela inicial do Uzumadle com o campo de palpite",
    links: { demo: "https://uzumadle.vercel.app/" },
  },
  {
    slug: "pawnthon-chess",
    title: "Pawnthon Chess",
    summary:
      "Xadrez online multiplayer feito só com Python: roda no navegador, Windows, Linux e Android, com contas e partidas em tempo real.",
    category: "jogo",
    status: "published",
    order: 5,
    tags: ["Python", "Pygame", "WebSocket", "PostgreSQL"],
    cover: "/projects/pawnthon-chess.jpg",
    coverAlt: "Tela de entrada do Pawnthon Chess",
    links: { demo: "https://pawnthon-chess.onrender.com/" },
  },
  {
    slug: "sigti",
    title: "Atendo (SIGTI)",
    summary:
      "Sistema de chamados de TI com fila, quadro, prazos por prioridade e indicadores da equipe. Tem login de demonstração.",
    category: "sistema",
    status: "published",
    order: 2,
    tags: ["React", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker"],
    cover: "/projects/sigti.png",
    coverAlt: "Tela de login do Atendo com os acessos de demonstração",
    links: { demo: "https://atendo-qsy3.onrender.com/" },
  },
  {
    slug: "wicklit",
    title: "Wicklit",
    summary:
      "App Android de hábitos com um pet que acompanha seu streak: a Wick cresce com os dias seguidos e muda de humor. APK no GitHub.",
    category: "mobile",
    status: "published",
    order: 3,
    tags: ["Kotlin", "Jetpack Compose", "Room", "Firebase"],
    cover: "/projects/wicklit.jpg",
    coverAlt: "Telas do Wicklit: objetivos do dia e progresso do pet Wick",
    links: { repo: "https://github.com/KassioB/Ritmo" },
  },

  /*
  // TEMPLATE: copie, cole e preencha (apague os campos opcionais que não usar)
  {
    slug: "meu-projeto",                 // minúsculas e hífens; vira /projetos/meu-projeto
    title: "Meu Projeto",
    summary: "Uma linha, até 140 caracteres, dizendo o que o projeto faz.",
    category: "web",                     // "web" | "mobile" | "jogo" | "sistema"
    status: "published",                 // "published" | "coming-soon"
    featured: false,                     // opcional: true ocupa 2 colunas no desktop
    order: 6,                            // menor aparece primeiro
    year: 2026,                          // opcional
    role: "Desenvolvimento full stack",  // opcional
    tags: ["Next.js", "TypeScript"],     // até 5 aparecem no card
    cover: "/projects/meu-projeto.webp", // opcional: arquivo em public/projects
    coverAlt: "Tela principal do Meu Projeto", // opcional
    links: {
      demo: "https://meu-projeto.vercel.app/", // opcional
      repo: "https://github.com/KassioB/meu-projeto", // opcional: só repositório PÚBLICO
    },
    details: {                           // opcional: cria a página de estudo de caso
      problema: "Qual problema real o projeto resolve.",
      solucao: "Como o projeto resolve.",
      decisoes: ["Decisão técnica e o motivo."],
      aprendizados: ["O que aprendi."],
    },
  },
  */
]

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web",
  mobile: "Mobile",
  jogo: "Jogos",
  sistema: "Sistemas",
}

/** Publicados primeiro, depois "coming-soon"; dentro de cada grupo, por `order`. */
export function getSortedProjects(list: Project[] = projects): Project[] {
  return [...list].sort((a, b) => {
    if (a.status !== b.status) return a.status === "published" ? -1 : 1
    return a.order - b.order
  })
}

export function getProjectsWithDetails(list: Project[] = projects): Project[] {
  return list.filter((p) => p.details)
}
