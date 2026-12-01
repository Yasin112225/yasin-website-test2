# YASIN — Cinematic Corporate & Commerce Frontend

A complete, bilingual (English / Persian) frontend for YASIN, a fictional independent
technology company. Built as a production-quality React application: an oversized
cinematic homepage, a working storefront with a client-side cart, four digital-platform
pages, an editorial section, corporate and legal pages.

> **Demonstration build.** YASIN, its products, articles, team structure and figures are
> fictional. There is no backend, no authentication and no payment provider. Cart data
> lives in `localStorage`; checkout is intentionally disabled.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3.4 with design tokens in `tailwind.config.js` and `src/styles/index.css` |
| Routing | React Router 6 (locale-prefixed routes) |
| Interface motion | Motion / Framer Motion |
| Cinematic scroll | GSAP + ScrollTrigger (parallax, hero choreography) |
| Icons | Lucide React |
| 3D | Custom canvas particle field (no WebGL dependency) |

## Run

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build
```

Node 18+ is recommended.

## Routes

Routes are prefixed with the active locale, so every page has a shareable address in
both languages and the correct `lang` / `dir` attributes are set by the route.

| Path | Page |
| --- | --- |
| `/en`, `/fa` | Homepage |
| `/:lang/products` | Catalog with search, filters, sorting |
| `/:lang/products/:slug` | Product detail |
| `/:lang/platforms`, `/:lang/platforms/:slug` | Digital platforms and detail template |
| `/:lang/insights`, `/:lang/insights/:slug` | Journal and article |
| `/:lang/services`, `/:lang/services/:slug` | Services and detail |
| `/:lang/about`, `/vision`, `/mission`, `/team`, `/careers` | Company |
| `/:lang/contact`, `/cooperation`, `/faq` | Contact, business inquiry, FAQ |
| `/:lang/cart`, `/:lang/checkout` | Cart and checkout prototype |
| `/:lang/privacy`, `/:lang/terms` | Legal |

Unknown paths render a designed 404 inside the localized layout.

## Architecture

```
src/
  animations/      GSAP setup, reveals, parallax, magnetic, canvas hero, cursor
  components/
    common/        Button, SectionHeader, Badge, Accordion, states, quantity stepper…
    layout/        Header, Footer
    navigation/    LanguageSwitcher, MobileMenu
    products/      ProductCard, CartDrawer
    platforms/     PlatformRow, PlatformScreens (hand-built UI mockups)
    news/          ArticleCard
    forms/         ContactForm, NewsletterForm
  contexts/        CartContext (reducer + persistence)
  data/            Bilingual mock content (products, platforms, articles, services,
                   site, home, company)
  hooks/           useApiResource, useDocumentMeta, useMediaQuery, useBodyScrollLock
  i18n/            UI dictionary + LanguageProvider
  layouts/         MainLayout
  lib/             Utilities (locale paths, formatting, price/date)
  pages/           Home (10 sections), Products, Platforms, News, Services,
                   About, Contact, Legal, Cart
  routes/          AppRoutes (lazy routes, locale gate, scroll management)
  services/        API integration layer + mock adapters
  styles/          Design tokens, base styles, editorial/legal prose
```

### Bilingual and RTL

- Language is part of the URL (`/en/...`, `/fa/...`); the language switcher maps the
  current path to the other locale and preserves query/hash.
- `LanguageProvider` sets `<html lang>` and `dir`, swaps the font stack to Vazirmatn,
  and persists the preference to `localStorage` (`yasin.lang`).
- Layout uses logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`), and
  Tailwind's `rtl:` variants for icon direction. Persian typography has its own scale,
  tracking and line-height — it is not Latin type mirrored.
- All UI strings live in `src/i18n/dictionary.js`; all content is stored as
  `{ en, fa }` objects alongside its entity.

### Backend integration

`src/services/api.js` is the only module that knows where data comes from.

- Set `VITE_USE_MOCK=false` and `VITE_API_BASE_URL=https://api.example.com` to switch
  from mock data to the planned Django REST Framework endpoints (documented at the top
  of the file).
- Components consume entity shapes through `useApiResource`, which handles loading,
  cancellation, 404 and error states.
- Forms call `contactApi`; in mock mode they deliberately report that nothing was
  transmitted.
- `orderApi.create()` explicitly fails with `payment_provider_not_configured`. No order
  is ever simulated as successful.

## Motion & performance

- Hero: GSAP masked line reveal, canvas particle field with pointer parallax, atmospheric
  gradients, animated marquee and scroll cue.
- Scroll: Framer Motion reveals, GSAP scrubbed parallax, sticky storytelling column,
  animated counters, scroll progress.
- Interaction: hover reveals on product cards and platform rows, magnetic primary
  actions, custom cursor ring on fine pointers, cart drawer and mobile menu transitions,
  page fade.
- `prefers-reduced-motion` removes/instantly completes animation across GSAP, Framer
  Motion, the canvas field and CSS.
- Images are lazy-loaded (except the hero), sized, and `decoding="async"`; the canvas
  caps DPR at 2 and pauses when off-screen or hidden; routes below the fold are lazy.
- Semantic landmarks, skip link, focus-visible rings, keyboard-operable accordion,
  drawer/menu Escape handling, ARIA on filters and live regions.

## Mock-only / not implemented

- Payments, order creation, tax, shipping calculation, accounts, authentication.
- Contact, cooperation and newsletter submissions (validated locally, not transmitted).
- Search, filters and sorting run in the browser against mock data.
- Platform screenshots are hand-built UI mockups with demonstration data.
- Team is represented by practice areas, not invented individuals; open roles are
  demonstration listings; external platform links are placeholders.
- Statistics are clearly labelled demonstration figures.
- Fonts load from Google Fonts; self-host them for a production deployment.
- The `:lang` routes assume the server rewrites unknown paths to `index.html`
  (automatic in `vite dev` / `vite preview`, needs configuration elsewhere).

## Quality checks performed

- `npm run build` completes without errors (route-level code splitting, no warnings).
- 33 route views across both locales were rendered in headless Chromium with an empty
  console: no errors, warnings, broken images or horizontal overflow, and exactly one
  `h1` per page. 404 and both empty-cart states are covered.
- Cart: add-to-cart from a product page persists to `localStorage`, rehydrates on a new
  page load, opens the drawer with the correct count, and appears on `/cart` and
  `/checkout`. Checkout's order button is disabled with an explanation.
- Catalog: type filter reduced 9 products to 4; search for “Halo” returned 1.
- Language: switching from `/en/about` to `/fa/about` set `lang=fa`, `dir=rtl`, the
  Vazirmatn stack and persisted `yasin.lang`.
- Contact form validation produced the expected three inline errors; no data is sent.
- Visual review at 1440×1000 and 390×844 in both directions (hero, catalog, product,
  cart drawer, platform, journal, services, mobile menu).
- Not tested: cross-browser (Safari/Firefox), full screen-reader passes, and the
  in-app preview panel, which would not attach in this environment.
