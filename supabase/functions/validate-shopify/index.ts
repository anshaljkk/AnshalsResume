import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

// Only allow Shopify-owned hosts: prevents this endpoint being used as an
// open request proxy (SSRF) against arbitrary internal or external servers.
const SHOP_SUBDOMAIN = /^[a-z0-9][a-z0-9-]{0,58}[a-z0-9]$/;
// Storefront API access tokens are 32-char lowercase hex.
const STOREFRONT_TOKEN = /^[a-f0-9]{32}$/;

const MAX_BODY_BYTES = 2048;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ success: false, error: "Method not allowed" }, 405);
  }

  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return json({ success: false, error: "Request body too large" }, 413);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return json({ success: false, error: "Invalid JSON body" }, 400);
    }

    const { storeDomain, accessToken } = (parsed ?? {}) as Record<string, unknown>;

    if (typeof storeDomain !== "string" || typeof accessToken !== "string") {
      return json(
        { success: false, error: "Store domain and access token are required" },
        400
      );
    }

    // Normalize the domain: strip protocol, path, port, whitespace, trailing dot.
    let host = storeDomain.trim().toLowerCase();
    host = host.replace(/^https?:\/\//, "");
    host = host.split("/")[0].split("?")[0].split("#")[0].split(":")[0];
    host = host.replace(/\.+$/, "");

    if (host.endsWith(".myshopify.com")) {
      host = host.slice(0, -".myshopify.com".length);
    }

    if (!SHOP_SUBDOMAIN.test(host)) {
      return json(
        {
          success: false,
          error: "Enter a valid Shopify store domain (your-store.myshopify.com)",
        },
        400
      );
    }

    const token = accessToken.trim();
    if (!STOREFRONT_TOKEN.test(token)) {
      return json(
        {
          success: false,
          error:
            "Enter a valid Storefront API access token (32 hexadecimal characters)",
        },
        400
      );
    }

    const shopifyUrl = `https://${host}.myshopify.com/api/2024-01/graphql.json`;
    const query = `{ shop { name } }`;

    const response = await fetch(shopifyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query }),
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      // Do not echo upstream response bodies back to the caller or the logs.
      console.error("Shopify validation failed with status", response.status);
      return json({
        success: false,
        error: "Invalid credentials or store not found",
      });
    }

    const data = await response.json();

    if (data.errors) {
      console.error("Shopify validation returned GraphQL errors");
      return json({ success: false, error: "Invalid access token" });
    }

    const shopName = data?.data?.shop?.name;
    if (typeof shopName === "string" && shopName.length > 0) {
      return json({ success: true, shopName: shopName.slice(0, 200) });
    }

    return json({ success: false, error: "Could not verify store connection" });
  } catch (error) {
    console.error(
      "Error validating Shopify connection:",
      error instanceof Error ? error.name : "unknown error"
    );
    return json(
      { success: false, error: "An error occurred while validating the connection" },
      500
    );
  }
});
