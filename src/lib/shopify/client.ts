import type { 
  ShopifyProduct, 
  ShopifyCollection, 
  ShopifyCart,
  Product, 
  ProductVariant,
  Collection,
  Cart,
  CartItem 
} from './types';

import {
  GET_ALL_PRODUCTS,
  GET_PRODUCT_BY_HANDLE,
  GET_ALL_COLLECTIONS,
  GET_COLLECTION_BY_HANDLE,
  CREATE_CART,
  GET_CART,
  ADD_TO_CART,
  UPDATE_CART_LINES,
  REMOVE_FROM_CART,
} from './queries';

// Format price as currency
function formatPrice(amount: string, currencyCode: string): string {
  const num = parseFloat(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(num);
}

// Transform Shopify product to normalized Product
function normalizeProduct(product: ShopifyProduct): Product {
  const firstVariant = product.variants.edges[0]?.node;
  
  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    description: product.description,
    descriptionHtml: product.descriptionHtml,
    availableForSale: product.availableForSale,
    productType: product.productType,
    price: formatPrice(
      product.priceRange.minVariantPrice.amount,
      product.priceRange.minVariantPrice.currencyCode
    ),
    compareAtPrice: firstVariant?.compareAtPrice
      ? formatPrice(firstVariant.compareAtPrice.amount, firstVariant.compareAtPrice.currencyCode)
      : null,
    currencyCode: product.priceRange.minVariantPrice.currencyCode,
    images: product.images.edges.map(edge => edge.node),
    featuredImage: product.featuredImage,
    variants: product.variants.edges.map(edge => normalizeVariant(edge.node)),
    tags: product.tags,
    vendor: product.vendor,
  };
}

// Transform Shopify variant to normalized ProductVariant
function normalizeVariant(variant: ShopifyProduct['variants']['edges'][0]['node']): ProductVariant {
  return {
    id: variant.id,
    title: variant.title,
    availableForSale: variant.availableForSale,
    price: formatPrice(variant.price.amount, variant.price.currencyCode),
    compareAtPrice: variant.compareAtPrice
      ? formatPrice(variant.compareAtPrice.amount, variant.compareAtPrice.currencyCode)
      : null,
    currencyCode: variant.price.currencyCode,
    selectedOptions: variant.selectedOptions,
    image: variant.image,
  };
}

// Transform Shopify collection to normalized Collection
function normalizeCollection(collection: ShopifyCollection): Collection {
  return {
    id: collection.id,
    handle: collection.handle,
    title: collection.title,
    description: collection.description,
    image: collection.image,
    products: collection.products?.edges?.map(edge => normalizeProduct(edge.node)) || [],
  };
}

// Transform Shopify cart to normalized Cart
function normalizeCart(cart: ShopifyCart): Cart {
  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity,
    totalAmount: formatPrice(cart.cost.totalAmount.amount, cart.cost.totalAmount.currencyCode),
    subtotalAmount: formatPrice(cart.cost.subtotalAmount.amount, cart.cost.subtotalAmount.currencyCode),
    currencyCode: cart.cost.totalAmount.currencyCode,
    items: cart.lines.edges.map(edge => ({
      id: edge.node.merchandise.product.id,
      lineId: edge.node.id,
      variantId: edge.node.merchandise.id,
      productId: edge.node.merchandise.product.id,
      handle: edge.node.merchandise.product.handle,
      title: edge.node.merchandise.product.title,
      variantTitle: edge.node.merchandise.title,
      quantity: edge.node.quantity,
      price: formatPrice(edge.node.merchandise.price.amount, edge.node.merchandise.price.currencyCode),
      currencyCode: edge.node.merchandise.price.currencyCode,
      image: edge.node.merchandise.image || edge.node.merchandise.product.featuredImage,
    })),
  };
}

// Shopify client class
export class ShopifyClient {
  private storeDomain: string;
  private accessToken: string;
  private apiVersion: string = '2024-01';

  constructor(storeDomain: string, accessToken: string) {
    // Clean up the store domain
    let cleanDomain = storeDomain.trim().toLowerCase();
    if (!cleanDomain.includes('.myshopify.com')) {
      cleanDomain = `${cleanDomain}.myshopify.com`;
    }
    cleanDomain = cleanDomain.replace(/^https?:\/\//, '');
    
    this.storeDomain = cleanDomain;
    this.accessToken = accessToken;
  }

  private get endpoint(): string {
    return `https://${this.storeDomain}/api/${this.apiVersion}/graphql.json`;
  }

  private async query<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': this.accessToken,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status} ${response.statusText}`);
    }

    const json = await response.json();

    if (json.errors) {
      console.error('Shopify GraphQL errors:', json.errors);
      throw new Error(json.errors[0]?.message || 'Shopify GraphQL error');
    }

    return json.data;
  }

  // Products
  async getAllProducts(first: number = 50): Promise<Product[]> {
    const data = await this.query<{
      products: { edges: { node: ShopifyProduct }[] };
    }>(GET_ALL_PRODUCTS, { first });

    return data.products.edges.map(edge => normalizeProduct(edge.node));
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    const data = await this.query<{ product: ShopifyProduct | null }>(
      GET_PRODUCT_BY_HANDLE,
      { handle }
    );

    return data.product ? normalizeProduct(data.product) : null;
  }

  // Collections
  async getAllCollections(): Promise<Omit<Collection, 'products'>[]> {
    const data = await this.query<{
      collections: { edges: { node: ShopifyCollection }[] };
    }>(GET_ALL_COLLECTIONS);

    return data.collections.edges.map(edge => ({
      id: edge.node.id,
      handle: edge.node.handle,
      title: edge.node.title,
      description: edge.node.description,
      image: edge.node.image,
      products: [],
    }));
  }

  async getCollectionByHandle(handle: string): Promise<Collection | null> {
    const data = await this.query<{ collection: ShopifyCollection | null }>(
      GET_COLLECTION_BY_HANDLE,
      { handle }
    );

    return data.collection ? normalizeCollection(data.collection) : null;
  }

  // Cart
  async createCart(): Promise<Cart> {
    const data = await this.query<{
      cartCreate: { cart: ShopifyCart; userErrors: { message: string }[] };
    }>(CREATE_CART);

    if (data.cartCreate.userErrors.length > 0) {
      throw new Error(data.cartCreate.userErrors[0].message);
    }

    return normalizeCart(data.cartCreate.cart);
  }

  async getCart(cartId: string): Promise<Cart | null> {
    const data = await this.query<{ cart: ShopifyCart | null }>(GET_CART, { cartId });
    return data.cart ? normalizeCart(data.cart) : null;
  }

  async addToCart(cartId: string, variantId: string, quantity: number = 1): Promise<Cart> {
    const data = await this.query<{
      cartLinesAdd: { cart: ShopifyCart; userErrors: { message: string }[] };
    }>(ADD_TO_CART, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    });

    if (data.cartLinesAdd.userErrors.length > 0) {
      throw new Error(data.cartLinesAdd.userErrors[0].message);
    }

    return normalizeCart(data.cartLinesAdd.cart);
  }

  async updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const data = await this.query<{
      cartLinesUpdate: { cart: ShopifyCart; userErrors: { message: string }[] };
    }>(UPDATE_CART_LINES, {
      cartId,
      lines: [{ id: lineId, quantity }],
    });

    if (data.cartLinesUpdate.userErrors.length > 0) {
      throw new Error(data.cartLinesUpdate.userErrors[0].message);
    }

    return normalizeCart(data.cartLinesUpdate.cart);
  }

  async removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
    const data = await this.query<{
      cartLinesRemove: { cart: ShopifyCart; userErrors: { message: string }[] };
    }>(REMOVE_FROM_CART, {
      cartId,
      lineIds,
    });

    if (data.cartLinesRemove.userErrors.length > 0) {
      throw new Error(data.cartLinesRemove.userErrors[0].message);
    }

    return normalizeCart(data.cartLinesRemove.cart);
  }
}
