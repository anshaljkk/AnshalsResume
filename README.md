# Shopify Storefront — neo-brutalist template

A bold, neo-brutalist Shopify storefront (Space Mono, hard shadows, pastel accents,
animated page wipes) built with React, Vite, Tailwind and the Shopify Storefront API.
Products, collections, cart and checkout come live from your store.

## Three ways in

1. **Connect a store** — open the app and enter your `*.myshopify.com` domain and a
   32-character Storefront API access token in the onboarding screen.
2. **`/demo`** — an offline demo with 8 sample tees and a local cart. Checkout is
   disabled. Use "Exit demo" to leave.
3. **`/demo/live`** — connects to Shopify's public Hydrogen preview store
   (`/demo/live?to=/shop` jumps straight to the shop).

Visit `/reset` to clear all local state.

## Wiring the email forms

The pop-up and the "Join the Club" form both call `subscribeEmail()` in
`src/lib/subscribeEmail.ts`. The template ships without a mailing list, so it tells
shoppers their email was **not** saved. To collect emails, replace the
`not-connected` branch with one of:

- **Shopify Customer API** — call the Storefront `customerCreate` mutation with
  `acceptsMarketing: true` so subscribers land in Shopify Customers.
- **Lovable Cloud** — insert into a `subscribers` table (or call a backend function)
  and return `status: "subscribed"`.

## Develop

```sh
npm install
npm run dev
```
