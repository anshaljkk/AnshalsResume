import { useEffect } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { useShopify } from "@/contexts/ShopifyContext";
import { useOnboarding } from "@/components/onboarding";

const DEMO_STORE_DOMAIN = "hydrogen-preview.myshopify.com";
const DEMO_ACCESS_TOKEN = "33ad0f277e864013b8e3c21d19432501";

/**
 * Public demo route — auto-connects the storefront to a live Shopify demo
 * store and bypasses onboarding, so anyone can preview the template without
 * signing up or entering credentials.
 *
 * Mounted at /demo/live (the offline tee catalog lives at /demo).
 * Usage: /demo/live           → redirects to /
 *        /demo/live?to=/shop  → redirects to /shop
 */
const Demo = () => {
  const { connect, isConnected, isDemo } = useShopify();
  // The offline demo counts as "connected" but is not the live store.
  const liveConnected = isConnected && !isDemo;
  const {
    isOnboardingComplete,
    completeOnboarding,
    setShopifyCredentials,
    setIsShopifyConnected,
  } = useOnboarding();
  const [params] = useSearchParams();
  const target = params.get("to") || "/";

  useEffect(() => {
    if (!liveConnected) {
      connect(DEMO_STORE_DOMAIN, DEMO_ACCESS_TOKEN);
      setShopifyCredentials({
        storeDomain: DEMO_STORE_DOMAIN,
        accessToken: DEMO_ACCESS_TOKEN,
      });
      setIsShopifyConnected(true);
    }
    if (!isOnboardingComplete) {
      completeOnboarding();
    }
  }, [
    liveConnected,
    isOnboardingComplete,
    connect,
    completeOnboarding,
    setShopifyCredentials,
    setIsShopifyConnected,
  ]);

  if (liveConnected && isOnboardingComplete) {
    return <Navigate to={target} replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <p className="font-mono text-sm uppercase tracking-wide">
        Loading demo store…
      </p>
    </div>
  );
};

export default Demo;
