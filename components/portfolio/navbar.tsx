"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { activeSections, site } from "@/content/site"
import { Container } from "@/components/ui/section"
import { cn } from "@/lib/utils"

const navItems = activeSections.map((s) => ({ id: s.id, label: s.label }))

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Destaca a seção visível no momento (só existe na página inicial)
  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio)
          else visible.delete(entry.target.id)
        }
        const current = navItems.find((item) => visible.has(item.id))
        setActiveId(current ? current.id : null)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Esc fecha o menu mobile e devolve o foco ao botão
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  const linkClass = (id: string) =>
    cn(
      "rounded-lg px-3 py-2 text-sm transition-colors hover:text-foreground",
      activeId === id ? "text-foreground" : "text-muted-foreground",
    )

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/75 backdrop-blur-md">
      <Container>
        <nav aria-label="Principal" className="flex h-16 items-center justify-between">
          <Link href="/#inicio" className="font-heading text-lg font-semibold tracking-tight text-foreground">
            {site.shortName}
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={activeId === item.id ? "true" : undefined}
                  className={cn(linkClass(item.id), "relative")}
                >
                  {item.label}
                  {activeId === item.id ? (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-px h-px bg-accent" />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:bg-surface-2 hover:text-foreground md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </nav>
      </Container>

      <div id="menu-mobile" hidden={!isOpen} className="border-t border-border bg-background/95 md:hidden">
        <Container>
          <ul className="flex flex-col py-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={activeId === item.id ? "true" : undefined}
                  className={cn(linkClass(item.id), "block py-3")}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </header>
  )
}
