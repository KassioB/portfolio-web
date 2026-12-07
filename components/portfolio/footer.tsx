import { ArrowUp } from "lucide-react"
import { Container } from "@/components/ui/section"
import { site } from "@/content/site"

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {year} {site.name}
        </p>
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="rounded hover:text-accent">
                  {link.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
            <li>
              <a href="#conteudo" className="inline-flex items-center gap-1.5 rounded hover:text-accent">
                Voltar ao topo
                <ArrowUp className="size-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  )
}
