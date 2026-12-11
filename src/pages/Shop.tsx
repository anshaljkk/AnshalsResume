import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SiteFrame from "@/components/layout/SiteFrame";
import Logo from "@/components/layout/Logo";
import FolderTabs from "@/components/layout/FolderTabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { useShopify } from "@/contexts/ShopifyContext";
import { ConnectShopifyPrompt } from "@/components/ConnectShopifyPrompt";
import { motion } from "framer-motion";
import type { Product } from "@/lib/shopify/types";

// Accent colors for products (cycle through them)
const accentColors = ["bg-mint", "bg-peach", "bg-lavender", "bg-lemon"];

// Collections used for homepage curation - hide from shop filters
const HIDDEN_COLLECTIONS = ["home-page", "featured", "best-sellers", "frontpage"];

const Shop = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCollection, setActiveCollection] = useState("all");
  const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
  
  const { 
    isConnected, 
    isLoading: shopifyLoading,
    products, 
    loadingProducts, 
    fetchProducts,
    collections,
    loadingCollections,
    fetchCollections,
    getCollectionProducts,
    addToCart,
  } = useShopify();

  // Fetch products and collections on mount
  useEffect(() => {
    if (isConnected) {
      fetchProducts();
      fetchCollections();
    }
  }, [isConnected, fetchProducts, fetchCollections]);

  // Update display products when products or collection changes
  useEffect(() => {
    const loadProducts = async () => {
      if (activeCollection === "all") {
        setDisplayProducts(products);
      } else {
        const collectionProducts = await getCollectionProducts(activeCollection);
        setDisplayProducts(collectionProducts);
      }
    };

    loadProducts();
  }, [activeCollection, products, getCollectionProducts]);

  // Filter products by search
  const filteredProducts = displayProducts.filter((product) => {
    const matchesSearch = 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.productType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const handleQuickAdd = (product: Product) => {
    const firstVariant = product.variants[0];
    if (firstVariant) {
      addToCart(firstVariant.id);
    }
  };

  // Show loading state while checking connection
  if (shopifyLoading) {
    return (
      <>
        <FolderTabs />
        <SiteFrame>
          <Logo />
          <div className="flex items-center justify-center min-h-[60vh]">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        </SiteFrame>
      </>
    );
  }

  // Show connect prompt if not connected
  if (!isConnected) {
    return (
      <>
        <FolderTabs />
        <SiteFrame>
          <Logo />
          <ConnectShopifyPrompt message="Connect your Shopify store to view and browse products" />
        </SiteFrame>
      </>
    );
  }

  return (
    <>
      <FolderTabs />
      <SiteFrame>
        {/* Page entrance overlay animation */}
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 bg-foreground z-50 origin-top"
        />
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 bg-peach z-40 origin-top"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Logo />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="px-4 md:px-8 pt-16 pb-8 md:pb-16"
        >
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                Browse
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter mt-2">
                All Products
              </h1>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                aria-label="Search products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-[3px] border-foreground bg-background uppercase text-sm tracking-wide"
              />
            </div>
          </div>

          {/* Collection Filter Bar */}
          <div className="flex flex-wrap gap-3 mb-8 border-b-[3px] border-foreground pb-6">
            <Button
              variant={activeCollection === "all" ? "default" : "outline"}
              size="sm"
              className="uppercase text-xs tracking-wider"
              aria-pressed={activeCollection === "all"}
              onClick={() => setActiveCollection("all")}
            >
              All
            </Button>
            {loadingCollections ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              collections
                .filter((c) => !HIDDEN_COLLECTIONS.includes(c.handle.toLowerCase()))
                .map((collection) => (
                  <Button
                    key={collection.id}
                    variant={activeCollection === collection.handle ? "default" : "outline"}
                    size="sm"
                    className="uppercase text-xs tracking-wider"
                    aria-pressed={activeCollection === collection.handle}
                    onClick={() => setActiveCollection(collection.handle)}
                  >
                    {collection.title}
                  </Button>
                ))
            )}
          </div>

          {/* Products Grid */}
          {loadingProducts ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground font-mono mb-4">No products found</p>
              {searchQuery && (
                <Button variant="outline" size="sm" className="uppercase text-xs tracking-wider" onClick={() => setSearchQuery("")}>
                  Clear search
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  data-testid="product-card"
                  className="group border-[3px] border-foreground bg-background hover-lift relative"
                >
                  <div className={`aspect-square ${accentColors[index % accentColors.length]} border-b-[3px] border-foreground relative overflow-hidden`}>
                    <Link to={`/product/${product.handle}`} tabIndex={-1} aria-hidden="true" className="block w-full h-full">
                      {product.featuredImage ? (
                        <img
                          src={product.featuredImage.url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-muted-foreground font-mono text-sm">No image</span>
                        </div>
                      )}
                    </Link>
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                      <Button
                        variant="default"
                        className="w-full"
                        size="sm"
                        onClick={() => handleQuickAdd(product)}
                        disabled={!product.availableForSale}
                        aria-label={product.availableForSale ? `Quick add ${product.title}` : `${product.title} sold out`}
                      >
                        {product.availableForSale ? "Quick Add" : "Sold Out"}
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      {product.productType || "Product"}
                    </span>
                    <h2 className="text-lg font-bold uppercase mt-1">
                      <Link to={`/product/${product.handle}`} className="hover:underline">
                        {product.title}
                      </Link>
                    </h2>
                    <p className="text-xl font-bold mt-2">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </SiteFrame>
    </>
  );
};

export default Shop;
