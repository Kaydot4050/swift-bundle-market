import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Info, LockKeyhole, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { storefrontQueryOptions } from "@/lib/catalogue";
import { formatData, formatGhs } from "@/lib/domain";
import { ghanaPhoneSchema } from "@/lib/validation";
import { NetworkMark } from "@/components/brand";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const checkoutSearchSchema = z.object({ bundle: z.string().default("").catch("") });
const detailsSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  recipientPhone: ghanaPhoneSchema,
});
type Details = z.infer<typeof detailsSchema>;
type ErrorMap = Partial<Record<keyof Details, string>>;

export const Route = createFileRoute("/checkout")({
  validateSearch: checkoutSearchSchema,
  loader: ({ context }) => context.queryClient.ensureQueryData(storefrontQueryOptions()),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () => ({
    meta: [
      { title: "Review your data order — KoraData" },
      { name: "description", content: "Confirm your KoraData bundle, recipient number and total before secure payment." },
      { property: "og:title", content: "Review your KoraData order" },
      { property: "og:description", content: "A clear guest checkout for Ghana data bundles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { data } = useSuspenseQuery(storefrontQueryOptions());
  const { bundle: bundleId } = Route.useSearch();
  const bundle = data.bundles.find((item) => item.id === bundleId);
  const network = bundle ? data.networks.find((item) => item.id === bundle.networkId) : undefined;
  const [details, setDetails] = useState<Details>({ fullName: "", email: "", recipientPhone: "" });
  const [errors, setErrors] = useState<ErrorMap>({});
  const [reviewing, setReviewing] = useState(false);

  function reviewOrder(event: FormEvent) {
    event.preventDefault();
    const result = detailsSchema.safeParse(details);
    if (!result.success) {
      const nextErrors: ErrorMap = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Details | undefined;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setDetails(result.data);
    setErrors({});
    setReviewing(true);
  }

  if (!bundle || !network) {
    return (
      <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Choose a bundle first</h1>
        <p className="mt-4 leading-7 text-muted-foreground">Browse the live catalogue and select the data package you want to review.</p>
        <Button asChild className="mt-7 rounded-full"><Link to="/bundles">Browse bundles <ArrowRight /></Link></Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10 lg:py-20">
      <Link to="/bundles" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Back to bundles</Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <section>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Guest checkout</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.05em]">{reviewing ? "Review your order" : "Who is this data for?"}</h1>
          <p className="mt-4 leading-7 text-muted-foreground">No account needed. Check every detail before payment.</p>

          <div className="mt-8 flex items-center gap-3 text-xs font-bold">
            <span className={`rounded-full px-4 py-2 ${!reviewing ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>1. Your details</span>
            <span className="h-px w-8 bg-border" /><span className={`rounded-full px-4 py-2 ${reviewing ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>2. Review</span>
            <span className="h-px w-8 bg-border" /><span className="rounded-full bg-secondary px-4 py-2">3. Payment</span>
          </div>

          {!reviewing ? (
            <form onSubmit={reviewOrder} noValidate className="mt-8 rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
              <div className="grid gap-5">
                <div className="grid gap-2"><Label htmlFor="fullName">Your full name</Label><Input id="fullName" autoComplete="name" className="h-12 rounded-xl" value={details.fullName} onChange={(event) => setDetails((prev) => ({ ...prev, fullName: event.target.value }))} aria-invalid={Boolean(errors.fullName)} />{errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}</div>
                <div className="grid gap-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" autoComplete="email" className="h-12 rounded-xl" placeholder="you@example.com" value={details.email} onChange={(event) => setDetails((prev) => ({ ...prev, email: event.target.value }))} aria-invalid={Boolean(errors.email)} />{errors.email && <p className="text-xs text-destructive">{errors.email}</p>}</div>
                <div className="grid gap-2"><Label htmlFor="recipientPhone">Recipient’s Ghana phone number</Label><Input id="recipientPhone" type="tel" inputMode="tel" autoComplete="tel" className="h-12 rounded-xl" placeholder="024 123 4567" value={details.recipientPhone} onChange={(event) => setDetails((prev) => ({ ...prev, recipientPhone: event.target.value }))} aria-invalid={Boolean(errors.recipientPhone)} /><p className="text-xs text-muted-foreground">This is the number that will receive the data.</p>{errors.recipientPhone && <p className="text-xs text-destructive">{errors.recipientPhone}</p>}</div>
              </div>
              <Button type="submit" size="lg" className="mt-7 h-12 w-full rounded-xl">Review order <ArrowRight /></Button>
            </form>
          ) : (
            <div className="mt-8 rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3 rounded-2xl bg-secondary p-4"><span className="rounded-full bg-success p-1 text-primary-foreground"><Check className="size-4" /></span><p className="text-sm font-semibold">Your details passed validation</p></div>
              <dl className="mt-6 grid gap-5 text-sm">
                <div className="flex justify-between gap-5"><dt className="text-muted-foreground">Customer</dt><dd className="text-right font-semibold">{details.fullName}<br /><span className="font-normal text-muted-foreground">{details.email}</span></dd></div>
                <div className="flex justify-between gap-5"><dt className="text-muted-foreground">Recipient</dt><dd className="font-semibold">{details.recipientPhone}</dd></div>
                <div className="flex justify-between gap-5"><dt className="text-muted-foreground">Network</dt><dd className="font-semibold">{network.name}</dd></div>
                <div className="flex justify-between gap-5"><dt className="text-muted-foreground">Bundle</dt><dd className="font-semibold">{formatData(bundle.dataAmountMb)} · {bundle.validity}</dd></div>
              </dl>
              <div className="mt-7 rounded-2xl border border-warning/30 bg-warning/10 p-4 text-sm leading-6"><div className="flex gap-3"><Info className="mt-0.5 size-5 shrink-0 text-warning" /><p><strong>Payment isn’t connected yet.</strong><br />Paystack Mobile Money and card payments will appear here once connected. Your order has not been placed and you have not been charged.</p></div></div>
              <Button type="button" disabled size="lg" className="mt-6 h-12 w-full rounded-xl"><LockKeyhole />Payment unavailable</Button>
              <Button type="button" variant="ghost" className="mt-3 w-full" onClick={() => setReviewing(false)}><ArrowLeft />Edit details</Button>
            </div>
          )}
        </section>

        <aside className="rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:p-8">
          <p className="text-sm font-bold">Order summary</p>
          <div className="mt-6 rounded-2xl bg-secondary p-5"><div className="flex items-center justify-between"><NetworkMark network={network} /><span className="text-xs font-semibold text-muted-foreground">{network.name}</span></div><p className="mt-6 text-4xl font-extrabold tracking-[-0.05em]">{formatData(bundle.dataAmountMb)}</p><p className="mt-2 text-sm text-muted-foreground">{bundle.name} · {bundle.validity}</p></div>
          <dl className="mt-6 grid gap-4 text-sm"><div className="flex justify-between"><dt className="text-muted-foreground">Bundle price</dt><dd className="font-semibold">{formatGhs(bundle.pricePesewas)}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Service fee</dt><dd className="font-semibold">{formatGhs(0)}</dd></div><div className="flex justify-between border-t pt-4 text-base"><dt className="font-bold">Total</dt><dd className="font-extrabold">{formatGhs(bundle.pricePesewas)}</dd></div></dl>
          <div className="mt-6 flex gap-3 border-t pt-6 text-xs leading-5 text-muted-foreground"><ShieldCheck className="size-5 shrink-0 text-primary" /><p>Your payment status will always be verified on the server before any data is ordered.</p></div>
        </aside>
      </div>
    </main>
  );
}
