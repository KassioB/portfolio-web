'use client'

import * as React from 'react'

type RevealProps = React.ComponentProps<'div'> & {
  /** Atraso da transição em ms (para escalonar itens de uma lista). */
  delay?: number
}

/**
 * Mostra o conteúdo com um fade curto quando ele entra na tela.
 * Sem biblioteca: IntersectionObserver + CSS em globals.css ([data-reveal]).
 * Com prefers-reduced-motion o CSS mostra tudo direto, sem animação; sem JS, o <noscript> do layout faz o mesmo.
 */
function Reveal({ delay = 0, style, children, ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.visible = 'true'
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = 'true'
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal=""
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...props}
    >
      {children}
    </div>
  )
}

export { Reveal }
