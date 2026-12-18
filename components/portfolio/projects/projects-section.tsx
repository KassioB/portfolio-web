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
        <ProjectGrid
          projects={getSortedProjects()}
          emptySlots={site.projectsSection.emptySlots}
          initialVisible={site.projectsSection.initialVisible}
          allProjectsUrl={site.projectsSection.allProjectsUrl}
        />
      </Reveal>
    </Section>
  )
}
