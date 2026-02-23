<script setup lang="ts">
import { seoHead, site } from "@/utils/seo"

useHead(seoHead({
  title: "Modern SaaS site with technical SEO",
  description: "A Nuxt 3 demo showcasing SSR, per-page SEO metadata, JSON-LD structured data, and redirect rules.",
  path: "/",
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#org` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${site.url}/blog?query={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

useHead({
  // 修正：使用 innerHTML
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(jsonLd) }],
});
</script>

<template>
  <section class="hero py-5">
    <div class="container py-4">
      <span class="badge badge-soft rounded-pill px-3 py-2">Nuxt 3 • SSR • Technical SEO</span>
      <h1 class="display-5 fw-bold mt-3">Ship marketing pages that rank.</h1>
      <p class="lead text-muted col-lg-8">
        This demo highlights per-page metadata, canonical URLs, JSON-LD structured data, and redirect rules—
        built with Nuxt 3 + Bootstrap.
      </p>
      <div class="d-flex gap-2">
        <NuxtLink class="btn btn-primary btn-lg" to="/features">View features</NuxtLink>
        <NuxtLink class="btn btn-outline-secondary btn-lg" to="/blog">Read blog demo</NuxtLink>
      </div>

      <div id="contact" class="row g-3 mt-5">
        <div class="col-md-4">
          <div class="p-4 bg-white border rounded-4 h-100">
            <div class="fw-semibold">SEO-ready by default</div>
            <div class="text-muted mt-2">Title/description/OG/canonical for every page.</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="p-4 bg-white border rounded-4 h-100">
            <div class="fw-semibold">Structured data</div>
            <div class="text-muted mt-2">JSON-LD for Organization & Article pages.</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="p-4 bg-white border rounded-4 h-100">
            <div class="fw-semibold">Redirect rules</div>
            <div class="text-muted mt-2">301 redirects via Nuxt routeRules.</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>