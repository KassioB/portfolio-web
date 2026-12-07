import Image from "next/image"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/section"
import { getSection, site } from "@/content/site"
import { SocialLinks } from "./social-links"

export function Hero() {
  const projects = getSection("projects")
  const contact = getSection("contact")

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative isolate overflow-hidden pb-4 pt-[calc(var(--header-height)+3rem)] md:pb-8 md:pt-[calc(var(--header-height)+5rem)]"
    >
      {/* Fundo: grade sutil com máscara radial + brilho do acento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="order-last lg:order-first">
          {site.availability.show ? (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.availability.label}
            </p>
          ) : null}

          <h1 id="inicio-title" className="tracking-tight">
            <span className="block text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">{site.name}</span>
            <span className="mt-3 block text-2xl font-medium text-accent sm:text-3xl">{site.headline}</span>
          </h1>

          <p className="mt-4 font-mono text-sm text-muted-foreground">{site.subtitle}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{site.summary}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {projects ? (
              <Button asChild size="lg">
                <a href={`#${projects.id}`}>
                  Ver projetos
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            ) : null}
            <Button asChild size="lg" variant="outline">
              <a href={contact ? `#${contact.id}` : `mailto:${site.email}`}>Entrar em contato</a>
            </Button>
            {site.resumeUrl ? (
              <Button asChild size="lg" variant="ghost">
                <a href={site.resumeUrl} {...(site.resumeUrl.startsWith("/") ? { download: "" } : { target: "_blank", rel: "noopener noreferrer" })}>
                  <Download aria-hidden="true" />
                  Baixar currículo
                </a>
              </Button>
            ) : null}
          </div>

          <SocialLinks className="mt-8" />
        </div>

        <div className="relative mx-auto w-44 sm:w-56 lg:w-full lg:max-w-sm">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-accent/25 via-transparent to-transparent blur-xl" />
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border-strong bg-surface-2 shadow-card">
            <Image
              src="/eu.jpg"
              alt={`Foto de ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 224px, 176px"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
