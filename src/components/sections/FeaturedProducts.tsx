import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useShopify } from "@/contexts/ShopifyContext";
import { Loader2 } from "lucide-react";
import type { Product } from "@/lib/shopify/types";

// Accent colors for products (cycle through them)
const accentColors = ["bg-mint", "bg-peach", "bg-lavender", "bg-lemon"];

const FeaturedProducts = () => {
  const { isConnected, getCollectionProducts, addToCart, client } = useShopify();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBestSellers = async () => {
      if (!isConnected || !client) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        let picks: Product[] = await getCollectionProducts("best-sellers");
        if (picks.length === 0) picks = await getCollectionProducts("bestsellers");
        if (picks.length === 0) picks = await getCollectionProducts("frontpage");
        if (picks.length === 0) {
          // Final fallback: first N products in the store
          picks = await client.getAllProducts(6);
        }
        setProducts(picks.slice(0, 6));
      } catch (error) {
        console.error("Failed to load best sellers:", error);
      } finally {
        setLoading(false);
      }
    };

    loadBestSellers();
  }, [isConnected, getCollectionProducts, client]);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    const firstVariant = product.variants[0];
    if (firstVariant) {
      addToCart(firstVariant.id);
    }
  };

  // Don't render if not connected or no products
  if (!isConnected) {
    return null;
  }

  if (loading) {
    return (
      <section id="shop" className="px-4 md:px-8 pt-12 md:pt-16 pb-20 md:pb-32 relative">
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section id="shop" className="px-4 md:px-8 pt-12 md:pt-16 pb-20 md:pb-32 relative">
      {/* Brutalist Background Element */}
      <div className="absolute top-10 left-0 w-16 h-48 bg-lavender -z-10 hidden md:block" />
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <span className="inline-block bg-peach border-[3px] border-foreground px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] rotate-[-1deg] mb-4">
            Featured
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-8xl font-bold uppercase leading-none tracking-tight">
            Best<br />Sellers
          </h2>
        </div>
        <Button variant="outline" asChild className="brutal-shadow-sm hover:brutal-shadow">
          <Link to="/shop">View All Products →</Link>
        </Button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <Link
            key={product.id}
            to={`/product/${product.handle}`}
            className="group border-[4px] border-foreground bg-background hover-lift cursor-pointer block"
            style={{ transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)` }}
          >
            {/* Product Image */}
            <div className={`aspect-square ${accentColors[index % accentColors.length]} border-b-[4px] border-foreground relative overflow-hidden`}>
              {product.featuredImage ? (
                <img 
                  src={product.featuredImage.url} 
                  alt={product.featuredImage.altText || product.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-muted-foreground font-mono text-sm">No image</span>
                </div>
              )}
              
              {/* Quick Add Button */}
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-foreground/80 to-transparent">
                <Button 
                  variant="default" 
                  className="w-full brutal-shadow-sm" 
                  size="sm"
                  onClick={(e) => handleQuickAdd(e, product)}
                  disabled={!product.availableForSale}
                >
                  {product.availableForSale ? "Quick Add +" : "Sold Out"}
                </Button>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                {product.productType || "Product"}
              </span>
              <h3 className="text-xl font-bold uppercase mt-2 tracking-tight">{product.title}</h3>
              <p className="text-2xl font-bold mt-3 inline-block bg-lemon px-2">{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
