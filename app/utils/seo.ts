// app/utils/seo.ts
type SeoInput = {
  title?: string
  description?: string
  path?: string
  image?: string
}

export const site = {
  name: "Nuxt Technical SEO Demo",
  url: "https://nuxt3-seo-starter.vercel.app",
  description:
    "A Nuxt demo showcasing technical SEO: meta tags, canonical URLs, Open Graph, and JSON-LD.",
  ogImage: "/og/demo.png",
}

export function absoluteUrl(path: string) {
  if (!path.startsWith("/")) path = `/${path}`
  return `${site.url}${path}`
}

export function pageTitle(title?: string) {
  return title ? `${title} · ${site.name}` : site.name
}

export function seoHead(input: SeoInput) {
  const title = pageTitle(input.title)
  const description = input.description || site.description
  const canonical = absoluteUrl(input.path || "/")
  const image = absoluteUrl(input.image || site.ogImage)

  return {
    title,
    meta: [
      { name: "description", content: description },
      // Open Graph
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    link: [{ rel: "canonical", href: canonical }],
  }
}