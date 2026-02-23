<template>
  <main class="container py-4">
    <h1 class="h3 mb-2">Meta Tags Demo</h1>
    <p class="text-muted mb-4">
      This page demonstrates title / description / canonical / robots and language alternates.
    </p>

    <div class="card">
      <div class="card-body">
        <h2 class="h5">What to verify</h2>
        <ol class="mb-0">
          <li>View Page Source / Elements → check &lt;title&gt; and meta description</li>
          <li>Check canonical URL</li>
          <li>Check robots meta</li>
          <li>Optional: hreflang alternates</li>
        </ol>
      </div>
    </div>
  </main>
</template>

<script setup>
useHead({
  title: 'Meta Demo | Nuxt Technical SEO Demo',
  meta: [
    { name: 'description', content: 'Nuxt SEO demo: title, description, canonical, robots, hreflang.' },
    { name: 'robots', content: 'index,follow' }
  ],
  link: [
    { rel: 'canonical', href: 'http://localhost:3000/meta' },
    // future bilingual:
    { rel: 'alternate', href: 'http://localhost:3000/meta', hreflang: 'en' },
    { rel: 'alternate', href: 'http://localhost:3000/zh/meta', hreflang: 'zh-Hant' }
  ]
})
</script>