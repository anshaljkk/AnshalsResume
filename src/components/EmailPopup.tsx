import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { useOnboarding } from "@/components/onboarding/OnboardingContext";
import { useShopify } from "@/contexts/ShopifyContext";
import { subscribeEmail } from "@/lib/subscribeEmail";

export const EmailPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  // The pop-up opens on a timer (no trigger), so remember what had focus to restore it.
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const { isOnboardingComplete } = useOnboarding();
  const { isDemo } = useShopify();

  useEffect(() => {
    if (!isOnboardingComplete) return;
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem("hasSeenEmailPopup")) {
        returnFocusRef.current = document.activeElement as HTMLElement | null;
        setIsOpen(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [isOnboardingComplete]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) sessionStorage.setItem("hasSeenEmailPopup", "true");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await subscribeEmail(email, { isDemo });
    toast({
      title: result.title,
      description: result.description,
      variant: result.status === "invalid" ? "destructive" : undefined,
    });
    if (result.status !== "invalid") handleOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        aria-modal="true"
        onCloseAutoFocus={(e) => {
          const el = returnFocusRef.current;
          if (el && document.contains(el) && el !== document.body) {
            e.preventDefault();
            el.focus();
          }
        }}
        className="z-[9999] bg-background border-4 border-foreground p-8 max-w-md rounded-none shadow-[8px_8px_0px_0px_hsl(var(--foreground))]">
        <div className="text-center space-y-4">
          <DialogTitle className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-center">
            Get Exclusive Offers
          </DialogTitle>
          <DialogDescription className="font-mono text-sm text-muted-foreground text-center">
            Sign up for early access to new drops, special discounts, and more.
          </DialogDescription>
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <Input
              type="email"
              aria-label="Email address"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border-2 border-foreground font-mono text-center"
            />
            <Button
              type="submit"
              className="w-full font-mono uppercase tracking-wider font-bold border-2 border-foreground shadow-[4px_4px_0px_0px_hsl(var(--foreground))] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_hsl(var(--foreground))] transition-all"
            >
              Sign Me Up
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
