<script setup lang="ts">
import { site, seoHead } from "@/utils/seo";

const route = useRoute();
const slug = String(route.params.slug);

const { data: posts } = await useFetch("/api/posts");
const post = computed(() => posts.value?.find((p: any) => p.slug === slug));

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: "Post not found" });
}

const path = `/blog/${slug}`;

useHead(seoHead({
  title: post.value.title,
  description: post.value.description,
  path,
}));

const canonical = `${site.url}${path}`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.value.title, item: canonical },
      ],
    },
    {
      "@type": "Article",
      mainEntityOfPage: canonical,
      headline: post.value.title,
      description: post.value.description,
      datePublished: post.value.date,
      author: { "@type": "Organization", name: site.name },
      publisher: { "@type": "Organization", name: site.name },
    },
  ],
};

useHead({
  script: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
});
</script>

<template>
  <div class="container py-5">
    <NuxtLink class="text-muted" to="/blog">← Back to blog</NuxtLink>

    <h1 class="fw-bold mt-3">{{ post.title }}</h1>
    <p class="text-muted mt-2">{{ post.description }}</p>

    <div class="border rounded-4 p-4 mt-4">
      <p class="mb-0">
        This is a demo article page. The key is the SEO metadata and JSON-LD output in HTML.
      </p>
    </div>

    <div class="alert alert-info mt-4">
      Tip: View page source to verify SSR meta tags and JSON-LD output.
    </div>
  </div>
</template>