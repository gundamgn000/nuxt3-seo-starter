<script setup lang="ts">
import { seoHead } from "@/utils/seo"

useHead(
  seoHead({
    title: "Meta demo",
    description: "Meta title/description/canonical demo page.",
    path: "/seo/meta",
  })
)
</script>

<template>
  <div class="container py-5">
    <h1 class="display-6 fw-bold mb-3">/seo/meta</h1>
    <p class="text-muted">
      這頁主要示範：title / description / canonical。
    </p>

    <ul class="list-group">
      <li class="list-group-item">用 DevTools 看 &lt;head&gt; 的 title / meta / link canonical</li>
    </ul>
  </div>
</template>