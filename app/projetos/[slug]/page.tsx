import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Footer } from "@/components/portfolio/footer"
import { Navbar } from "@/components/portfolio/navbar"
import { GeneratedCover } from "@/components/portfolio/projects/generated-cover"
import { ProjectLinks, ProjectMeta, ProjectTags } from "@/components/portfolio/projects/project-card"
import { Container } from "@/components/ui/section"
import { getProjectsWithDetails } from "@/content/projects"
import { validateContent } from "@/content/validate"

type Params = { slug: string }

// Só existem páginas para projetos com `details`; qualquer outro slug é 404.
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getProjectsWithDetails().map((p) => ({ slug: p.slug }))
}

function findProject(slug: string) {
  return getProjectsWithDetails().find((p) => p.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const project = findProject(slug)
  if (!project) return {}
  return {
    title: `${project.title}: estudo de caso`,
    description: project.summary,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: { title: `${project.title}: estudo de caso`, description: project.summary, url: `/projetos/${project.slug}` },
  }
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

function TextBlock({ title, text }: { title: string; text: string }) {
  if (!text.trim()) return null
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
      <p className="text-lg leading-relaxed text-muted-foreground">{text}</p>
    </section>
  )
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  validateContent()
  const { slug } = await params
  const project = findProject(slug)
  if (!project || !project.details) notFound()
  const { details } = project

  return (
    <>
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="pb-20 pt-[calc(var(--header-height)+2.5rem)] outline-none md:pb-28">
        <Container className="max-w-4xl">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-accent"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar aos projetos
          </Link>

          <header className="mt-8 space-y-5">
            <ProjectMeta project={project} />
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{project.title}</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            <ProjectTags tags={project.tags} max={Infinity} />
            <ProjectLinks project={project} size="default" />
          </header>

          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-2">
            {project.cover ? (
              <Image
                src={project.cover}
                alt={project.coverAlt ?? `Capa do projeto ${project.title}`}
                fill
                priority
                sizes="(min-width: 896px) 848px, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <GeneratedCover category={project.category} />
            )}
          </div>

          <div className="mt-14 space-y-12">
            <TextBlock title="O problema" text={details.problema} />
            <TextBlock title="A solução" text={details.solucao} />
            <ListBlock title="Decisões técnicas" items={details.decisoes} />
            <ListBlock title="Aprendizados" items={details.aprendizados} />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
