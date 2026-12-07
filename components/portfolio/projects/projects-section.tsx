import { Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import { getSortedProjects } from "@/content/projects"
import { getSection, site } from "@/content/site"
import { ProjectGrid } from "./project-grid"

export function Projects() {
  const meta = getSection("projects")
  if (!meta) return null

  return (
    <Section id={meta.id} tone="raised">
      <SectionHeader
        id={meta.id}
        number={meta.number}
        eyebrow={meta.label}
        title={meta.title}
        description="Uma seleção do que já construí e do que está a caminho."
      />
      <Reveal>
        <ProjectGrid projects={getSortedProjects()} emptySlots={site.projectsSection.emptySlots} />
      </Reveal>
      <div className="mt-12 flex justify-center">
        <Button asChild variant="outline" size="lg">
          <a href={site.projectsSection.allProjectsUrl} target="_blank" rel="noopener noreferrer">
            <Github aria-hidden="true" />
            Ver todos no GitHub
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </Button>
      </div>
    </Section>
  )
}
