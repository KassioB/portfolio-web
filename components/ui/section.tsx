import * as React from 'react'

import { cn } from '@/lib/utils'

/** Container único da página: largura máxima e respiro lateral padronizados. */
function Container({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6', className)} {...props} />
}

type SectionProps = React.ComponentProps<'section'> & {
  /** Âncora da seção (#id). O título deve usar `${id}-title`. */
  id: string
  /** Fundo levemente elevado para alternar seções. */
  tone?: 'default' | 'raised'
}

/** Seção com espaçamento vertical padrão e rótulo acessível ligado ao título. */
function Section({ id, tone = 'default', className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('py-20 md:py-28', tone === 'raised' && 'border-y border-border bg-surface-1/40', className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  )
}

export { Container, Section }
