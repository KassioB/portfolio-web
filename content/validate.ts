import { existsSync } from "node:fs"
import path from "node:path"
import { experience } from "./experience"
import { projects } from "./projects"
import { site } from "./site"
import { skillGroups } from "./skills"
import type { Project } from "./types"

// Roda no servidor durante o build (chamado em app/page.tsx). Qualquer erro aqui interrompe o build
// com uma mensagem que diz exatamente o que corrigir em /content.

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const SUMMARY_MAX = 140

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:"
  } catch {
    return false
  }
}

function publicFileExists(publicPath: string): boolean {
  return existsSync(path.join(process.cwd(), "public", publicPath))
}

export function collectContentErrors(list: Project[] = projects): string[] {
  const errors: string[] = []
  const urlField = (where: string, value: string | undefined, required = false) => {
    if (!value) {
      if (required) errors.push(`${where}: campo obrigatório vazio.`)
      return
    }
    if (!isHttpUrl(value)) errors.push(`${where}: URL inválida "${value}".`)
  }

  // Site
  urlField("site.siteUrl", site.siteUrl, true)
  urlField("site.github", site.github, true)
  urlField("site.linkedin", site.linkedin, true)
  urlField("site.projectsSection.allProjectsUrl", site.projectsSection.allProjectsUrl, true)
  if (site.resumeUrl && !site.resumeUrl.startsWith("/")) urlField("site.resumeUrl", site.resumeUrl)
  if (site.resumeUrl.startsWith("/") && !publicFileExists(site.resumeUrl)) {
    errors.push(`site.resumeUrl: arquivo "public${site.resumeUrl}" não encontrado.`)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email)) errors.push(`site.email: e-mail inválido "${site.email}".`)
  if (!Number.isInteger(site.projectsSection.emptySlots) || site.projectsSection.emptySlots < 0) {
    errors.push("site.projectsSection.emptySlots: use um número inteiro maior ou igual a 0.")
  }
  if (!Number.isInteger(site.projectsSection.initialVisible) || site.projectsSection.initialVisible < 1) {
    errors.push("site.projectsSection.initialVisible: use um número inteiro maior ou igual a 1.")
  }

  // Projetos
  const seen = new Set<string>()
  for (const p of list) {
    const where = `projects["${p.slug}"]`
    if (!SLUG_RE.test(p.slug)) errors.push(`${where}: slug deve ter só minúsculas, números e hífens.`)
    if (seen.has(p.slug)) errors.push(`${where}: slug duplicado.`)
    seen.add(p.slug)

    if (!p.title.trim()) errors.push(`${where}: título vazio.`)
    if (!p.summary.trim()) errors.push(`${where}: resumo vazio.`)
    if ([...p.summary].length > SUMMARY_MAX) {
      errors.push(`${where}: resumo com ${[...p.summary].length} caracteres (máximo ${SUMMARY_MAX}).`)
    }

    urlField(`${where}.links.demo`, p.links.demo)
    urlField(`${where}.links.repo`, p.links.repo)
    if (p.status === "published" && !p.links.demo && !p.links.repo) {
      errors.push(`${where}: projeto "published" precisa de links.demo ou links.repo.`)
    }

    if (p.cover) {
      if (!p.cover.startsWith("/projects/")) {
        errors.push(`${where}.cover: use um caminho em /projects/, ex.: "/projects/${p.slug}.webp".`)
      } else if (!publicFileExists(p.cover)) {
        errors.push(`${where}.cover: arquivo "public${p.cover}" não encontrado.`)
      }
    }

    if (p.details) {
      const d = p.details
      if (!d.problema.trim() || !d.solucao.trim()) {
        errors.push(`${where}.details: preencha "problema" e "solucao" ou remova o bloco details.`)
      }
    }
  }

  // Habilidades
  for (const group of skillGroups) {
    for (const skill of group.skills) {
      const where = `skills["${group.title}"]["${skill.name}"]`
      if (!skill.icon && !skill.iconSrc) errors.push(`${where}: informe icon (simple-icons) ou iconSrc.`)
      if (skill.iconSrc && !publicFileExists(skill.iconSrc)) {
        errors.push(`${where}.iconSrc: arquivo "public${skill.iconSrc}" não encontrado.`)
      }
    }
  }

  // Experiência
  experience.forEach((item, i) => {
    const where = `experience[${i}] (${item.title})`
    if (!item.title.trim() || !item.organization.trim()) errors.push(`${where}: título e organização são obrigatórios.`)
    if (item.current && item.end) errors.push(`${where}: use "current" ou "end", não os dois.`)
  })

  return errors
}

let validated = false

/** Lança um erro com todas as falhas encontradas. Executa uma vez por processo. */
export function validateContent(): void {
  if (validated) return
  const errors = collectContentErrors()
  if (errors.length > 0) {
    throw new Error(`Conteúdo inválido em /content:\n  - ${errors.join("\n  - ")}`)
  }
  validated = true
}
