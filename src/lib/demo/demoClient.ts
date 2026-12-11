// In-memory demo storefront client. Mirrors the public surface of ShopifyClient
// but serves the static demo catalog and a local cart — no network, no Shopify.
import type { Product, Collection, Cart, CartItem } from "@/lib/shopify/types";
import { DEMO_PRODUCTS, DEMO_COLLECTIONS, findDemoProduct, findDemoVariant } from "./seed";

const CURRENCY = "USD";
const money = (n: number) => `$${n.toFixed(2)}`;
const toNumber = (formatted: string) => parseFloat(formatted.replace(/[^0-9.]/g, "")) || 0;

interface DemoLine {
  lineId: string;
  variantId: string;
  quantity: number;
}

const DEMO_CART_KEY = "demo_cart_lines";

export class DemoClient {
  readonly isDemo = true;
  private lines: DemoLine[] = [];
  private cartId = "demo-cart";

  constructor() {
    this.lines = this.load();
  }

  private load(): DemoLine[] {
    try {
      const raw = localStorage.getItem(DEMO_CART_KEY);
      return raw ? (JSON.parse(raw) as DemoLine[]) : [];
    } catch {
      return [];
    }
  }

  private save() {
    try {
      localStorage.setItem(DEMO_CART_KEY, JSON.stringify(this.lines));
    } catch {
      /* ignore */
    }
  }

  // ---- Products ----
  async getAllProducts(_first = 50): Promise<Product[]> {
    return DEMO_PRODUCTS;
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    return findDemoProduct(handle);
  }

  // ---- Collections ----
  async getAllCollections(): Promise<Omit<Collection, "products">[]> {
    return DEMO_COLLECTIONS.map(({ products: _products, ...rest }) => rest);
  }

  async getCollectionByHandle(handle: string): Promise<Collection | null> {
    return DEMO_COLLECTIONS.find((c) => c.handle === handle) ?? null;
  }

  // ---- Cart ----
  async createCart(): Promise<Cart> {
    this.lines = [];
    this.save();
    return this.buildCart();
  }

  async getCart(_cartId: string): Promise<Cart | null> {
    return this.buildCart();
  }

  async addToCart(_cartId: string, variantId: string, quantity = 1): Promise<Cart> {
    const existing = this.lines.find((l) => l.variantId === variantId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.lines.push({ lineId: `demo-line-${variantId}`, variantId, quantity });
    }
    this.save();
    return this.buildCart();
  }

  async updateCartLine(_cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const line = this.lines.find((l) => l.lineId === lineId);
    if (line) {
      if (quantity <= 0) {
        this.lines = this.lines.filter((l) => l.lineId !== lineId);
      } else {
        line.quantity = quantity;
      }
    }
    this.save();
    return this.buildCart();
  }

  async removeFromCart(_cartId: string, lineIds: string[]): Promise<Cart> {
    this.lines = this.lines.filter((l) => !lineIds.includes(l.lineId));
    this.save();
    return this.buildCart();
  }

  // ---- internal ----
  private buildCart(): Cart {
    const items: CartItem[] = [];
    let subtotal = 0;
    let totalQuantity = 0;

    for (const line of this.lines) {
      const found = findDemoVariant(line.variantId);
      if (!found) continue;
      const { product, variant } = found;
      const unit = toNumber(variant.price);
      subtotal += unit * line.quantity;
      totalQuantity += line.quantity;
      items.push({
        id: product.id,
        lineId: line.lineId,
        variantId: variant.id,
        productId: product.id,
        handle: product.handle,
        title: product.title,
        variantTitle: variant.title,
        quantity: line.quantity,
        price: money(unit),
        currencyCode: CURRENCY,
        image: product.featuredImage,
      });
    }

    return {
      id: this.cartId,
      checkoutUrl: "", // demo — checkout is handled/disabled in ShopifyContext
      totalQuantity,
      totalAmount: money(subtotal),
      subtotalAmount: money(subtotal),
      currencyCode: CURRENCY,
      items,
    };
  }
}
