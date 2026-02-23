<script setup lang="ts">
import { seoHead } from "@/utils/seo";

useHead(seoHead({
  title: "Features",
  description: "Feature page demo for technical SEO: SSR rendering and clean information architecture.",
  path: "/features",
}));
</script>

<template>
  <div class="container py-5">
    <h1 class="fw-bold">Features</h1>
    <p class="text-muted col-lg-8">
      Clean page structure helps both users and crawlers. This page is intentionally content-forward.
    </p>

    <div class="row g-3 mt-4">
      <div class="col-md-6">
        <div class="border rounded-4 p-4 h-100">
          <div class="fw-semibold">SSR-friendly routing</div>
          <div class="text-muted mt-2">Pages render with metadata on first response.</div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="border rounded-4 p-4 h-100">
          <div class="fw-semibold">SEO checklist ready</div>
          <div class="text-muted mt-2">Canonical, OG tags, and JSON-LD patterns included.</div>
        </div>
      </div>
    </div>
  </div>
</template>