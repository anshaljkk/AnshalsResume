import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, Minus, Plus, Loader2 } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useShopify } from "@/contexts/ShopifyContext";
import { sanitizeHtml } from "@/lib/sanitize";
import { ConnectShopifyPrompt } from "@/components/ConnectShopifyPrompt";
import { Button } from "@/components/ui/button";
import SiteFrame from "@/components/layout/SiteFrame";
import Logo from "@/components/layout/Logo";
import FolderTabs from "@/components/layout/FolderTabs";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import amexLogo from "@/assets/payment/amex-white.png";
import applePayLogo from "@/assets/payment/apple-pay.png";
import googlePayLogo from "@/assets/payment/google-pay.png";
import paypalLogo from "@/assets/payment/paypal.png";
import type { Product, ProductVariant } from "@/lib/shopify/types";


// Accent colors for product backgrounds
const accentColors = ["bg-mint", "bg-peach", "bg-lavender", "bg-lemon"];

const PaymentLogos = () => (
  <div className="flex flex-wrap items-center gap-3 mt-4">
    {/* Visa */}
    <div className="bg-mint px-3 h-10 rounded-md border-2 border-foreground flex items-center justify-center">
      <span className="font-mono font-black text-sm text-foreground">VISA</span>
    </div>
    {/* Mastercard */}
    <div className="bg-peach px-3 h-10 rounded-md border-2 border-foreground flex items-center justify-center gap-1">
      <div className="w-4 h-4 rounded-full bg-foreground/60"></div>
      <div className="w-4 h-4 rounded-full bg-foreground/40 -ml-2"></div>
    </div>
    {/* Amex */}
    <div className="bg-lavender px-2 h-10 rounded-md border-2 border-foreground flex items-center justify-center">
      <img src={amexLogo} alt="American Express" className="h-7 w-auto" />
    </div>
    {/* Apple Pay */}
    <div className="bg-lemon px-3 h-10 rounded-md border-2 border-foreground flex items-center justify-center">
      <img src={applePayLogo} alt="Apple Pay" className="h-5 w-auto" />
    </div>
    {/* Google Pay */}
    <div className="bg-mint px-2 h-10 rounded-md border-2 border-foreground flex items-center justify-center">
      <img src={googlePayLogo} alt="Google Pay" className="h-5 w-auto" />
    </div>
    {/* PayPal */}
    <div className="bg-peach px-2 h-10 rounded-md border-2 border-foreground flex items-center justify-center">
      <img src={paypalLogo} alt="PayPal" className="h-5 w-auto" />
    </div>
  </div>
);

const ProductDetail = () => {
  const { handle } = useParams();
  const { isConnected, isLoading: shopifyLoading, getProductByHandle, addToCart, loadingCart } = useShopify();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  // Fetch product on mount
  useEffect(() => {
    const loadProduct = async () => {
      if (!handle || !isConnected) return;
      
      setLoading(true);
      const fetchedProduct = await getProductByHandle(handle);
      setProduct(fetchedProduct);
      
      // Set default selected variant
      if (fetchedProduct && fetchedProduct.variants.length > 0) {
        const firstVariant = fetchedProduct.variants[0];
        setSelectedVariant(firstVariant);
        
        // Initialize selected options
        const options: Record<string, string> = {};
        firstVariant.selectedOptions.forEach(opt => {
          options[opt.name] = opt.value;
        });
        setSelectedOptions(options);
      }
      
      setLoading(false);
    };

    loadProduct();
  }, [handle, isConnected, getProductByHandle]);

  // Update selected variant when options change
  useEffect(() => {
    if (!product) return;
    
    const matchingVariant = product.variants.find(variant => 
      variant.selectedOptions.every(opt => selectedOptions[opt.name] === opt.value)
    );
    
    if (matchingVariant) {
      setSelectedVariant(matchingVariant);
    }
  }, [selectedOptions, product]);

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionName]: value,
    }));
  };

  const handleAddToCart = () => {
    if (selectedVariant) {
      addToCart(selectedVariant.id, quantity);
      setQuantity(1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  // Get unique options from all variants
  const getProductOptions = (): { name: string; values: string[] }[] => {
    if (!product) return [];
    
    const optionsMap = new Map<string, Set<string>>();
    
    product.variants.forEach(variant => {
      variant.selectedOptions.forEach(opt => {
        if (!optionsMap.has(opt.name)) {
          optionsMap.set(opt.name, new Set());
        }
        optionsMap.get(opt.name)!.add(opt.value);
      });
    });
    
    return Array.from(optionsMap.entries()).map(([name, values]) => ({
      name,
      values: Array.from(values),
    }));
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
          <ConnectShopifyPrompt message="Connect your Shopify store to view product details" />
        </SiteFrame>
      </>
    );
  }

  // Show loading state
  if (loading) {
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

  // Product not found
  if (!product) {
    return (
      <>
        <FolderTabs />
        <SiteFrame>
          <Logo />
          <div className="min-h-[60vh] flex flex-col items-center justify-center">
            <h1 className="font-mono text-4xl font-black mb-4">Product not found</h1>
            <Link to="/shop" className="font-mono underline hover:no-underline">
              Back to shop
            </Link>
          </div>
        </SiteFrame>
      </>
    );
  }

  const productImages = product.images.length > 0 ? product.images : product.featuredImage ? [product.featuredImage] : [];
  const productOptions = getProductOptions();
  const accentColor = accentColors[product.title.length % accentColors.length];

  return (
    <>
      <FolderTabs />
      <SiteFrame>
        <Logo />
        <div className="px-4 md:px-8 lg:px-16 pt-20 md:pt-24 pb-8 md:mr-16 lg:mr-24">
          {/* Breadcrumb Navigation */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList className="font-mono text-sm uppercase">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/" className="hover:text-foreground">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/shop" className="hover:text-foreground">Shop</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-bold">{product.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Product Images - Scrollable Column */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.4 }}
            >
              {productImages.length > 0 ? (
                <Carousel className="w-full" opts={{ loop: true }}>
                  <CarouselContent>
                    {productImages.map((img, index) => (
                      <CarouselItem key={index}>
                        <div className={`${accentColor} border-4 border-foreground rounded-lg overflow-hidden`}>
                          <img 
                            src={img.url} 
                            alt={img.altText || `${product.title} view ${index + 1}`} 
                            className="w-full aspect-square object-cover" 
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {productImages.length > 1 && (
                    <>
                      <CarouselPrevious variant="ghost" className="left-4 bg-background/80 border-2 border-foreground hover:bg-background" />
                      <CarouselNext variant="ghost" className="right-4 bg-background/80 border-2 border-foreground hover:bg-background" />
                    </>
                  )}
                </Carousel>
              ) : (
                <div className={`${accentColor} border-4 border-foreground rounded-lg aspect-square flex items-center justify-center`}>
                  <span className="text-muted-foreground font-mono">No image</span>
                </div>
              )}
            </motion.div>

            {/* Product Info - Sticky Column */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.4, delay: 0.1 }} 
              className="md:sticky md:top-8 md:self-start flex flex-col justify-start pt-4"
            >
              {/* Price at top */}
              <div className={`inline-block ${accentColor} px-4 py-2 border-4 border-foreground rounded-lg mb-6 w-fit`}>
                <span className="font-mono text-3xl md:text-4xl font-black">
                  {selectedVariant?.price || product.price}
                </span>
                {selectedVariant?.compareAtPrice && (
                  <span className="ml-2 text-lg line-through text-muted-foreground">
                    {selectedVariant.compareAtPrice}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-mono text-4xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight uppercase">
                {product.title}
              </h1>
              
              {/* Description */}
              <p className="text-lg text-muted-foreground mb-4 max-w-md leading-relaxed">
                {product.description || "Premium quality product crafted with care."}
              </p>

              {/* Availability */}
              {!product.availableForSale && (
                <div className="mb-4 px-3 py-2 bg-destructive/10 border-2 border-destructive text-destructive font-mono text-sm font-bold uppercase inline-block w-fit">
                  Sold Out
                </div>
              )}

              {/* Variant Options */}
              {productOptions.length > 0 && productOptions.some(opt => opt.values.length > 1) && (
                <div className="mb-6 space-y-4">
                  {productOptions.map((option) => (
                    option.values.length > 1 && (
                      <div key={option.name}>
                        <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2 block">
                          {option.name}
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {option.values.map((value) => (
                            <button
                              key={value}
                              onClick={() => handleOptionChange(option.name, value)}
                              aria-pressed={selectedOptions[option.name] === value}
                              className={`px-4 py-2 border-2 border-foreground font-mono text-sm font-bold uppercase transition-all ${
                                selectedOptions[option.name] === value
                                  ? "bg-foreground text-background"
                                  : "bg-background hover:bg-muted"
                              }`}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  ))}
                </div>
              )}

              {/* Category tag */}
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-8">
                {product.productType || product.vendor || "Product"}
              </span>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center bg-foreground rounded-full border-4 border-foreground overflow-hidden">
                  <button 
                    onClick={decreaseQuantity}
                    aria-label="Decrease quantity"
                    className="w-12 h-12 flex items-center justify-center text-background hover:bg-foreground/80 transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <div className="w-12 h-10 flex items-center justify-center bg-background border-2 border-foreground rounded-md">
                    <span className="font-mono font-black text-lg" aria-live="polite" aria-label={`Quantity ${quantity}`}>{quantity}</span>
                  </div>
                  <button 
                    onClick={increaseQuantity}
                    aria-label="Increase quantity"
                    className="w-12 h-12 flex items-center justify-center text-background hover:bg-foreground/80 transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>


              <Button 
                onClick={handleAddToCart} 
                disabled={!product.availableForSale || !selectedVariant || loadingCart}
                className="w-full md:w-auto px-8 py-6 text-lg font-mono font-black uppercase bg-foreground text-background hover:bg-foreground/90 border-4 border-foreground rounded-lg shadow-[4px_4px_0_0_hsl(var(--foreground))] hover:shadow-[2px_2px_0_0_hsl(var(--foreground))] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              >
                {loadingCart ? (
                  <Loader2 className="mr-2 animate-spin" size={20} />
                ) : (
                  <ShoppingBag className="mr-2" size={20} />
                )}
                {product.availableForSale ? "Add to Cart" : "Sold Out"}
              </Button>

              {/* Payment Logos */}
              <PaymentLogos />


              {/* Accordion Section */}
              <h2 className="sr-only">Product information</h2>
              <Accordion type="single" collapsible className="mt-8 w-full">
                <AccordionItem value="details" className="border-2 border-border rounded-xl mb-3 px-4 bg-background">
                  <AccordionTrigger className="text-lg font-bold py-5 font-mono uppercase">
                    Details
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {product.descriptionHtml ? (
                      <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.descriptionHtml) }} />
                    ) : (
                      <p>Crafted with meticulous attention to detail, this {product.title.toLowerCase()} represents the pinnacle of quality design.</p>
                    )}
                  </AccordionContent>
                </AccordionItem>
                
              </Accordion>
            </motion.div>
          </div>
        </div>
      </SiteFrame>
    </>
  );
};

export default ProductDetail;
