export type PaymentInitialization = {
  reference: string;
  accessCode: string | null;
  authorizationUrl: string | null;
};

export type VerifiedProviderPayment = {
  status: string;
  reference: string;
  amountPesewas: number;
  currency: string;
  providerTransactionId: string;
  payload: Record<string, unknown>;
};

export interface PaymentProviderAdapter {
  initialize(orderId: string, email: string, amountPesewas: number): Promise<PaymentInitialization>;
  verify(reference: string): Promise<VerifiedProviderPayment>;
}

export function paymentMatchesOrder(
  payment: Pick<VerifiedProviderPayment, "status" | "reference" | "amountPesewas" | "currency">,
  expected: { reference: string; amountPesewas: number; currency: string },
): boolean {
  return (
    payment.status === "success" &&
    payment.reference === expected.reference &&
    payment.amountPesewas === expected.amountPesewas &&
    payment.currency === expected.currency
  );
}

export function canFulfilOrder(input: { paidAt: string | null; status: string }): boolean {
  return input.paidAt !== null && (input.status === "paid" || input.status === "processing");
}

export async function getPaymentAdapter(_provider: string): Promise<PaymentProviderAdapter | null> {
  // Provider adapters are registered only after their secure account connection is completed.
  // With no adapter, checkout fails closed and no data fulfilment can be triggered.
  return null;
}
