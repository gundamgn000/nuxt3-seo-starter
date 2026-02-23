<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand fw-semibold" href="/">Nuxt Technical SEO Demo</a>
        <div class="ms-auto d-flex gap-2">
          <NuxtLink class="btn btn-outline-light btn-sm" to="/seo/meta">Meta</NuxtLink>
          <NuxtLink class="btn btn-outline-light btn-sm" to="/seo/jsonld">JSON-LD</NuxtLink>
          <NuxtLink class="btn btn-outline-light btn-sm" to="/seo/og">OG</NuxtLink>
        </div>
      </div>
    </nav>

    <main class="container py-4">
      <slot />
    </main>

    <footer class="border-top py-3">
      <div class="container small text-muted">
        Built with Nuxt 3 + Bootstrap. Focus: Technical SEO (Meta, OG, JSON-LD).
      </div>
    </footer>
  </div>
</template>