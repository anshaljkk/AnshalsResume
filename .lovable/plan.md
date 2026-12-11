# Feature and Capability Analysis — Neo-Brutalist Shopify Storefront

Documentation only. No code changes.

## 0. Board docs reconciliation
There is no `docs/plans/` folder (no breadboard, cloudboard, screenboard or storyboard files). This analysis is based only on the live code.

## 1. UI/UX features (only what users can reach)
- Routes: `/` (Home), `/shop`, `/product/:handle`, `/cart`, `/demo` (demo entry), `/demo/live` (auto-connects the demo store), `/reset` (clears saved local state), and a catch-all 404.
- Global overlays: a 3-step onboarding modal (connect Shopify, email opt-in, done) with a step indicator; an email popup that opens after 5s once onboarding is finished; toasts from both Radix Toaster and Sonner.
- Home sections: Hero (H1 "Shopify Storefront" plus a "Try the Demo" button), LogoSection marquee, FeaturedProducts (tries the best-sellers, bestsellers, then frontpage collections, and falls back to the first N products), ProductShowcase ("wear your statement", outlined text), CategoryBanner, Benefits, CustomerReviews, Newsletter, Footer.
- Shop: text search with an empty state and a clear button, plus filter chips for Shopify collections (internal and empty collections are hidden).
- Product detail: image carousel, variant selector, quantity stepper, add to cart, description sanitized with DOMPurify, payment logos (AMEX, Apple Pay, Google Pay, PayPal with pastel styling; Visa and MC in default style), and a "Product not found" state.
- Cart: +/- quantity buttons, removes the line when quantity reaches 0 from 1, trash button, subtotal, and a Checkout button that goes to Shopify's hosted checkout.
- Navigation: desktop folder tabs (Home, Shop, Cart) colored per page, a "pull me" sticker, a fixed mobile nav with hamburger menu and cart badge, an Exit Demo button, and ScrollToTop when the route changes.
- Motion: framer-motion (9 imports) for two-layer curtain page entrances; Tailwind keyframes `marquee` (20s linear), `bounce-subtle` (2s), `wiggle` (0.4s), `float` (3s), accordion open/close (0.2s); brutal shadow lift on hover.
- Forms: Shopify connection (domain plus 32-char hex Storefront token), newsletter, and popup email, all checked with `isValidEmail`.

## 2. Typography
- One font: Space Mono 400/700 from Google Fonts (`display=swap`), set as Tailwind `font-mono` and applied to `body` with `antialiased`.
- h1–h6: `font-bold uppercase tracking-tight`. Display text uses `-webkit-text-stroke` at 2px (foreground) or 3px (background).
- Type sizes are fixed Tailwind values stepped up at each breakpoint. There are no clamp() tokens.

## 3. Color (HSL tokens in `src/index.css`)
- Background: warm off-white `45 30% 96%`. Foreground and primary: near-black `0 0% 5%`.
- Secondary `45 30% 92%`. Muted `45 20% 90%`. Muted text `0 0% 25%`.
- Page accents: Mint `158 64% 82%` (Home), Peach `24 100% 87%` (Shop), Lavender `270 67% 87%`, Lemon `54 100% 85%`.
- Destructive `0 84.2% 60.2%`. There are no success, warning or info tokens.
- A `.dark` palette exists (background `0 0% 8%`), but nothing in the UI switches to it.

## 4. Spacing, radius, shadows
- `--radius: 0px`, so every corner is square. The one exception is the SiteFrame, which uses `rounded-3xl`.
- Borders use `--border-thick: 3px`.
- Hard offset shadows with no blur: `6px 6px 0`, `4px 4px 0` (small), and `8px 8px 0` on hover.
- Container: centered, 2rem padding, 1400px max at 2xl. SiteFrame adds an inset 8px border about 80px from the viewport edge.
- Overlays: a fixed CRT scanline pattern over an SVG grain texture.

## 5. Responsive
- Default Tailwind breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1400 container.
- On small screens the folder tabs are replaced by MobileNav. Playwright confirmed no horizontal overflow at 375px and 768px on /, /shop, /product and /cart.

## 6. Performance
- TanStack Query caches Shopify requests. The app shows loading and skeleton states while data loads.
- Product images come from the Shopify CDN. Demo and local images are imported through Vite. There is no `loading="lazy"` anywhere and no srcset handling.

## 7. Accessibility
- Radix primitives provide focus traps and ARIA for dialogs, accordions and toasts.
- Custom components have few ARIA labels: only one `aria-` attribute in the layout, section and page files (MobileNav).
- Pages use semantic `nav`, `section`, `footer` and `h1`–`h3`.

## 8. SEO
- `index.html` has: title "Shopify Storefront", the long description, og:type/title/description/image (GCS webp)/site_name "Lovable", and twitter:card `summary_large_image` with title, description and image.
- Missing: JSON-LD, sitemap, per-route meta tags. `robots.txt` is the default.

## 9. Content
- Content types: Shopify products (with variants and images) and collections.
- Discovery: collection filters, search, featured products, and the category banner. There is no sorting control and no related-products section.

## 10. Theming
- Accent color changes per page. There is no dark mode toggle. `next-themes` is only used inside the Sonner wrapper.

## 11. Integrations and Lovable Cloud
- Shopify Storefront API (GraphQL) through `src/lib/shopify` (client, queries, types). Cart API with checkout on Shopify's hosted page.
- Demo mode: `src/lib/demo` (demoClient, demoMode, seed) plus a live connection to `hydrogen-preview.myshopify.com`.
- Credentials, onboarding state and cart ID are stored in localStorage.
- Zapier webhook (secret `ZAPIER_WEBHOOK_URL`) receives email signups.
- Lovable Cloud: used only for two Edge Functions.
  - `validate-shopify`: accepts only `*.myshopify.com` domains and 32-char hex tokens, caps the body at 2KB, times out after 10s, and never echoes upstream errors.
  - `submit-email`: validates the email, sets the timestamp on the server, and forwards to Zapier.
- Not used: database tables, RLS, Auth, Storage, Realtime. No analytics.

## 12. Developer experience
- TypeScript, ESLint (`npm run lint`), `tsgo` typecheck. Prettier is not configured.
- DEV Reset and DEV Skip buttons appear only when `import.meta.env.DEV` is true. The `/reset` route clears saved state.

## 13. Suggested name
- Template Name: "Brutalshop - Neo-Brutalist Shopify Storefront with Pastel Accents"
- Slug: `brutalshop-neo-brutalist-shopify-storefront-with-pastel-accents`

## 14. Technology stack
- Base: React 18.3, TypeScript, Vite, Tailwind CSS 3 plus tailwindcss-animate, shadcn/ui (Radix), react-router-dom 6.30.
- State and data: @tanstack/react-query 5.83 and React Context (ShopifyContext, OnboardingContext). No Zustand, Jotai or Redux.
- UI in use: framer-motion 12, embla-carousel-react 8.6 (product gallery), lucide-react (icons), sonner, dompurify 3.4.
- Installed but not used by any shipped feature: recharts, date-fns, react-day-picker, cmdk, vaul, input-otp, react-resizable-panels, and most Radix packages (only referenced from unused `components/ui` files). react-hook-form, @hookform/resolvers and zod are only imported inside the unused shadcn `form.tsx`; the real forms use plain state and validation.
- Backend: @supabase/supabase-js 2.93, used only to call Edge Functions.
