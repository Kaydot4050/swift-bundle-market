export type Network = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brandColor: string;
  description: string;
  active: boolean;
  sortOrder: number;
};

export type Bundle = {
  id: string;
  networkId: string;
  name: string;
  dataAmountMb: number;
  validity: string;
  description: string;
  pricePesewas: number;
  costPesewas: number;
  active: boolean;
  featured: boolean;
  instantProcessing: boolean;
  sortOrder: number;
};

export type SiteSettings = {
  businessName: string;
  tagline: string;
  supportEmail: string | null;
  supportPhone: string | null;
  whatsappNumber: string | null;
  announcement: string | null;
};

export type StorefrontData = {
  networks: Network[];
  bundles: Bundle[];
  settings: SiteSettings;
};

export type OrderStatus =
  | "awaiting_payment"
  | "payment_failed"
  | "paid"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

export type GuestOrderView = {
  id: string;
  reference: string;
  recipientPhone: string;
  customerName: string;
  customerEmail: string;
  networkName: string;
  bundleName: string;
  dataAmountMb: number;
  validity: string;
  totalPesewas: number;
  currency: string;
  status: OrderStatus;
  paymentProvider: string | null;
  paymentReference: string | null;
  paidAt: string | null;
  completedAt: string | null;
  createdAt: string;
  failureReason: string | null;
};

export const orderStatusLabels: Record<OrderStatus, string> = {
  awaiting_payment: "Awaiting payment",
  payment_failed: "Payment failed",
  paid: "Payment confirmed",
  processing: "Processing data",
  completed: "Data delivered",
  failed: "Needs attention",
  cancelled: "Cancelled",
};

export function normalizeGhanaPhone(value: string): string | null {
  const compact = value.trim().replace(/[\s().-]/g, "");
  if (/^0\d{9}$/.test(compact)) return `+233${compact.slice(1)}`;
  if (/^233\d{9}$/.test(compact)) return `+${compact}`;
  if (/^\+233\d{9}$/.test(compact)) return compact;
  return null;
}

export function formatData(megabytes: number): string {
  if (megabytes < 1024) return `${megabytes} MB`;
  const gigabytes = megabytes / 1024;
  return `${Number.isInteger(gigabytes) ? gigabytes : gigabytes.toFixed(1)} GB`;
}

export function formatGhs(pesewas: number): string {
  return `GH₵ ${(pesewas / 100).toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(value: string | null): string {
  if (!value) return "Not yet";
  return new Intl.DateTimeFormat("en-GH", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Accra",
  }).format(new Date(value));
}
