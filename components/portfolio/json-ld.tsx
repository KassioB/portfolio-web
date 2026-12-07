import { site } from "@/content/site"

/** Dados estruturados (schema.org/Person) para mecanismos de busca. Sem telefone. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.shortName,
    url: site.siteUrl,
    jobTitle: site.headline,
    sameAs: [site.github, site.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: site.education.name,
      ...(site.education.url ? { url: site.education.url } : {}),
    },
  }

  return (
    <script
      type="application/ld+json"
      // JSON gerado a partir de content/site.ts; "<" escapado para não fechar a tag script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
