import { Link } from "react-router-dom";
import SiteFrame from "@/components/layout/SiteFrame";
import Logo from "@/components/layout/Logo";
import FolderTabs from "@/components/layout/FolderTabs";
import { Button } from "@/components/ui/button";
import { useShopify } from "@/contexts/ShopifyContext";
import { ConnectShopifyPrompt } from "@/components/ConnectShopifyPrompt";
import { Minus, Plus, Trash2, ShoppingBag, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const Cart = () => {
  const { 
    isConnected, 
    isLoading: shopifyLoading, 
    cart, 
    loadingCart, 
    updateCartItem, 
    removeFromCart, 
    goToCheckout 
  } = useShopify();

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
          <ConnectShopifyPrompt message="Connect your Shopify store to use the cart" />
        </SiteFrame>
      </>
    );
  }

  const items = cart?.items || [];
  const isEmpty = items.length === 0;

  const handleDecreaseQuantity = (lineId: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      updateCartItem(lineId, currentQuantity - 1);
    } else {
      removeFromCart(lineId);
    }
  };

  const handleIncreaseQuantity = (lineId: string, currentQuantity: number) => {
    updateCartItem(lineId, currentQuantity + 1);
  };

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
          className="fixed inset-0 bg-lemon z-40 origin-top"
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
          <div className="mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Your
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter mt-2">
              Shopping Bag
            </h1>
          </div>

          {isEmpty ? (
            <div className="text-center py-20 border-[3px] border-foreground bg-background">
              <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-muted-foreground" />
              <h2 className="text-2xl font-bold uppercase mb-4">Your bag is empty</h2>
              <p className="text-muted-foreground mb-8 font-mono">
                Looks like you haven't added anything yet
              </p>
              <Button variant="mint" asChild>
                <Link to="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item.lineId}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex gap-4 p-4 border-[3px] border-foreground bg-background"
                  >
                    <div className="flex gap-4 flex-1 min-w-0">
                      {/* Product Image */}
                      <Link 
                        to={`/product/${item.handle}`}
                        className="w-20 h-20 bg-mint border-[3px] border-foreground shrink-0 overflow-hidden hover:opacity-80 transition-opacity"
                      >
                        {item.image ? (
                          <img 
                            src={item.image.url} 
                            alt={item.image.altText || item.title} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs font-mono">
                            No image
                          </div>
                        )}
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <Link to={`/product/${item.handle}`}>
                          <h3 className="font-bold uppercase text-lg truncate hover:underline">
                            {item.title}
                          </h3>
                        </Link>
                        {item.variantTitle !== "Default Title" && (
                          <p className="text-sm text-muted-foreground font-mono">
                            {item.variantTitle}
                          </p>
                        )}
                        <p className="font-bold text-xl mt-1">{item.price}</p>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDecreaseQuantity(item.lineId, item.quantity)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          disabled={loadingCart}
                          className="w-8 h-8 border-[2px] border-foreground flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-mono font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleIncreaseQuantity(item.lineId, item.quantity)}
                          aria-label={`Increase quantity of ${item.title}`}
                          disabled={loadingCart}
                          className="w-8 h-8 border-[2px] border-foreground flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.lineId)}
                        aria-label={`Remove ${item.title}`}
                        disabled={loadingCart}
                        className="text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="border-[3px] border-foreground bg-background p-6 sticky top-8">
                  <h2 className="text-xl font-bold uppercase mb-6 pb-4 border-b-[2px] border-foreground">
                    Order Summary
                  </h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between font-mono">
                      <span>Subtotal</span>
                      <span>{cart?.subtotalAmount}</span>
                    </div>
                    <div className="flex justify-between font-mono text-muted-foreground">
                      <span>Shipping</span>
                      <span>Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="flex justify-between font-bold text-xl mb-6 pt-4 border-t-[2px] border-foreground">
                    <span>Total</span>
                    <span>{cart?.totalAmount}</span>
                  </div>

                  <Button 
                    variant="mint" 
                    className="w-full" 
                    size="lg"
                    onClick={goToCheckout}
                    disabled={loadingCart}
                  >
                    {loadingCart ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : null}
                    Checkout
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-4 font-mono">
                    Secure checkout powered by Shopify
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </SiteFrame>
    </>
  );
};

export default Cart;
