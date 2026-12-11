import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { ShopifyClient } from "@/lib/shopify/client";
import { DemoClient } from "@/lib/demo/demoClient";
import type { Product, Collection, Cart } from "@/lib/shopify/types";
import { toast } from "@/hooks/use-toast";

interface ShopifyCredentials {
  storeDomain: string;
  accessToken: string;
}

interface ShopifyContextType {
  // Connection status
  isConnected: boolean;
  isLoading: boolean;
  isDemo: boolean;
  error: string | null;

  // Client
  client: ShopifyClient | DemoClient | null;

  // Connect/disconnect
  connect: (storeDomain: string, accessToken: string) => void;
  enterDemo: () => void;
  disconnect: () => void;

  // Products
  products: Product[];
  loadingProducts: boolean;
  fetchProducts: () => Promise<void>;
  getProductByHandle: (handle: string) => Promise<Product | null>;

  // Collections
  collections: Omit<Collection, 'products'>[];
  loadingCollections: boolean;
  fetchCollections: () => Promise<void>;
  getCollectionProducts: (handle: string) => Promise<Product[]>;

  // Cart
  cart: Cart | null;
  loadingCart: boolean;
  addToCart: (variantId: string, quantity?: number) => Promise<void>;
  updateCartItem: (lineId: string, quantity: number) => Promise<void>;
  removeFromCart: (lineId: string) => Promise<void>;
  goToCheckout: () => void;
  totalItems: number;
}

const ShopifyContext = createContext<ShopifyContextType | undefined>(undefined);

const SHOPIFY_CREDENTIALS_KEY = "shopify_credentials";
const SHOPIFY_CART_ID_KEY = "shopify_cart_id";
const SHOPIFY_DEMO_KEY = "shopify_demo_mode";

export function ShopifyProvider({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<ShopifyClient | DemoClient | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Products
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Collections
  const [collections, setCollections] = useState<Omit<Collection, 'products'>[]>([]);
  const [loadingCollections, setLoadingCollections] = useState(false);

  // Cart
  const [cart, setCart] = useState<Cart | null>(null);
  const [loadingCart, setLoadingCart] = useState(false);

  // Connect to Shopify with credentials
  const connect = useCallback((storeDomain: string, accessToken: string) => {
    const credentials: ShopifyCredentials = { storeDomain, accessToken };
    localStorage.setItem(SHOPIFY_CREDENTIALS_KEY, JSON.stringify(credentials));
    // Leaving the offline demo: drop its flag and its local cart id.
    if (localStorage.getItem(SHOPIFY_DEMO_KEY) === "true") {
      localStorage.removeItem(SHOPIFY_CART_ID_KEY);
    }
    localStorage.removeItem(SHOPIFY_DEMO_KEY);
    setIsDemo(false);
    setCart(null);
    setProducts([]);
    setCollections([]);
    const shopifyClient = new ShopifyClient(storeDomain, accessToken);
    setClient(shopifyClient);
    setIsConnected(true);
    setError(null);
  }, []);

  // Enter offline demo mode (static catalog, local cart — no Shopify connection)
  const enterDemo = useCallback(() => {
    localStorage.setItem(SHOPIFY_DEMO_KEY, "true");
    localStorage.removeItem(SHOPIFY_CREDENTIALS_KEY);
    localStorage.removeItem(SHOPIFY_CART_ID_KEY);
    setClient(new DemoClient());
    setIsDemo(true);
    setIsConnected(true);
    setError(null);
  }, []);

  // Disconnect from Shopify
  const disconnect = useCallback(() => {
    localStorage.removeItem(SHOPIFY_CREDENTIALS_KEY);
    localStorage.removeItem(SHOPIFY_CART_ID_KEY);
    localStorage.removeItem(SHOPIFY_DEMO_KEY);
    setClient(null);
    setIsConnected(false);
    setIsDemo(false);
    setCart(null);
    setProducts([]);
    setCollections([]);
  }, []);

  // Initialize client from stored credentials (or demo flag) on mount
  useEffect(() => {
    if (localStorage.getItem(SHOPIFY_DEMO_KEY) === "true") {
      setClient(new DemoClient());
      setIsDemo(true);
      setIsConnected(true);
      setIsLoading(false);
      return;
    }
    const stored = localStorage.getItem(SHOPIFY_CREDENTIALS_KEY);
    if (stored) {
      try {
        const credentials: ShopifyCredentials = JSON.parse(stored);
        const shopifyClient = new ShopifyClient(credentials.storeDomain, credentials.accessToken);
        setClient(shopifyClient);
        setIsConnected(true);
      } catch (e) {
        console.error("Failed to parse stored Shopify credentials:", e);
      }
    }
    setIsLoading(false);
  }, []);

  // Initialize or restore cart
  useEffect(() => {
    if (!client) return;

    const initCart = async () => {
      setLoadingCart(true);
      try {
        const storedCartId = localStorage.getItem(SHOPIFY_CART_ID_KEY);
        
        if (storedCartId) {
          const existingCart = await client.getCart(storedCartId);
          if (existingCart) {
            setCart(existingCart);
            setLoadingCart(false);
            return;
          }
        }

        // Create new cart
        const newCart = await client.createCart();
        localStorage.setItem(SHOPIFY_CART_ID_KEY, newCart.id);
        setCart(newCart);
      } catch (e) {
        console.error("Failed to initialize cart:", e);
      } finally {
        setLoadingCart(false);
      }
    };

    initCart();
  }, [client]);

  // Fetch all products
  const fetchProducts = useCallback(async () => {
    if (!client) return;
    
    setLoadingProducts(true);
    setError(null);
    
    try {
      const allProducts = await client.getAllProducts(100);
      setProducts(allProducts);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to fetch products";
      setError(message);
      console.error("Failed to fetch products:", e);
    } finally {
      setLoadingProducts(false);
    }
  }, [client]);

  // Get product by handle
  const getProductByHandle = useCallback(async (handle: string): Promise<Product | null> => {
    if (!client) return null;
    
    try {
      return await client.getProductByHandle(handle);
    } catch (e) {
      console.error("Failed to fetch product:", e);
      return null;
    }
  }, [client]);

  // Fetch all collections
  const fetchCollections = useCallback(async () => {
    if (!client) return;
    
    setLoadingCollections(true);
    
    try {
      const allCollections = await client.getAllCollections();
      setCollections(allCollections);
    } catch (e) {
      console.error("Failed to fetch collections:", e);
    } finally {
      setLoadingCollections(false);
    }
  }, [client]);

  // Get products from a collection
  const getCollectionProducts = useCallback(async (handle: string): Promise<Product[]> => {
    if (!client) return [];
    
    try {
      const collection = await client.getCollectionByHandle(handle);
      return collection?.products || [];
    } catch (e) {
      console.error("Failed to fetch collection products:", e);
      return [];
    }
  }, [client]);

  // Add to cart
  const addToCart = useCallback(async (variantId: string, quantity: number = 1) => {
    if (!client || !cart) return;
    
    setLoadingCart(true);
    
    try {
      const updatedCart = await client.addToCart(cart.id, variantId, quantity);
      setCart(updatedCart);
      
      toast({
        title: "Added to cart",
        description: "Item has been added to your cart.",
      });
    } catch (e) {
      console.error("Failed to add to cart:", e);
      toast({
        title: "Error",
        description: "Failed to add item to cart.",
        variant: "destructive",
      });
    } finally {
      setLoadingCart(false);
    }
  }, [client, cart]);

  // Update cart item
  const updateCartItem = useCallback(async (lineId: string, quantity: number) => {
    if (!client || !cart) return;
    
    setLoadingCart(true);
    
    try {
      const updatedCart = await client.updateCartLine(cart.id, lineId, quantity);
      setCart(updatedCart);
    } catch (e) {
      console.error("Failed to update cart:", e);
      toast({
        title: "Error",
        description: "Failed to update cart.",
        variant: "destructive",
      });
    } finally {
      setLoadingCart(false);
    }
  }, [client, cart]);

  // Remove from cart
  const removeFromCart = useCallback(async (lineId: string) => {
    if (!client || !cart) return;
    
    setLoadingCart(true);
    
    try {
      const updatedCart = await client.removeFromCart(cart.id, [lineId]);
      setCart(updatedCart);
    } catch (e) {
      console.error("Failed to remove from cart:", e);
      toast({
        title: "Error",
        description: "Failed to remove item from cart.",
        variant: "destructive",
      });
    } finally {
      setLoadingCart(false);
    }
  }, [client, cart]);

  // Go to checkout
  const goToCheckout = useCallback(() => {
    if (isDemo) {
      toast({
        title: "Demo store",
        description:
          "Checkout is disabled in the demo. Connect a Shopify store to enable real checkout.",
      });
      return;
    }
    if (cart?.checkoutUrl) {
      window.location.href = cart.checkoutUrl;
    }
  }, [cart, isDemo]);

  const totalItems = cart?.totalQuantity || 0;

  return (
    <ShopifyContext.Provider
      value={{
        isConnected,
        isLoading,
        isDemo,
        error,
        client,
        connect,
        enterDemo,
        disconnect,
        products,
        loadingProducts,
        fetchProducts,
        getProductByHandle,
        collections,
        loadingCollections,
        fetchCollections,
        getCollectionProducts,
        cart,
        loadingCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        goToCheckout,
        totalItems,
      }}
    >
      {children}
    </ShopifyContext.Provider>
  );
}

export function useShopify() {
  const context = useContext(ShopifyContext);
  if (context === undefined) {
    throw new Error("useShopify must be used within a ShopifyProvider");
  }
  return context;
}
