import { createElement } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getTechIcon } from "@/content/tech-icons"
import type { Project } from "@/content/types"
import { cn } from "@/lib/utils"
import { GeneratedCover, categorySingular } from "./generated-cover"

const MAX_TAGS = 5

export function ProjectMeta({ project }: { project: Project }) {
  const parts = [categorySingular[project.category], project.year?.toString(), project.role].filter(Boolean)
  return <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground">{parts.join(" · ")}</p>
}

function TagIcon({ tag }: { tag: string }) {
  const icon = getTechIcon(tag)
  if (!icon) return null
  if ("path" in icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 shrink-0 fill-current">
        <path d={icon.path} />
      </svg>
    )
  }
  // createElement: o ícone vem de um mapa fixo em /content, não é um componente criado a cada render
  return createElement(icon, { "aria-hidden": true, className: "size-3.5 shrink-0" })
}

export function ProjectTags({ tags, max = MAX_TAGS }: { tags: string[]; max?: number }) {
  if (tags.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
      {tags.slice(0, max).map((tag) => (
        <li key={tag}>
          <Badge>
            <TagIcon tag={tag} />
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  )
}

export function ProjectLinks({ project, size = "sm" }: { project: Project; size?: "sm" | "default" }) {
  const { demo, repo } = project.links
  if (!demo && !repo) return null
  return (
    <div className="flex flex-wrap gap-2">
      {demo ? (
        <Button asChild size={size}>
          <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`Abrir demo de ${project.title} (abre em nova aba)`}>
            <ExternalLink aria-hidden="true" />
            Demo
          </a>
        </Button>
      ) : null}
      {repo ? (
        <Button asChild size={size} variant="outline">
          <a href={repo} target="_blank" rel="noopener noreferrer" aria-label={`Ver código de ${project.title} no GitHub (abre em nova aba)`}>
            <Github aria-hidden="true" />
            GitHub
          </a>
        </Button>
      ) : null}
    </div>
  )
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-1 shadow-sm transition-colors hover:border-accent/50",
        featured && "lg:grid lg:grid-cols-[1.15fr_1fr]",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-2",
          featured && "lg:aspect-auto lg:h-full lg:min-h-80 lg:border-b-0 lg:border-r",
        )}
      >
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.coverAlt ?? `Capa do projeto ${project.title}`}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 600px, (min-width: 640px) 100vw, 100vw"
                : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <GeneratedCover category={project.category} />
        )}
      </div>

      <div className={cn("flex flex-1 flex-col gap-4 p-5", featured && "lg:p-8")}>
        <ProjectMeta project={project} />
        <div className="space-y-2">
          <h3 className={cn("text-xl font-semibold text-foreground", featured && "lg:text-2xl")}>{project.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
        </div>
        <ProjectTags tags={project.tags} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <ProjectLinks project={project} />
          {project.details ? (
            <Link
              href={`/projetos/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-accent hover:underline underline-offset-4"
            >
              Estudo de caso
              <ArrowRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> de {project.title}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  )
}
