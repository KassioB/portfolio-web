import type { SectionKey, SiteConfig } from "./types"

export const site: SiteConfig = {
  name: "Kássio Bezerra da Cunha",
  shortName: "Kássio BC",
  headline: "Desenvolvedor Full Stack",
  subtitle: "Estudante de Sistemas de Informação no IFAL · Maceió, AL",
  summary:
    "Desenvolvo aplicações web do front-end ao banco de dados, com React, Next.js, Node.js e PostgreSQL. Gosto de transformar problemas reais do dia a dia em sistemas que funcionam.",
  availability: { show: true, label: "Aberto a oportunidades" },
  email: "kassiobcunha@gmail.com",
  github: "https://github.com/KassioB",
  linkedin: "https://www.linkedin.com/in/kassiobcunha/",
  resumeUrl: "",
  siteUrl: "https://portfolio-web-kassiob.vercel.app",
  sections: {
    about: true,
    projects: true,
    skills: true,
    experience: true,
    services: true,
    contact: true,
  },
  about: {
    paragraphs: [
      "Estudante de Sistemas de Informação no IFAL e estagiário de suporte de TI. Gosto de transformar problemas reais do dia a dia em sistemas que funcionam, do front-end ao banco de dados.",
    ],
    facts: [
      { label: "Formação", value: "Sistemas de Informação · IFAL" },
      { label: "Localização", value: "Maceió, AL" },
      { label: "Foco", value: "Desenvolvimento full stack" },
    ],
  },
  projectsSection: {
    emptySlots: 1,
    allProjectsUrl: "https://github.com/KassioB?tab=repositories",
  },
  education: { name: "Instituto Federal de Alagoas (IFAL)" },
}

/** Ordem das seções na página e no menu. O id é a âncora (#id). */
export const sectionMeta: { key: SectionKey; id: string; label: string; title: string }[] = [
  { key: "about", id: "sobre", label: "Sobre", title: "Sobre mim" },
  { key: "projects", id: "projetos", label: "Projetos", title: "Projetos" },
  { key: "skills", id: "habilidades", label: "Habilidades", title: "Habilidades" },
  { key: "experience", id: "experiencia", label: "Experiência", title: "Experiência e formação" },
  { key: "services", id: "freelance", label: "Freelance", title: "Trabalho freelance" },
  { key: "contact", id: "contato", label: "Contato", title: "Vamos conversar" },
]

/** Seções ligadas em site.sections, na ordem da página, com o número do eyebrow ("01", "02"...). */
export const activeSections = sectionMeta
  .filter((s) => site.sections[s.key])
  .map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") }))

export function getSection(key: SectionKey) {
  return activeSections.find((s) => s.key === key)
}
