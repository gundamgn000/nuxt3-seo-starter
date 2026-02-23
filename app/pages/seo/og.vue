<script setup lang="ts">
import { seoHead } from "@/utils/seo"

useHead(
  seoHead({
    title: "Open Graph demo",
    description: "OG tags demo page (og:title, og:description, og:image).",
    path: "/seo/og",
    image: "/og/demo.png",
  })
)
</script>

<template>
  <div class="container py-5">
    <h1 class="display-6 fw-bold mb-3">/seo/og</h1>
    <p class="text-muted">
      這頁示範 Open Graph。請到 DevTools → Elements → &lt;head&gt; 搜尋
      <code>og:</code>。
    </p>

    <div class="alert alert-info">
      想看「分享預覽」：本機 localhost 很多工具抓不到，部署到公開網址後再用 FB / Line / Slack 的 preview debugger 測。
    </div>
  </div>
</template>