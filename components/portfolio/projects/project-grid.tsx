"use client"

import { useState } from "react"
import { categoryLabels } from "@/content/projects"
import type { Project, ProjectCategory } from "@/content/types"
import { cn } from "@/lib/utils"
import { ProjectCard } from "./project-card"
import { ComingSoonCard, EmptySlotCard } from "./placeholder-cards"

type Filter = "todos" | ProjectCategory

const CATEGORY_ORDER: ProjectCategory[] = ["web", "mobile", "jogo", "sistema"]

/** Recebe os projetos já ordenados (publicados primeiro, depois por `order`). */
export function ProjectGrid({ projects, emptySlots }: { projects: Project[]; emptySlots: number }) {
  const [filter, setFilter] = useState<Filter>("todos")

  const categories = CATEGORY_ORDER.filter((c) => projects.some((p) => p.category === c))
  const showFilter = categories.length >= 2
  const visible = filter === "todos" ? projects : projects.filter((p) => p.category === filter)
  const hasFeatured = visible.some((p) => p.status === "published" && p.featured)
  const slots = filter === "todos" ? emptySlots : 0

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

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  )
}
