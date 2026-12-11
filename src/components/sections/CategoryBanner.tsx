import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useShopify } from "@/contexts/ShopifyContext";

// Rotating accent colors for visual variety
const accentColors = [
  "bg-mint",
  "bg-peach",
  "bg-lavender",
  "bg-lemon",
];

// Collections used for homepage curation - hide from category banner
const HIDDEN_COLLECTIONS = ["home-page", "featured", "best-sellers", "frontpage"];

interface CollectionWithCount {
  handle: string;
  title: string;
  productCount: number;
}

const CategoryBanner = () => {
  const { client, isConnected, isLoading: shopifyLoading } = useShopify();
  const [collections, setCollections] = useState<CollectionWithCount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollectionsWithCounts = async () => {
      if (!client || !isConnected) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        // Fetch all collections with their products to get counts
        const allCollections = await client.getAllCollections();
        
        // For each collection, fetch products to get the count
        const collectionsWithCounts: CollectionWithCount[] = await Promise.all(
          allCollections.map(async (collection) => {
            try {
              const fullCollection = await client.getCollectionByHandle(collection.handle);
              return {
                handle: collection.handle,
                title: collection.title,
                productCount: fullCollection?.products?.length || 0,
              };
            } catch {
              return {
                handle: collection.handle,
                title: collection.title,
                productCount: 0,
              };
            }
          })
        );

        // Filter out hidden collections and those with no products, then sort by count
        const filtered = collectionsWithCounts
          .filter((c) => c.productCount > 0)
          .filter((c) => !HIDDEN_COLLECTIONS.includes(c.handle.toLowerCase()))
          .sort((a, b) => b.productCount - a.productCount);

        setCollections(filtered);
      } catch (error) {
        console.error("Failed to fetch collections:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCollectionsWithCounts();
  }, [client, isConnected]);

  if (shopifyLoading || loading) {
    return (
      <section className="px-4 md:px-8 py-20 md:py-32 relative">
        <div className="mb-12">
          <div className="inline-block bg-foreground text-background px-6 py-3 rotate-[-2deg]">
            <span className="text-sm font-bold uppercase tracking-[0.3em]">Shop by Category</span>
          </div>
        </div>
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (!isConnected || collections.length === 0) {
    return null;
  }

  return (
    <section className="px-4 md:px-8 py-20 md:py-32 relative">
      {/* Section Label */}
      <div className="mb-12">
        <div className="inline-block bg-foreground text-background px-6 py-3 rotate-[-2deg]">
          <span className="text-sm font-bold uppercase tracking-[0.3em]">Shop by Category</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {collections.map((collection, index) => (
          <Link
            key={collection.handle}
            to={`/shop?collection=${collection.handle}`}
            className={`group relative border-[4px] border-foreground p-8 md:p-10 ${accentColors[index % accentColors.length]} hover-lift brutal-shadow`}
            style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}
          >
            {/* Number Badge */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-foreground text-background flex items-center justify-center font-bold text-lg rotate-12 border-[3px] border-foreground">
              {collection.productCount}
            </div>

            <div className="flex flex-col justify-between h-full min-h-[140px]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-70">
                  {collection.productCount} {collection.productCount === 1 ? "Item" : "Items"}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold uppercase leading-none tracking-tight mt-2 break-words">
                  {collection.title}
                </h3>
              </div>
              <div className="w-12 h-12 bg-background border-[4px] border-foreground flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all group-hover:rotate-12 self-end">
                <ArrowUpRight className="h-6 w-6" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryBanner;
