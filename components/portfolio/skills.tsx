import Image from "next/image"
import { Reveal } from "@/components/ui/reveal"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import { getSection } from "@/content/site"
import { skillGroups } from "@/content/skills"
import type { Skill } from "@/content/types"

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-current">
        <path d={skill.icon.path} />
      </svg>
    )
  }
  if (skill.iconSrc) {
    return <Image src={skill.iconSrc} alt="" width={20} height={20} unoptimized className="size-5 shrink-0" />
  }
  return null
}

export function Skills() {
  const meta = getSection("skills")
  if (!meta) return null

  return (
    <Section id={meta.id}>
      <SectionHeader
        id={meta.id}
        number={meta.number}
        eyebrow={meta.label}
        title={meta.title}
        description="Tecnologias e ferramentas que já usei em projetos."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 60} className="rounded-2xl border border-border bg-surface-1 p-6">
            <h3 className="mb-5 font-mono text-xs tracking-[0.08em] text-accent">{group.title}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm text-foreground"
                >
                  <span className="text-muted-foreground">
                    <SkillIcon skill={skill} />
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
