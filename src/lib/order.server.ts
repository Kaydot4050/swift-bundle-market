import { notifyOwner } from "@lovable.dev/email-js";
import type { GuestOrderView, OrderStatus } from "./domain";
import { normalizeGhanaPhone } from "./domain";
import { consumeRateLimit, makeReference } from "./security.server";
import type { SupportInput, TrackOrderInput } from "./validation";

export async function findGuestOrder(input: TrackOrderInput): Promise<GuestOrderView | null> {
  const allowed = await consumeRateLimit("track-order", 12, 15 * 60);
  if (!allowed) throw new Error("Too many tracking attempts. Please try again in 15 minutes.");

  const recipientPhone = normalizeGhanaPhone(input.recipientPhone);
  if (!recipientPhone) return null;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select("*")
    .eq("reference", input.reference)
    .eq("recipient_phone", recipientPhone)
    .maybeSingle();

  if (error) {
    console.error("Guest order lookup failed", error);
    throw new Error("We couldn't check that order right now. Please try again.");
  }
  if (!data) return null;

  return {
    id: data.id,
    reference: data.reference,
    recipientPhone: data.recipient_phone,
    customerName: "",
    customerEmail: "",
    networkName: data.network_name,
    bundleName: data.bundle_name,
    dataAmountMb: data.data_amount_mb,
    validity: data.validity,
    totalPesewas: data.total_pesewas,
    currency: data.currency,
    status: data.status as OrderStatus,
    paymentProvider: data.payment_provider,
    paymentReference: data.payment_reference,
    paidAt: data.paid_at,
    completedAt: data.completed_at,
    createdAt: data.created_at,
    failureReason: data.failure_reason,
  };
}

export async function createSupportSubmission(
  input: SupportInput,
): Promise<{ reference: string }> {
  let allowed = true;
  try {
    allowed = await consumeRateLimit("support", 5, 60 * 60);
  } catch (error) {
    // Attempt limits are best-effort: a limiter outage must not lose a real enquiry.
    console.error("Support attempt limit unavailable", error);
  }
  if (!allowed) throw new Error("Too many messages from this connection. Please try again later.");

  const recipientPhone = input.phone ? normalizeGhanaPhone(input.phone) : null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  let orderId: string | null = null;
  if (input.orderReference) {
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .select("id")
      .eq("reference", input.orderReference)
      .maybeSingle();
    if (orderError) console.error("Support order association failed", orderError);
    orderId = order?.id ?? null;
  }

  const reference = makeReference("KS");
  const { data: submission, error } = await supabaseAdmin
    .from("support_submissions")
    .insert({
      reference,
      name: input.name,
      email: input.email,
      phone: recipientPhone,
      subject: input.subject,
      message: input.message,
      order_id: orderId,
      bot_trap: input.trap.length > 0,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Support submission failed", error);
    throw new Error("Your message couldn't be saved. Please try again.");
  }

  if (!input.trap) {
    await notifyOwner(
      {
        subject: "New KoraData support request",
        text: `Reference: ${reference}\nName: ${input.name}\nEmail: ${input.email}\nPhone: ${recipientPhone ?? "Not provided"}\nOrder: ${input.orderReference || "Not provided"}\nSubject: ${input.subject}\n\n${input.message}`,
        replyTo: input.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `koradata-support-${submission.id}`,
      },
    );
  }

  return { reference };
}
