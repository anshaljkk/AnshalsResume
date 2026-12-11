import { isValidEmail } from "@/lib/sanitize";

export type SubscribeResult =
  | { status: "invalid"; title: string; description: string }
  | { status: "not-connected"; title: string; description: string }
  | { status: "subscribed"; title: string; description: string };

/**
 * Single entry point for every shopper email form (pop-up + "Join the Club").
 *
 * This template ships WITHOUT a mailing list, so it never claims a sign-up
 * happened. To collect emails, replace the "not-connected" branch with a call to
 * your list (Shopify Customer API `customerCreate` with `acceptsMarketing`, or a
 * Lovable Cloud table / function) and return `status: "subscribed"`.
 * See README → "Wiring the email forms".
 */
export async function subscribeEmail(
  email: string,
  opts: { isDemo: boolean },
): Promise<SubscribeResult> {
  const trimmed = email.trim();
  if (!isValidEmail(trimmed)) {
    return {
      status: "invalid",
      title: "Invalid email",
      description: "Please enter a valid email address.",
    };
  }
  if (opts.isDemo) {
    return {
      status: "not-connected",
      title: "Demo store",
      description: "This demo store doesn't collect emails.",
    };
  }
  return {
    status: "not-connected",
    title: "Sign-up not connected yet",
    description: "This store hasn't connected a mailing list, so your email wasn't saved.",
  };
}
