import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useShopify } from "@/contexts/ShopifyContext";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";

// /demo — activates the offline demo store (static t-shirt catalog) and drops the
// visitor into the shop. Lets anyone preview a fully-stocked storefront without
// connecting a real Shopify store.
const DemoEntry = () => {
  const { enterDemo } = useShopify();
  const { completeOnboarding } = useOnboarding();
  const navigate = useNavigate();

  useEffect(() => {
    enterDemo();
    completeOnboarding();
    navigate("/shop", { replace: true });
  }, [enterDemo, completeOnboarding, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="w-8 h-8 animate-spin" />
    </div>
  );
};

export default DemoEntry;
