import { z } from "zod";

// Server-only: the connection key authenticates to Lovable, not directly to DataMart.
const gatewayUrl = "https://connector-gateway.lovable.dev/udc_datamart_ghana";
const networkSchema = z.enum(["YELLO", "TELECEL", "AT_PREMIUM"]);
export type DataMartNetwork = z.infer<typeof networkSchema>;

const packageSchema = z.object({
  capacity: z.number().positive(),
  mb: z.number().positive(),
  network: networkSchema,
  price: z.number().nonnegative(),
});
const packagesSchema = z.object({
  status: z.literal("success"),
  pricingTier: z.string().optional(),
  data: z.record(networkSchema, z.array(packageSchema)),
});
const balanceSchema = z.object({
  status: z.literal("success"),
  data: z.object({ balance: z.number().nonnegative(), currency: z.literal("GHS") }),
});
const orderSchema = z.object({
  status: z.literal("success"),
  data: z.object({
    reference: z.string(),
    orderStatus: z.enum(["pending", "waiting", "processing", "completed", "failed", "refunded", "cancelled"]),
    phoneNumber: z.string(),
    network: networkSchema,
    capacity: z.number().positive(),
    price: z.number().nonnegative(),
  }),
});

async function readDataMart(path: string): Promise<unknown> {
  const appKey = process.env["LOVABLE_API_KEY"];
  const connectionKey = process.env["UDC_DATAMART_GHANA_API_KEY"];
  if (!appKey || !connectionKey) throw new Error("DataMart is not connected.");
  const response = await fetch(`${gatewayUrl}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${appKey}`,
      "X-Connection-Api-Key": connectionKey,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  // Never expose upstream bodies: they can include account or recipient details.
  if (!response.ok) throw new Error(`DataMart request failed (HTTP ${response.status}).`);
  return response.json();
}

export async function readDataMartPackages(network?: DataMartNetwork) {
  const query = network === undefined ? "" : `?network=${networkSchema.parse(network)}`;
  const result = packagesSchema.parse(await readDataMart(`/data-packages${query}`));
  return result.data;
}

// Private supplier data. Call only from server code after authorizing staff or
// verifying ownership of the application's order; do not expose public RPCs.
export async function readDataMartBalance() {
  return balanceSchema.parse(await readDataMart("/balance")).data;
}

export async function readDataMartOrder(reference: string) {
  const validated = z.string().trim().min(1).max(128).parse(reference);
  return orderSchema.parse(await readDataMart(`/order-status/${encodeURIComponent(validated)}`)).data;
}

// No purchase endpoint is exposed here. Paid-order submission must be wired to
// persisted, verified payment records and a persistent fulfilment idempotency key.