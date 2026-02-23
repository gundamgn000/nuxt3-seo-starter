# Nuxt 3 Technical SEO Demo (Bootstrap)

This demo showcases:
- SSR pages with per-route metadata (title/description/OG/canonical)
- JSON-LD structured data:
  - Home: Organization + WebSite
  - Blog post: Article + BreadcrumbList
- Redirect rules via `routeRules` (301)

## Pages
- / (Home)
- /features
- /pricing
- /blog
- /blog/[slug]

## Key implementation
- SEO helper: `utils/seo.ts`
- JSON-LD scripts:
  - `pages/index.vue`
  - `pages/blog/[slug].vue`
- Redirect demo: `nuxt.config.ts` (`/old-pricing` → `/pricing`)

## Run
npm install
npm run dev