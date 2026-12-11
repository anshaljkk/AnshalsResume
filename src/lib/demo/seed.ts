// Static demo catalog — realistic t-shirt data for the offline demo store.
// Photography: Shopify Burst "T-Shirt Business Starter Pack" (CC0 / royalty-free,
// free for commercial use, no attribution required). Product copy is fictional.
import type { Product, Collection, ProductVariant, ShopifyImage } from "@/lib/shopify/types";

import cobalt from "@/assets/products/demo/cobalt-tee.jpg";
import violet from "@/assets/products/demo/violet-tee.jpg";
import forest from "@/assets/products/demo/forest-tee.jpg";
import heather from "@/assets/products/demo/heather-tee.jpg";
import crimson from "@/assets/products/demo/crimson-tee.jpg";
import teal from "@/assets/products/demo/teal-tee.jpg";
import sky from "@/assets/products/demo/sky-tee.jpg";
import sage from "@/assets/products/demo/sage-tee.jpg";
import lifestyleFolded from "@/assets/products/demo/lifestyle-folded.jpg";
import lifestyleStack from "@/assets/products/demo/lifestyle-stack.jpg";
import lifestyleRack from "@/assets/products/demo/lifestyle-rack.jpg";

const CURRENCY = "USD";
const SIZES = ["XS", "S", "M", "L", "XL"];

const money = (n: number) => `$${n.toFixed(2)}`;
const img = (url: string, altText: string): ShopifyImage => ({
  url,
  altText,
  width: 1400,
  height: 1400,
});

interface SeedInput {
  handle: string;
  title: string;
  price: number;
  compareAt?: number;
  image: string;
  secondImage?: string;
  description: string;
  tags: string[];
  soldOut?: boolean;
}

function makeProduct(input: SeedInput): Product {
  const featured = img(input.image, input.title);
  const images = input.secondImage
    ? [featured, img(input.secondImage, `${input.title} — worn`)]
    : [featured];

  const variants: ProductVariant[] = SIZES.map((size) => ({
    id: `demo-var-${input.handle}-${size.toLowerCase()}`,
    title: size,
    availableForSale: !input.soldOut,
    price: money(input.price),
    compareAtPrice: input.compareAt ? money(input.compareAt) : null,
    currencyCode: CURRENCY,
    selectedOptions: [{ name: "Size", value: size }],
    image: featured,
  }));

  return {
    id: `demo-prod-${input.handle}`,
    handle: input.handle,
    title: input.title,
    description: input.description,
    descriptionHtml: `<p>${input.description}</p><ul><li>Midweight 100% ring-spun cotton</li><li>Pre-shrunk, garment-dyed</li><li>Ribbed crew neck, side-seamed</li></ul>`,
    availableForSale: !input.soldOut,
    productType: "T-Shirt",
    price: money(input.price),
    compareAtPrice: input.compareAt ? money(input.compareAt) : null,
    currencyCode: CURRENCY,
    images,
    featuredImage: featured,
    variants,
    tags: input.tags,
    vendor: "Neo Basics",
  };
}

export const DEMO_PRODUCTS: Product[] = [
  makeProduct({
    handle: "cobalt-classic-tee",
    title: "Cobalt Classic Tee",
    price: 32,
    image: cobalt,
    secondImage: lifestyleFolded,
    description:
      "A deep cobalt crew that anchors any outfit. Cut for an easy, everyday fit that holds its shape wash after wash.",
    tags: ["classics", "blue", "unisex"],
  }),
  makeProduct({
    handle: "violet-haze-tee",
    title: "Violet Haze Tee",
    price: 30,
    image: violet,
    secondImage: lifestyleStack,
    description:
      "A bold violet statement piece. Saturated garment dye that stays vivid, with a soft hand-feel from day one.",
    tags: ["brights", "purple", "unisex"],
  }),
  makeProduct({
    handle: "forest-crew-tee",
    title: "Forest Crew Tee",
    price: 28,
    image: forest,
    secondImage: lifestyleRack,
    description:
      "A grounded forest green built for layering. Midweight cotton that works solo or under an open shirt.",
    tags: ["brights", "green", "unisex"],
  }),
  makeProduct({
    handle: "heather-grey-tee",
    title: "Heather Grey Tee",
    price: 24,
    image: heather,
    secondImage: lifestyleFolded,
    description:
      "The wardrobe staple. A versatile heather grey that pairs with everything and never quits.",
    tags: ["classics", "grey", "unisex", "essentials"],
  }),
  makeProduct({
    handle: "crimson-heavy-tee",
    title: "Crimson Heavy Tee",
    price: 32,
    compareAt: 40,
    image: crimson,
    secondImage: lifestyleStack,
    description:
      "A heavyweight crimson tee with structure and drape. Bold color, boxy modern cut.",
    tags: ["brights", "red", "unisex", "heavyweight"],
  }),
  makeProduct({
    handle: "teal-wave-tee",
    title: "Teal Wave Tee",
    price: 34,
    image: teal,
    secondImage: lifestyleRack,
    description:
      "A rich teal with just enough green. A quiet standout for the rotation.",
    tags: ["brights", "teal", "unisex"],
  }),
  makeProduct({
    handle: "sky-blue-tee",
    title: "Sky Blue Tee",
    price: 28,
    image: sky,
    secondImage: lifestyleFolded,
    description:
      "A light, airy sky blue for warmer days. Breathable cotton with a relaxed drape.",
    tags: ["classics", "blue", "unisex"],
  }),
  makeProduct({
    handle: "sage-soft-tee",
    title: "Sage Soft Tee",
    price: 26,
    image: sage,
    secondImage: lifestyleStack,
    description:
      "A muted sage that reads calm and considered. Understated color, everyday comfort.",
    tags: ["brights", "green", "unisex"],
  }),
];

const byHandle = (handles: string[]) =>
  handles
    .map((h) => DEMO_PRODUCTS.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p));

export const DEMO_COLLECTIONS: Collection[] = [
  {
    id: "demo-col-best-sellers",
    handle: "best-sellers",
    title: "Best Sellers",
    description: "The tees everyone's reaching for.",
    image: { url: lifestyleStack, altText: "Best sellers", width: 1400, height: 1400 },
    products: byHandle([
      "cobalt-classic-tee",
      "violet-haze-tee",
      "crimson-heavy-tee",
      "teal-wave-tee",
      "sky-blue-tee",
      "forest-crew-tee",
    ]),
  },
  {
    id: "demo-col-classics",
    handle: "classics",
    title: "Classics",
    description: "Everyday essentials in dependable colors.",
    image: { url: lifestyleFolded, altText: "Classics", width: 1400, height: 1400 },
    products: byHandle([
      "heather-grey-tee",
      "sky-blue-tee",
      "cobalt-classic-tee",
      "sage-soft-tee",
    ]),
  },
  {
    id: "demo-col-brights",
    handle: "brights",
    title: "Brights",
    description: "Saturated color for a bolder rotation.",
    image: { url: lifestyleRack, altText: "Brights", width: 1400, height: 1400 },
    products: byHandle([
      "violet-haze-tee",
      "crimson-heavy-tee",
      "teal-wave-tee",
      "forest-crew-tee",
      "sage-soft-tee",
    ]),
  },
];

export function findDemoProduct(handle: string): Product | null {
  return DEMO_PRODUCTS.find((p) => p.handle === handle) ?? null;
}

export function findDemoVariant(
  variantId: string
): { product: Product; variant: ProductVariant } | null {
  for (const product of DEMO_PRODUCTS) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return null;
}
