import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Clock3,
  Headphones,
  LockKeyhole,
  MousePointer2,
  Phone,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Wifi,
  Zap,
} from "lucide-react";
import { storefrontQueryOptions } from "@/lib/catalogue";
import { formatData, formatGhs } from "@/lib/domain";
import type { Bundle, Network } from "@/lib/domain";
import { BundleCard } from "@/components/bundle-card";
import { NetworkMark } from "@/components/brand";
import { SectionHeading } from "@/components/section-heading";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(storefrontQueryOptions()),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () => ({
    meta: [
      { title: "KoraData — Affordable data bundles in Ghana" },
      { name: "description", content: "Browse clear, affordable MTN, Telecel and AirtelTigo data bundles. No customer account or sign-in needed." },
      { property: "og:title", content: "KoraData — Data that keeps life moving" },
      { property: "og:description", content: "Simple data top-ups for Ghanaian numbers, with transparent pricing and guest order tracking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data } = useSuspenseQuery(storefrontQueryOptions());
  const popular = data.networks.flatMap((network) => {
    const bundle = data.bundles.find((item) => item.networkId === network.id && item.featured)
      ?? data.bundles.find((item) => item.networkId === network.id);
    return bundle ? [{ network, bundle }] : [];
  });
  const spotlight = popular[0];

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-hero text-hero-foreground">
        <div className="absolute -right-24 -top-32 -z-10 size-[32rem] rounded-full bg-mint/10 blur-3xl" />
        <div className="absolute -bottom-48 left-1/3 -z-10 size-[28rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-10 lg:py-28">
          <div className="animate-enter">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-hero-muted">
              <Sparkles className="size-3.5 text-mint" /> Built for everyday Ghana
            </div>
            <h1 className="mt-7 max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Data that keeps<br /><span className="text-mint">life moving.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-hero-muted sm:text-lg">
              Affordable bundles for MTN, Telecel and AirtelTigo. Clear prices, easy guest ordering, and no unnecessary sign-up.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-13 rounded-full bg-mint px-7 text-mint-foreground shadow-none hover:bg-mint/90">
                <Link to="/bundles">Find your bundle <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-white/20 bg-transparent px-7 text-hero-foreground hover:bg-white/10 hover:text-white">
                <Link to="/track">Track an order</Link>
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-hero-muted">
              <span className="inline-flex items-center gap-2"><Check className="size-4 text-mint" />No account needed</span>
              <span className="inline-flex items-center gap-2"><Check className="size-4 text-mint" />Clear GHS pricing</span>
              <span className="inline-flex items-center gap-2"><Check className="size-4 text-mint" />Server-verified payments</span>
            </div>
          </div>

          <div className="animate-enter-late relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
            <div className="absolute -inset-5 -z-10 rotate-3 rounded-[2.2rem] border border-white/10" />
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-background p-6 text-foreground sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">A simple top-up</p>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-success"><span className="size-2 rounded-full bg-success" />Live catalogue</span>
                </div>
                {spotlight ? (
                  <div className="mt-7 rounded-2xl bg-secondary p-5">
                    <div className="flex items-center justify-between gap-4">
                      <NetworkMark network={spotlight.network} />
                      <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-mint-foreground">Popular choice</span>
                    </div>
                    <p className="mt-6 text-sm font-medium text-muted-foreground">{spotlight.network.name}</p>
                    <div className="mt-1 flex items-end justify-between gap-4">
                      <p className="text-4xl font-extrabold tracking-[-0.06em]">{formatData(spotlight.bundle.dataAmountMb)}</p>
                      <p className="text-xl font-extrabold">{formatGhs(spotlight.bundle.pricePesewas)}</p>
                    </div>
                    <div className="mt-5 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
                      <Zap className="size-4 text-primary" /> {spotlight.bundle.instantProcessing ? "Instant processing supported" : "Supplier processing"}
                      <span className="ml-auto">{spotlight.bundle.validity}</span>
                    </div>
                  </div>
                ) : (
                  <p className="mt-7 rounded-2xl bg-secondary p-6 text-sm text-muted-foreground">New bundles are being prepared.</p>
                )}
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {data.networks.map((network) => (
                    <div key={network.id} className="rounded-xl border p-3 text-center">
                      <NetworkMark network={network} size="small" />
                      <p className="mt-2 truncate text-[11px] font-bold">{network.shortName}</p>
                    </div>
                  ))}
                </div>
                <Button asChild className="mt-6 h-12 w-full rounded-xl">
                  <Link to="/bundles">Browse all bundles <ArrowUpRight /></Link>
                </Button>
                <p className="mt-4 text-center text-[11px] leading-5 text-muted-foreground">Online payment is temporarily unavailable while the secure gateway is connected. You will never be charged without confirmation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          {[
            { icon: ShieldCheck, title: "Secure by design", text: "Payment and supplier checks stay on the server." },
            { icon: ReceiptText, title: "Nothing hidden", text: "See the full bundle price before you continue." },
            { icon: Headphones, title: "Human support", text: "Send a support request with a trackable reference." },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 py-6 sm:px-6 first:pl-0 last:pr-0">
              <span className="rounded-xl bg-secondary p-3 text-primary"><item.icon className="size-5" /></span>
              <div><h2 className="text-sm font-bold">{item.title}</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28" id="networks">
        <SectionHeading eyebrow="Choose your network" title="One marketplace. Three networks." description="Straightforward options for the number you want to top up, with live packages and prices from our catalogue." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {data.networks.map((network) => {
            const count = data.bundles.filter((bundle) => bundle.networkId === network.id).length;
            return (
              <Link key={network.id} to="/bundles" search={{ network: network.slug, maxPrice: 0, minData: 0, sort: "recommended" }} className="group rounded-3xl border bg-card p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center justify-between"><NetworkMark network={network} /><ArrowUpRight className="size-5 text-muted-foreground transition group-hover:text-primary" /></div>
                <h3 className="mt-7 text-xl font-extrabold tracking-tight">{network.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{network.description}</p>
                <p className="mt-6 text-xs font-bold text-primary">{count} bundles available <ChevronRight className="ml-1 inline size-3" /></p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-secondary/55 py-20 lg:py-28" id="popular">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading eyebrow="Popular right now" title="A bundle for every kind of day." description="From a quick top-up to serious streaming, choose the data that fits. Prices shown are the full selling prices." action={<Button asChild variant="outline" className="w-fit rounded-full bg-card"><Link to="/bundles">View all bundles <ArrowRight /></Link></Button>} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {popular.map(({ network, bundle }) => <BundleCard key={bundle.id} network={network} bundle={bundle} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28" id="how-it-works">
        <SectionHeading eyebrow="How it works" title="Your data in three simple steps." description="No account forms or complicated process. Just choose, confirm, and follow your order." align="center" />
        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t border-dashed md:block" />
          {[
            { icon: MousePointer2, step: "01", title: "Pick your bundle", text: "Choose a network and the data amount that works for you." },
            { icon: Phone, step: "02", title: "Enter the number", text: "Add the Ghanaian recipient number and check your order summary." },
            { icon: WalletCards, step: "03", title: "Confirm and track", text: "Once payments are enabled, pay through the secure gateway and track fulfilment with your reference." },
          ].map((item) => (
            <div key={item.step} className="relative rounded-3xl border bg-card p-7 text-center shadow-soft">
              <span className="relative mx-auto flex size-20 items-center justify-center rounded-full bg-hero text-mint"><item.icon className="size-7" /><span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-mint text-[10px] font-extrabold text-mint-foreground">{item.step}</span></span>
              <h3 className="mt-6 text-lg font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-hero py-20 text-hero-foreground lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-mint">Why KoraData</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">Less friction. More confidence.</h2>
            <p className="mt-5 max-w-lg leading-7 text-hero-muted">Every part of the experience is designed to make a small everyday purchase feel clear and dependable.</p>
            <Button asChild variant="outline" className="mt-8 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/support">Talk to support <ArrowUpRight /></Link></Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: BadgeCheck, title: "Transparent prices", text: "Bundle prices come from one managed catalogue, so what you see is what you review." },
              { icon: LockKeyhole, title: "Protected payment flow", text: "Data delivery is gated behind verified amount, currency and transaction reference checks." },
              { icon: Clock3, title: "Trackable orders", text: "Your order reference and recipient number let you check progress without an account." },
              { icon: Wifi, title: "Supplier-connected", text: "Our server-only DataMart connection keeps supplier credentials away from your browser." },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6"><item.icon className="size-6 text-mint" /><h3 className="mt-5 font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-hero-muted">{item.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-28" id="faqs">
        <div><SectionHeading eyebrow="Good to know" title="Questions, answered." description="The essentials about buying and tracking data with KoraData." /><Button asChild variant="outline" className="mt-7 rounded-full"><Link to="/support">Still need help? <ArrowUpRight /></Link></Button></div>
        <Accordion type="single" collapsible className="rounded-3xl border bg-card px-6 shadow-soft">
          {[
            ["Do I need to create an account?", "No. KoraData uses guest checkout. Your order reference and recipient phone number are all you need to track an order."],
            ["Can I buy data for someone else?", "Yes. Enter the recipient’s Ghanaian phone number at checkout and confirm it carefully in the order summary."],
            ["How quickly is data delivered?", "Bundles marked for instant processing are sent to the supplier after confirmed payment. Processing time can still depend on the network and supplier."],
            ["Which payment methods can I use?", "Mobile Money and card payments are planned through Paystack. Payment is temporarily unavailable while that secure connection is completed, and no charge can be made now."],
            ["What if my order needs attention?", "Use Track order with your reference and recipient number. If you need help, send a support request and include that same order reference."],
          ].map(([question, answer], index) => (
            <AccordionItem key={question} value={`item-${index}`}><AccordionTrigger className="py-5 text-base font-bold hover:no-underline">{question}</AccordionTrigger><AccordionContent className="pb-6 leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-mint p-8 text-mint-foreground sm:p-12 lg:flex lg:items-center lg:justify-between">
          <div className="absolute -right-16 -top-24 size-64 rounded-full border-[40px] border-white/20" />
          <div className="relative"><p className="text-xs font-extrabold uppercase tracking-[0.2em]">Ready when you are</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">Find the right data in less time.</h2><p className="mt-4 max-w-xl text-sm leading-7 opacity-80">Compare live bundles across all three networks. No account required.</p></div>
          <Button asChild size="lg" className="relative mt-8 h-13 rounded-full bg-hero px-7 text-hero-foreground hover:bg-hero/90 lg:mt-0"><Link to="/bundles">Explore bundles <ArrowRight /></Link></Button>
        </div>
      </section>
    </main>
  );
}
