import { About } from "@/components/portfolio/about"
import { Contact } from "@/components/portfolio/contact"
import { Experience } from "@/components/portfolio/experience"
import { Footer } from "@/components/portfolio/footer"
import { Hero } from "@/components/portfolio/hero"
import { PersonJsonLd } from "@/components/portfolio/json-ld"
import { Navbar } from "@/components/portfolio/navbar"
import { Projects } from "@/components/portfolio/projects/projects-section"
import { Services } from "@/components/portfolio/services"
import { Skills } from "@/components/portfolio/skills"
import { validateContent } from "@/content/validate"

// Cada seção se esconde sozinha quando está desligada em content/site.ts (site.sections).
export default function Home() {
  validateContent()

  return (
    <>
      <PersonJsonLd />
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
