import type { LucideIcon } from "lucide-react"

/** Ícone de marca no formato do pacote simple-icons (path SVG em viewBox 0 0 24 24). */
export type BrandIcon = { title: string; path: string; hex: string }

/** Ícone de tecnologia: marca do simple-icons ou, quando a marca não existe lá, um ícone do lucide-react. */
export type TechIcon = BrandIcon | LucideIcon

// ---------------------------------------------------------------------------
// Site
// ---------------------------------------------------------------------------

export type SectionKey = "about" | "projects" | "skills" | "experience" | "services" | "contact"

export type SiteConfig = {
  name: string
  shortName: string
  headline: string
  subtitle: string
  /** Resumo curto do Hero (até 2 frases). */
  summary: string
  availability: { show: boolean; label: string }
  email: string
  github: string
  linkedin: string
  /** Link do currículo em PDF. Vazio = o botão "Baixar currículo" não aparece. */
  resumeUrl: string
  siteUrl: string
  /** Liga/desliga cada seção. O menu e a página só mostram as ativas. */
  sections: Record<SectionKey, boolean>
  about: {
    paragraphs: string[]
    /** Fatos curtos ao lado do texto. Lista vazia = o quadro não aparece. */
    facts: { label: string; value: string }[]
  }
  projectsSection: {
    /** Quantos cards genéricos "Novo projeto em breve" aparecem no fim. 0 desliga. */
    emptySlots: number
    /** Quantos projetos aparecem antes do botão "Ver mais". O resto, as vagas e o link do GitHub aparecem ao expandir. */
    initialVisible: number
    allProjectsUrl: string
  }
  /** Usado no JSON-LD (alumniOf). */
  education: { name: string; url?: string }
}

// ---------------------------------------------------------------------------
// Projetos
// ---------------------------------------------------------------------------

export type ProjectCategory = "web" | "mobile" | "jogo" | "sistema"
export type ProjectStatus = "published" | "coming-soon"

export type ProjectDetails = {
  problema: string
  solucao: string
  decisoes: string[]
  aprendizados: string[]
}

export type Project = {
  /** Identificador em minúsculas e hífens. Vira a URL /projetos/<slug>. */
  slug: string
  title: string
  /** Uma linha, até 140 caracteres. */
  summary: string
  category: ProjectCategory
  status: ProjectStatus
  /** Ocupa 2 colunas no desktop. */
  featured?: boolean
  /** Ordem de exibição (menor primeiro). Publicados sempre vêm antes de "coming-soon". */
  order: number
  year?: number
  role?: string
  tags: string[]
  /** Caminho em /public/projects, ex.: "/projects/meu-projeto.webp". */
  cover?: string
  /** Texto alternativo da capa. Sem ele, usa "Capa do projeto <título>". */
  coverAlt?: string
  links: { demo?: string; repo?: string }
  /** Estudo de caso. Só quando existe a página /projetos/<slug> é gerada. */
  details?: ProjectDetails
}

// ---------------------------------------------------------------------------
// Habilidades
// ---------------------------------------------------------------------------

export type Skill = {
  name: string
  /** Ícone do simple-icons (import { siReact } from "simple-icons"). */
  icon?: BrandIcon
  /** Alternativa: SVG local em /public/skills, ex.: "/skills/minha-ferramenta.svg". */
  iconSrc?: string
}

export type SkillGroup = { title: string; skills: Skill[] }

// ---------------------------------------------------------------------------
// Experiência e formação
// ---------------------------------------------------------------------------

export type ExperienceItem = {
  kind: "work" | "education"
  title: string
  organization: string
  /** Complemento curto, ex.: "Campus Maceió · Noturno". */
  detail?: string
  /** Ano ou "mês/ano" (texto livre). */
  start?: string
  end?: string
  current?: boolean
  /** Marca o `end` como previsão (ex.: conclusão do curso). */
  expectedEnd?: boolean
  /** Lista vazia ou ausente = nada é renderizado. */
  bullets?: string[]
}

// ---------------------------------------------------------------------------
// Trabalho freelance
// ---------------------------------------------------------------------------

export type Service = { title: string; description: string; icon: LucideIcon }
