import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOnboarding } from "./OnboardingContext";
import { useShopify } from "@/contexts/ShopifyContext";
import { StepIndicator } from "./StepIndicator";
import { cn } from "@/lib/utils";

export function ShopifyConnectionStep() {
  const { setCurrentStep, setShopifyCredentials, isShopifyConnected, setIsShopifyConnected, completeOnboarding } = useOnboarding();
  const { connect, enterDemo } = useShopify();

  const handleExploreDemo = () => {
    enterDemo();
    completeOnboarding();
  };
  const [storeDomain, setStoreDomain] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [isTesting, setIsTesting] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  const handleTestConnection = async () => {
    setIsTesting(true);
    setConnectionError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/validate-shopify`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            storeDomain: storeDomain.trim(),
            accessToken: accessToken.trim(),
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        // Connect to Shopify via ShopifyContext (this persists credentials)
        connect(storeDomain.trim(), accessToken.trim());
        
        setIsShopifyConnected(true);
        setShopifyCredentials({
          storeDomain: storeDomain.trim(),
          accessToken: accessToken.trim(),
        });
        setConnectionError(null);
      } else {
        setIsShopifyConnected(false);
        setConnectionError(data.error || "Connection failed. Please check your credentials.");
      }
    } catch (error) {
      setIsShopifyConnected(false);
      setConnectionError("Failed to validate connection. Please try again.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleNext = () => {
    if (isShopifyConnected) {
      setCurrentStep(2);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <StepIndicator currentStep={1} totalSteps={3} />

      <div className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight leading-tight">
            Template Unlocked. Let's Launch Your Store!
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Skip the dev timelines. Skip the endless theme tweaking.
            Connect your Shopify store now — and watch your products load instantly into a storefront that looks like you hired a $10K design team.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="storeDomain" className="font-mono text-sm font-bold uppercase">
              Shopify Store Domain
            </Label>
            <Input
              id="storeDomain"
              placeholder="your-store.myshopify.com"
              value={storeDomain}
              onChange={(e) => setStoreDomain(e.target.value)}
              className="font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="accessToken" className="font-mono text-sm font-bold uppercase">
              Storefront API Access Token
            </Label>
            <Input
              id="accessToken"
              type="password"
              placeholder="32-char hex token (Storefront API)"
              value={accessToken}
              onChange={(e) => setAccessToken(e.target.value)}
              className="font-mono"
            />
          </div>

          {/* Supporting line */}
          <p className="text-xs text-muted-foreground italic">
            This takes 60 seconds. One click from now, you'll have a store worth sharing.
          </p>

          {/* Connection Status */}
          <div className="flex items-center gap-3 p-4 border-[3px] border-foreground bg-background">
            <div
              className={cn(
                "w-4 h-4 rounded-full border-2 border-foreground transition-all",
                isShopifyConnected
                  ? "bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.5)]"
                  : connectionError
                  ? "bg-red-500"
                  : "bg-muted"
              )}
            />
            <span className="font-mono text-sm font-bold uppercase">
              {isShopifyConnected
                ? "Connected"
                : connectionError
                ? "Connection Failed"
                : "Not Connected"}
            </span>
          </div>

          {connectionError && (
            <p className="text-sm text-destructive font-mono">{connectionError}</p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={handleTestConnection}
            disabled={!storeDomain || !accessToken || isTesting}
            className="flex-1"
          >
            {isTesting ? "Testing..." : "Test Connection"}
          </Button>
          <Button
            variant="mint"
            onClick={handleNext}
            disabled={!isShopifyConnected}
            className="flex-1"
          >
            Next
          </Button>
        </div>

        {/* Demo store CTA — peer-level alternative to connecting */}
        <div className="pt-2 space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-[2px] bg-foreground/20" />
            <span className="font-mono text-xs uppercase text-muted-foreground">or</span>
            <div className="flex-1 h-[2px] bg-foreground/20" />
          </div>
          <Button
            type="button"
            variant="lavender"
            onClick={handleExploreDemo}
            className="w-full"
          >
            Browse the demo store →
          </Button>
          <p className="text-center text-xs text-muted-foreground font-mono">
            No Shopify account needed
          </p>
        </div>

        {import.meta.env.DEV && (
          <button
            onClick={() => setCurrentStep(2)}
            className="absolute top-4 right-4 px-2 py-1 text-xs font-mono bg-destructive text-destructive-foreground border border-foreground opacity-50 hover:opacity-100"
          >
            DEV: Skip →
          </button>
        )}
      </div>
    </div>
  );
}
