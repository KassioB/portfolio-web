import { Reveal } from "@/components/ui/reveal"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import { services } from "@/content/services"
import { getSection } from "@/content/site"

export function Services() {
  const meta = getSection("services")
  if (!meta || services.length === 0) return null

  return (
    <Section id={meta.id}>
      <SectionHeader id={meta.id} number={meta.number} eyebrow={meta.label} title={meta.title} />
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map(({ icon: Icon, title, description }, i) => (
          <li key={title}>
            <Reveal delay={i * 60} className="h-full rounded-2xl border border-border bg-surface-1 p-6">
              <span aria-hidden="true" className="mb-5 flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon className="size-5" />
              </span>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
