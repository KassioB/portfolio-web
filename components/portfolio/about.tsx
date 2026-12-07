import { Reveal } from "@/components/ui/reveal"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import { getSection, site } from "@/content/site"

export function About() {
  const meta = getSection("about")
  if (!meta) return null
  const { paragraphs, facts } = site.about

  return (
    <Section id={meta.id}>
      <SectionHeader id={meta.id} number={meta.number} eyebrow={meta.label} title={meta.title} />
      <Reveal className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {facts.length > 0 ? (
          <dl className="divide-y divide-border rounded-2xl border border-border bg-surface-1">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 px-5 py-4">
                <dt className="font-mono text-xs tracking-[0.08em] text-muted-foreground">{fact.label}</dt>
                <dd className="text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Reveal>
    </Section>
  )
}
