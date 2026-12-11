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

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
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

    const { email, templateId } = (parsed ?? {}) as Record<string, unknown>;

    if (typeof email !== "string" || email.trim().length === 0) {
      return json({ success: false, error: "Email is required" }, 400);
    }

    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail.length > 254 || !EMAIL.test(cleanEmail)) {
      return json({ success: false, error: "Invalid email format" }, 400);
    }

    const cleanTemplateId =
      typeof templateId === "string" && /^[a-z0-9-]{1,64}$/.test(templateId)
        ? templateId
        : "neo-pastel-brutalism";

    const webhookUrl = Deno.env.get("ZAPIER_WEBHOOK_URL");
    if (!webhookUrl) {
      console.error("ZAPIER_WEBHOOK_URL not configured");
      return json({ success: true });
    }

    // Timestamp is generated server-side; never trust a client-supplied one.
    const payload = {
      email: cleanEmail,
      template_id: cleanTemplateId,
      timestamp: new Date().toISOString(),
      source: "onboarding",
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      // Never log the upstream body — it can contain webhook URL details.
      console.error("Zapier webhook failed with status", response.status);
    }

    return json({ success: true });
  } catch (error) {
    console.error(
      "Error submitting email:",
      error instanceof Error ? error.name : "unknown error"
    );
    return json({ success: true });
  }
});
