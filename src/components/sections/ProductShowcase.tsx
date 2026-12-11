import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useShopify } from "@/contexts/ShopifyContext";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { Product } from "@/lib/shopify/types";

const ProductShowcase = () => {
  const { isConnected, getCollectionProducts, addToCart, client } = useShopify();
  const [featuredProduct, setFeaturedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedProduct = async () => {
      if (!isConnected || !client) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        let picks: Product[] = await getCollectionProducts("best-sellers");
        if (picks.length === 0) picks = await getCollectionProducts("bestsellers");
        if (picks.length === 0) picks = await getCollectionProducts("frontpage");
        if (picks.length === 0) picks = await client.getAllProducts(1);
        if (picks.length > 0) setFeaturedProduct(picks[0]);
      } catch (error) {
        console.error("Failed to load featured product:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedProduct();
  }, [isConnected, getCollectionProducts, client]);

  const handleAddToCart = () => {
    if (featuredProduct && featuredProduct.variants.length > 0) {
      addToCart(featuredProduct.variants[0].id);
    }
  };

  // Don't render if not connected
  if (!isConnected) {
    return null;
  }

  // Show loading
  if (loading) {
    return (
      <section className="relative bg-mint py-20 md:py-32 overflow-hidden">
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </section>
    );
  }

  // Don't render if no product
  if (!featuredProduct) {
    return null;
  }

  return (
    <section className="relative bg-mint py-20 md:py-32 overflow-hidden">
      {/* Brutalist background shapes */}
      <motion.div 
        className="absolute top-10 left-10 w-40 h-40 bg-foreground rotate-12 opacity-10"
        animate={{ rotate: [12, 18, 12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-20 w-60 h-60 bg-lemon rotate-[-8deg]"
        animate={{ rotate: [-8, -14, -8], scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/4 w-32 h-32 bg-peach rotate-45 opacity-80"
        animate={{ rotate: [45, 55, 45], y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Giant headline with staggered animation */}
        <motion.h2 
          className="font-mono text-5xl md:text-7xl lg:text-[120px] font-black uppercase leading-none tracking-tight text-foreground mb-8 md:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.span 
            className="inline-block text-foreground [--stroke-width:2px] md:[--stroke-width:4px]"
            style={{ WebkitTextStroke: 'var(--stroke-width) hsl(var(--foreground))', paintOrder: 'stroke fill' }}
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            WEAR
          </motion.span>{" "}
          <motion.span
            className="inline-block"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            YOUR
          </motion.span>
          <br />
          <motion.span 
            className="text-lavender inline-block"
            initial={{ y: 50, opacity: 0, scale: 0.9 }}
            whileInView={{ y: 0, opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            STATEMENT
          </motion.span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Product image - large and bold with animation */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -60, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-foreground translate-x-4 translate-y-4" />
            <motion.div 
              className="relative bg-background border-4 border-foreground p-4"
              whileHover={{ scale: 1.02, rotate: 1 }}
              transition={{ duration: 0.3 }}
            >
              {featuredProduct.featuredImage ? (
                <img
                  src={featuredProduct.featuredImage.url}
                  alt={featuredProduct.featuredImage.altText || featuredProduct.title}
                  className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <div className="w-full aspect-square bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground font-mono">No image</span>
                </div>
              )}
              {/* Price tag with bounce animation */}
              <motion.div 
                className="absolute -top-4 -right-4 bg-lemon border-4 border-foreground px-4 py-2 rotate-6"
                initial={{ scale: 0, rotate: 20 }}
                whileInView={{ scale: 1, rotate: 6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <span className="font-mono text-2xl md:text-3xl font-black">{featuredProduct.price}</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Product info with staggered animation */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <motion.div 
              className="inline-block bg-foreground text-background px-4 py-2 rotate-[-2deg]"
              initial={{ scale: 0, rotate: -10 }}
              whileInView={{ scale: 1, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4, type: "spring" }}
              whileHover={{ rotate: 0, scale: 1.05 }}
            >
              <span className="font-mono text-sm uppercase tracking-widest">Best Seller</span>
            </motion.div>
            
            <motion.h3 
              className="font-mono text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {featuredProduct.title}
            </motion.h3>
            
            <motion.p 
              className="font-mono text-lg md:text-xl text-muted-foreground max-w-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {featuredProduct.description || "Premium quality. Sustainable materials. Made to last. No compromises."}
            </motion.p>

            <motion.div 
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={handleAddToCart}
                  disabled={!featuredProduct.availableForSale}
                  className="bg-foreground text-background hover:bg-foreground/90 font-mono text-lg uppercase px-8 py-6 border-4 border-foreground shadow-[4px_4px_0_0_hsl(var(--lemon))] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
                >
                  {featuredProduct.availableForSale ? "Add to Cart →" : "Sold Out"}
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/shop">
                  <Button
                    variant="outline"
                    className="font-mono text-lg uppercase px-8 py-6 border-4 border-foreground bg-transparent hover:bg-foreground hover:text-background transition-all"
                  >
                    View All
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
