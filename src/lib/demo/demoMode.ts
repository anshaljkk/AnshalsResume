import { useLocation } from "react-router-dom";
import { useShopify } from "@/contexts/ShopifyContext";

/**
 * The single source of truth for "are we in the public demo?".
 *
 * This template does not ship a separate `/demo/*` route tree — `/demo` is an
 * entry route that turns demo mode ON (`enterDemo()` in ShopifyContext, backed by
 * the `shopify_demo_mode` localStorage flag) and then drops the visitor into the
 * ordinary storefront routes. So demo-ness is a session flag, not a pathname, and
 * every component must read it HERE rather than re-deriving it — otherwise the
 * answer differs from one screen to the next.
 *
 * Because the demo shares its chrome with the real storefront, the leave
 * affordance has to differ: a demo visitor sees "Exit demo" (there is no session
 * to sign out of — this template has no auth at all), which clears demo mode and
 * returns them to the marketing landing.
 *
 * Known gap: `/demo/live` connects real Storefront credentials for a public
 * Shopify preview store, so it looks like an ordinary connection and is not
 * flagged as a demo once it redirects. If that route is ever promoted, mark it
 * here rather than adding a second demo flag somewhere else.
 */

/** Where "Exit demo" sends the visitor — the marketing landing, never a demo route. */
export const EXIT_DEMO_ROUTE = "/";

/** True while the visitor is in the public demo (demo mode on, or on a `/demo*` route). */
export function useIsDemo(): boolean {
  const path = useLocation().pathname.toLowerCase();
  const { isDemo } = useShopify();
  return isDemo || path === "/demo" || path.startsWith("/demo/");
}
