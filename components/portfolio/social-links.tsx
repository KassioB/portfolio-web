import { Github, Linkedin, Mail } from "lucide-react"
import { site } from "@/content/site"
import { cn } from "@/lib/utils"

const links = [
  { label: "GitHub", href: site.github, icon: Github, external: true },
  { label: "LinkedIn", href: site.linkedin, icon: Linkedin, external: true },
  { label: `E-mail: ${site.email}`, href: `mailto:${site.email}`, icon: Mail, external: false },
]

/** Ícones de GitHub, LinkedIn e e-mail usados no Hero, no Contato e no rodapé. */
export function SocialLinks({
  className,
  size = "md",
  showEmail = true,
}: {
  className?: string
  size?: "sm" | "md"
  showEmail?: boolean
}) {
  const visible = showEmail ? links : links.filter((link) => link.external)
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {visible.map(({ label, href, icon: Icon, external }) => (
        <li key={href}>
          <a
            href={href}
            aria-label={external ? `${label} (abre em nova aba)` : label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn(
              "inline-flex items-center justify-center rounded-xl border border-border bg-surface-1 text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent",
              size === "md" ? "size-11" : "size-10",
            )}
          >
            <Icon className="size-[18px]" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
