import { Briefcase, GraduationCap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/ui/reveal"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import { experience } from "@/content/experience"
import { getSection } from "@/content/site"
import type { ExperienceItem } from "@/content/types"

function formatPeriod({ start, end, current, expectedEnd }: ExperienceItem): string | null {
  if (current) return start ? `${start} – atual` : null
  if (start && end) return start === end ? start : `${start} – ${end}`
  if (end) return expectedEnd ? `Previsão de conclusão: ${end}` : end
  return start ?? null
}

export function Experience() {
  const meta = getSection("experience")
  if (!meta || experience.length === 0) return null

  return (
    <Section id={meta.id} tone="raised">
      <SectionHeader id={meta.id} number={meta.number} eyebrow={meta.label} title={meta.title} />
      <ol className="relative ml-[1.125rem] max-w-3xl space-y-6 border-l border-border-strong pl-8">
        {experience.map((item, i) => {
          const Icon = item.kind === "education" ? GraduationCap : Briefcase
          const period = formatPeriod(item)
          const bullets = item.bullets?.filter((b) => b.trim()) ?? []
          return (
            <li key={`${item.title}-${item.organization}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[3.125rem] top-5 flex size-9 items-center justify-center rounded-full border border-border-strong bg-background text-accent"
              >
                <Icon className="size-4" />
              </span>
              <Reveal delay={i * 60} className="rounded-2xl border border-border bg-surface-1 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {item.kind === "education" ? <Badge>Formação</Badge> : null}
                  {item.current ? <Badge variant="accent">Atual</Badge> : null}
                  {period ? <p className="font-mono text-xs text-muted-foreground">{period}</p> : null}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">
                  {item.organization}
                  {item.detail ? <span> · {item.detail}</span> : null}
                </p>
                {bullets.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
