<script setup lang="ts">
import { seoHead } from "@/utils/seo";

useHead(seoHead({
  title: "Blog",
  description: "Blog listing demo using SSR and clean internal linking.",
  path: "/blog",
}));

const { data: posts } = await useFetch("/api/posts");
</script>

<template>
  <div class="container py-5">
    <h1 class="fw-bold">Blog</h1>
    <p class="text-muted">Demo posts with SSR and internal linking.</p>

    <div class="row g-3 mt-4">
      <div v-for="p in posts" :key="p.slug" class="col-md-6">
        <div class="border rounded-4 p-4 h-100">
          <div class="small text-muted">{{ p.date }}</div>
          <NuxtLink class="h5 d-block mt-2" :to="`/blog/${p.slug}`">{{ p.title }}</NuxtLink>
          <div class="text-muted mt-2">{{ p.description }}</div>
        </div>
      </div>
    </div>
  </div>
</template>