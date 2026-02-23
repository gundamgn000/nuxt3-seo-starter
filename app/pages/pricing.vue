<script setup lang="ts">
import { seoHead } from "@/utils/seo";

useHead(seoHead({
  title: "Pricing",
  description: "Pricing page demo. Includes canonical and social metadata for shareability and SEO.",
  path: "/pricing",
}));
</script>

<template>
  <div class="container py-5">
    <h1 class="fw-bold">Pricing</h1>
    <p class="text-muted">Simple tiers for demo purposes.</p>

    <div class="row g-3 mt-4">
      <div class="col-md-4">
        <div class="border rounded-4 p-4 h-100">
          <div class="fw-semibold">Starter</div>
          <div class="display-6 fw-bold mt-2">$0</div>
          <ul class="mt-3 text-muted">
            <li>Basic pages</li>
            <li>SEO template</li>
          </ul>
        </div>
      </div>
      <div class="col-md-4">
        <div class="border rounded-4 p-4 h-100">
          <div class="fw-semibold">Pro</div>
          <div class="display-6 fw-bold mt-2">$49</div>
          <ul class="mt-3 text-muted">
            <li>Blog + structured data</li>
            <li>Redirect plan</li>
          </ul>
        </div>
      </div>
      <div class="col-md-4">
        <div class="border rounded-4 p-4 h-100">
          <div class="fw-semibold">Enterprise</div>
          <div class="display-6 fw-bold mt-2">Custom</div>
          <ul class="mt-3 text-muted">
            <li>Technical SEO partnership</li>
            <li>Performance budget</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="alert alert-secondary mt-4">
      Redirect demo: try <code>/old-pricing</code> → it will 301 to <code>/pricing</code>.
    </div>
  </div>
</template>