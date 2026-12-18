"use client"

import { useId, useState } from "react"
import { ChevronDown, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { categoryLabels } from "@/content/projects"
import type { Project, ProjectCategory } from "@/content/types"
import { cn } from "@/lib/utils"
import { ProjectCard } from "./project-card"
import { ComingSoonCard, EmptySlotCard } from "./placeholder-cards"

type Filter = "todos" | ProjectCategory

const CATEGORY_ORDER: ProjectCategory[] = ["web", "mobile", "jogo", "sistema"]

type ProjectGridProps = {
  /** Já ordenados (publicados primeiro, depois por `order`). */
  projects: Project[]
  emptySlots: number
  /** Quantos aparecem antes do "Ver mais" (só no filtro "Todos"). */
  initialVisible: number
  allProjectsUrl: string
}

export function ProjectGrid({ projects, emptySlots, initialVisible, allProjectsUrl }: ProjectGridProps) {
  const [filter, setFilter] = useState<Filter>("todos")
  const [expanded, setExpanded] = useState(false)
  const listId = useId()

  const categories = CATEGORY_ORDER.filter((c) => projects.some((p) => p.category === c))
  const showFilter = categories.length >= 2
  const filtered = filter === "todos" ? projects : projects.filter((p) => p.category === filter)
  // Um filtro de categoria mostra tudo dele; só o "Todos" começa recolhido.
  const collapsible = filter === "todos" && projects.length > initialVisible
  const collapsed = collapsible && !expanded
  const visible = collapsed ? filtered.slice(0, initialVisible) : filtered
  const hasFeatured = visible.some((p) => p.status === "published" && p.featured)
  const slots = filter === "todos" && !collapsed ? emptySlots : 0

  const options: { value: Filter; label: string }[] = [
    { value: "todos", label: "Todos" },
    ...categories.map((c) => ({ value: c, label: categoryLabels[c] })),
  ]

  return (
    <div>
      {showFilter ? (
        <div role="group" aria-label="Filtrar projetos por categoria" className="mb-8 flex flex-wrap gap-2">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={cn(
                "h-9 rounded-full border px-4 font-mono text-xs transition-colors",
                filter === option.value
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border-strong bg-surface-1 text-muted-foreground hover:border-accent/60 hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length === 1 ? "1 projeto" : `${visible.length} projetos`}
      </p>

      <ul id={listId} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => {
          const featured = hasFeatured && project.status === "published" && Boolean(project.featured)
          return (
            <li key={project.slug} className={cn(featured && "sm:col-span-2")}>
              {project.status === "coming-soon" ? (
                <ComingSoonCard project={project} />
              ) : (
                <ProjectCard project={project} featured={featured} />
              )}
            </li>
          )
        })}
        {Array.from({ length: slots }, (_, i) => (
          <li key={`slot-${i}`}>
            <EmptySlotCard />
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {collapsible ? (
          <Button
            type="button"
            variant={collapsed ? "default" : "outline"}
            size="lg"
            aria-expanded={!collapsed}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
          >
            {collapsed ? "Ver mais projetos" : "Ver menos"}
            <ChevronDown aria-hidden="true" className={cn("transition-transform", !collapsed && "rotate-180")} />
          </Button>
        ) : null}
        {!collapsed ? (
          <Button asChild variant="outline" size="lg">
            <a href={allProjectsUrl} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" />
              Ver todos no GitHub
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Button>
        ) : null}
      </div>
    </div>
  )
}
