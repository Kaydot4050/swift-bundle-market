import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { StorefrontData } from "./domain";

function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Public catalogue is not configured");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function readStorefront(): Promise<StorefrontData> {
  const client = publicClient();
  const [networksResult, bundlesResult, settingsResult] = await Promise.all([
    client.from("networks").select("*").eq("active", true).order("sort_order"),
    client.from("bundles").select("*").eq("active", true).order("sort_order"),
    client.from("site_settings").select("*").eq("id", 1).maybeSingle(),
  ]);
  if (networksResult.error) throw networksResult.error;
  if (bundlesResult.error) throw bundlesResult.error;
  if (settingsResult.error) throw settingsResult.error;

  return {
    networks: networksResult.data.map((network) => ({
      id: network.id,
      slug: network.slug,
      name: network.name,
      shortName: network.short_name,
      brandColor: network.brand_color,
      description: network.description,
      active: network.active,
      sortOrder: network.sort_order,
    })),
    bundles: bundlesResult.data.map((bundle) => ({
      id: bundle.id,
      networkId: bundle.network_id,
      name: bundle.name,
      dataAmountMb: bundle.data_amount_mb,
      validity: bundle.validity,
      description: bundle.description,
      pricePesewas: bundle.price_pesewas,
      costPesewas: bundle.cost_pesewas,
      active: bundle.active,
      featured: bundle.featured,
      instantProcessing: bundle.instant_processing,
      sortOrder: bundle.sort_order,
    })),
    settings: {
      businessName: settingsResult.data?.business_name ?? "KoraData",
      tagline: settingsResult.data?.tagline ?? "Data, delivered with confidence.",
      supportEmail: settingsResult.data?.support_email ?? null,
      supportPhone: settingsResult.data?.support_phone ?? null,
      whatsappNumber: settingsResult.data?.whatsapp_number ?? null,
      announcement: settingsResult.data?.announcement ?? null,
    },
  };
}
