import { useCallback } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useShopify } from "@/contexts/ShopifyContext";
import { EXIT_DEMO_ROUTE, useIsDemo } from "@/lib/demo/demoMode";

/**
 * The demo's leave affordance. It sits in SiteFrame — the universal shell — so a
 * demo visitor can get out from any screen, not just the one they entered on.
 *
 * This template has no auth, so there is never a "Sign out" to swap for: on the
 * demo the control is "Exit demo", and off the demo there is no control at all.
 * Demo-ness comes from useIsDemo() only — never re-derive it from the pathname.
 *
 * Leaving must actually leave: demo mode is a persisted flag, so the click clears
 * it (disconnect()) before navigating to EXIT_DEMO_ROUTE. Navigating alone would
 * keep the seeded catalog in place and the visitor would still be in the demo.
 */
const ExitDemoButton = () => {
  const isDemo = useIsDemo();
  const { disconnect } = useShopify();
  const navigate = useNavigate();

  const handleExit = useCallback(() => {
    disconnect();
    navigate(EXIT_DEMO_ROUTE);
  }, [disconnect, navigate]);

  if (!isDemo) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleExit}
      className="fixed top-4 right-20 md:right-4 z-[60] flex items-center gap-2 h-12 px-4 bg-foreground text-background rounded-xl border-[3px] border-foreground font-bold uppercase text-xs tracking-wide shadow-[3px_3px_0_0_hsl(var(--primary))] transition-transform hover:scale-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_hsl(var(--primary))]"
    >
      <X className="w-4 h-4" />
      Exit demo
    </button>
  );
};

export default ExitDemoButton;
