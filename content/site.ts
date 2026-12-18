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
      "Sou desenvolvedor full stack e curso Sistemas de Informação no IFAL. Construo aplicações web de ponta a ponta: interfaces em React e Next.js com TypeScript, APIs em Node.js e Express e bancos PostgreSQL modelados com Prisma.",
      "No front-end, crio interfaces responsivas com componentes reutilizáveis e Tailwind CSS. No back-end, desenvolvo rotas de API, regras de negócio, contas de usuário e comunicação em tempo real com WebSocket, como no xadrez multiplayer Pawnthon Chess.",
      "Hoje sou estagiário de suporte de TI, o que me ensinou a entender o problema de quem usa o sistema antes de escrever código. Busco uma vaga de desenvolvimento full stack, front-end ou back-end para entregar valor e continuar evoluindo.",
    ],
    facts: [
      { label: "Vagas de interesse", value: "Full stack · Front-end · Back-end" },
      { label: "Stack principal", value: "React, Next.js, Node.js e PostgreSQL" },
      { label: "Formação", value: "Sistemas de Informação · IFAL (previsão 2027)" },
      { label: "Localização", value: "Maceió, AL" },
    ],
  },
  projectsSection: {
    emptySlots: 1,
    initialVisible: 3,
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
