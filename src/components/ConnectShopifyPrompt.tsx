import { Button } from "@/components/ui/button";
import { Store } from "lucide-react";
import { useShopify } from "@/contexts/ShopifyContext";

interface ConnectShopifyPromptProps {
  message?: string;
}

export function ConnectShopifyPrompt({ message = "Connect your Shopify store to view products" }: ConnectShopifyPromptProps) {
  const { disconnect, enterDemo } = useShopify();

  const handleReconnect = () => {
    // Clear all Shopify and onboarding state
    disconnect();
    localStorage.removeItem("onboarding_complete");
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 bg-muted border-[3px] border-foreground flex items-center justify-center mb-6">
        <Store className="w-10 h-10 text-muted-foreground" />
      </div>
      <h2 className="text-2xl md:text-3xl font-bold uppercase mb-3">
        Shopify Not Connected
      </h2>
      <p className="text-muted-foreground font-mono text-sm max-w-md mb-6">
        {message}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="mint" onClick={handleReconnect}>
          Connect Shopify Store
        </Button>
        <Button variant="outline" onClick={enterDemo}>
          Browse the demo store
        </Button>
      </div>
    </div>
  );
}
