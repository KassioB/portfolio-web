import { Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/content/types"
import { GeneratedCover } from "./generated-cover"
import { ProjectMeta, ProjectTags } from "./project-card"

/** Projeto reservado: borda tracejada, selo "Em breve", capa em CSS e nenhum link. */
export function ComingSoonCard({ project }: { project: Project }) {
  return (
    <article
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-border-strong bg-surface-1/50"
    >
      <div className="relative aspect-[16/10] border-b border-dashed border-border-strong">
        <GeneratedCover category={project.category} />
        <Badge variant="accent" className="absolute right-3 top-3">
          Em breve
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <ProjectMeta project={project} />
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
        </div>
        <ProjectTags tags={project.tags} />
      </div>
    </article>
  )
}

/** Vaga genérica no fim da grade (site.projectsSection.emptySlots). */
export function EmptySlotCard() {
  return (
    <article
      className="flex h-full min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border-strong p-8 text-center"
    >
      <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-xl border border-border-strong text-muted-foreground">
        <Plus className="size-5" />
      </span>
      <h3 className="text-base font-medium text-muted-foreground">Novo projeto em breve</h3>
    </article>
  )
}
