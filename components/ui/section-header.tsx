import * as React from 'react'

import { cn } from '@/lib/utils'

type SectionHeaderProps = {
  /** Mesmo id da Section; o título recebe `${id}-title`. */
  id: string
  /** Número exibido no eyebrow, ex.: "01". */
  number?: string
  /** Rótulo curto do eyebrow, ex.: "Projetos". */
  eyebrow: string
  title: string
  description?: string
  className?: string
}

function SectionHeader({ id, number, eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <header className={cn('mb-10 max-w-2xl md:mb-12', className)}>
      <p className="mb-3 font-mono text-xs tracking-[0.08em] text-accent">
        {number ? `${number} · ` : null}
        {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p> : null}
    </header>
  )
}

export { SectionHeader }
