import { createHmac } from "crypto";
import { getRequestIP } from "@tanstack/react-start/server";

export async function consumeRateLimit(action: string, limit: number, windowSeconds: number): Promise<boolean> {
  const ip = getRequestIP() ?? "unknown";
  const secret = process.env["LOVABLE_API_KEY"];
  if (!secret) throw new Error("Request protection is not configured");
  const key = createHmac("sha256", secret).update(`${action}:${ip}`).digest("hex");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("consume_rate_limit", {
    p_key: `${action}:${key}`,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });
  if (error) throw error;
  return data === true;
}

export function makeReference(prefix: "KD" | "KS"): string {
  const token = crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
  return `${prefix}-${new Date().getUTCFullYear()}-${token}`;
}
