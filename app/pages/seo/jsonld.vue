<script setup lang="ts">
import { seoHead, site, absoluteUrl } from "@/utils/seo"

const path = "/seo/jsonld"

useHead(
  seoHead({
    title: "JSON-LD demo",
    description: "JSON-LD structured data demo page.",
    path,
  })
)

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  logo: absoluteUrl("/logo.png"),
}

useHead({
  script: [
    {
      type: "application/ld+json",
      // 修正：使用 innerHTML 而非 children
      innerHTML: JSON.stringify(jsonLd),
    },
  ],
})
</script>

<template>
  <div class="container py-5">
    <h1 class="display-6 fw-bold mb-3">/seo/jsonld</h1>
    <p class="text-muted">
      這頁示範 JSON-LD。請在 DevTools → Elements → &lt;head&gt; 找
      <code>application/ld+json</code>。
    </p>

    <div class="p-3 border rounded-3 bg-light">
      <div class="fw-semibold mb-2">JSON-LD Preview</div>
      <pre class="mb-0">{{ jsonLd }}</pre>
    </div>
  </div>
</template>