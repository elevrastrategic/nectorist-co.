# Nectorist & co. website

The website for Nectorist & co.: raw, naturally flavoured honey in **Ber**, **Mustard** and **Mixed (Rajasthan Multiflora)**, each in 250 g, 500 g and 1 kg jars.

Built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**, styled with CSS Modules and design tokens.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain in production (used for metadata, sitemap and robots).

## Themes

Three switchable themes live in the header: **Honey pop** (default), **Berry bloom** and **Midnight nectar**. The choice is saved in the visitor's browser and applied before first paint.

- Theme list: `src/features/theme/themes.ts`
- Colour tokens per theme: `src/app/globals.css` (`[data-theme="..."]` blocks)

To add a theme, add an entry to `themes.ts` and a matching token block in `globals.css`. Components only use tokens (`var(--primary)`, `var(--tint-ber)` and so on), so nothing else changes.

## Architecture

```
src/
  app/                  Routes only: layout, home, /honey/[slug], sitemap, robots, 404
  config/site.ts        Site name, description, URL and navigation
  types/                Domain types (Product, JarSize)
  data/                 Content as data: products and page copy
  lib/                  Small framework-free helpers
  components/
    ui/                 Reusable, presentational building blocks (Button, Section, Chip)
    layout/             Header, Footer, Logo, ThemeSwitcher
  features/             Feature modules, each owning its components, state and styles
    theme/              Theme registry, provider and no-flash init script
    products/           Product card, grid, detail page, size picker
    order/              Order form, context, validation, server action, order service
    home/               Home page sections
```

Principles followed:

- **Separation of concerns.** Routes compose features; features own their UI and logic; content lives in `src/data`, not in components.
- **Server first.** Pages and sections are React Server Components, prerendered to static HTML. Only interactive pieces (`"use client"`) ship JavaScript: header menu, theme switcher, size pickers and the order form.
- **Single source of truth.** Products are defined once in `src/data/products.ts` and drive the shop grid, detail pages, order form options, footer links and sitemap.
- **Dependency inversion for orders.** The order form validates input and hands it to an `OrderService` interface (`src/features/order/order-service.ts`). Swap in email, WhatsApp, a sheet or a shop platform there without touching the UI.
- **Design tokens.** All colour comes from theme variables, so themes are pure configuration.
- **Accessible by default.** Native radios for sizes, labelled controls, visible focus, `aria-live` status messages and reduced-motion support.
- **Static and SEO-ready.** Product pages are statically generated with per-page metadata, plus `sitemap.xml` and `robots.txt`.

## Before launch

- **Connect orders.** The default `OrderService` doesn't send enquiries anywhere and tells visitors that online ordering opens soon. Implement `getOrderService()` with your chosen channel.
- **Add prices** to `src/data/products.ts` (and show them in `ProductCard`) once they're decided.
- **Product images.** `public/images/ber.jpg`, `mustard.jpg` and `mixed.jpg` are AI-generated, low-resolution placeholders. Replace them with real photos of each jar (square, 1200 px or larger).

## Deploying (GitHub Pages)

The site is a static export (`output: "export"`), so it can be hosted for free on GitHub Pages.

`.github/workflows/deploy-pages.yml` builds and deploys automatically on every push to `main`. It sets the base path and site URL from the Pages configuration.

One-time setup in the repository's **Settings → Pages**: set **Source** to **GitHub Actions**. On GitHub's free plan, Pages only works for public repositories.

To preview the static build locally:

```bash
npm run build      # outputs to ./out
npx serve out
```

Because the site is static, the order form runs in the browser. Plug a form service or email API into `src/features/order/order-service.ts`.
