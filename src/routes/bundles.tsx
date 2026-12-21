import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { SearchX, SlidersHorizontal } from "lucide-react";
import { z } from "zod";
import { storefrontQueryOptions } from "@/lib/catalogue";
import { formatData } from "@/lib/domain";
import { BundleCard } from "@/components/bundle-card";
import { NetworkMark } from "@/components/brand";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const bundleSearchSchema = z.object({
  network: z.string().default("").catch(""),
  maxPrice: z.number().default(0).catch(0),
  minData: z.number().default(0).catch(0),
  sort: z.string().default("recommended").catch("recommended"),
});

export const Route = createFileRoute("/bundles")({
  validateSearch: bundleSearchSchema,
  loader: ({ context }) => context.queryClient.ensureQueryData(storefrontQueryOptions()),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  head: () => ({
    meta: [
      { title: "Data bundles & prices — KoraData" },
      { name: "description", content: "Compare live MTN, Telecel and AirtelTigo data bundle sizes and prices in Ghana." },
      { property: "og:title", content: "Browse Ghana data bundles — KoraData" },
      { property: "og:description", content: "Filter by network, price and data volume to find the right bundle." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BundlesPage,
});

function BundlesPage() {
  const { data } = useSuspenseQuery(storefrontQueryOptions());
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeNetwork = data.networks.some((network) => network.slug === search.network) ? search.network : "";
  const maxPrice = [0, 1000, 2500, 5000, 10000].includes(search.maxPrice) ? search.maxPrice : 0;
  const minData = [0, 1024, 5120, 10240, 20480].includes(search.minData) ? search.minData : 0;
  const sort = ["recommended", "price-low", "price-high", "data-high"].includes(search.sort) ? search.sort : "recommended";

  const visibleBundles = useMemo(() => {
    const filtered = data.bundles.filter((bundle) => {
      const network = data.networks.find((item) => item.id === bundle.networkId);
      return (!activeNetwork || network?.slug === activeNetwork)
        && (!maxPrice || bundle.pricePesewas <= maxPrice)
        && (!minData || bundle.dataAmountMb >= minData);
    });
    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.pricePesewas - b.pricePesewas;
      if (sort === "price-high") return b.pricePesewas - a.pricePesewas;
      if (sort === "data-high") return b.dataAmountMb - a.dataAmountMb;
      return Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder;
    });
  }, [data, activeNetwork, maxPrice, minData, sort]);

  function resetFilters() {
    void navigate({ to: ".", search: { network: "", maxPrice: 0, minData: 0, sort: "recommended" } });
  }

  return (
    <main>
      <section className="border-b bg-secondary/50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Live bundle catalogue</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.055em] sm:text-5xl">Find your perfect data match.</h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">Compare clear prices across MTN, Telecel and AirtelTigo. Every package below comes from the managed KoraData catalogue.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
        <div className="rounded-3xl border bg-card p-5 shadow-soft sm:p-6">
          <div className="flex items-center gap-2 text-sm font-bold"><SlidersHorizontal className="size-4 text-primary" />Filter bundles</div>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter by network">
            <Button variant={!activeNetwork ? "default" : "secondary"} size="sm" className="rounded-full" aria-pressed={!activeNetwork} onClick={() => void navigate({ to: ".", search: (prev) => ({ ...prev, network: "" }) })}>All networks</Button>
            {data.networks.map((network) => (
              <Button key={network.id} variant={activeNetwork === network.slug ? "default" : "secondary"} size="sm" className="rounded-full" aria-pressed={activeNetwork === network.slug} onClick={() => void navigate({ to: ".", search: (prev) => ({ ...prev, network: network.slug }) })}>
                <NetworkMark network={network} size="small" />{network.shortName}
              </Button>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-xs font-semibold text-muted-foreground">Maximum price
              <Select value={String(maxPrice)} onValueChange={(value) => void navigate({ to: ".", search: (prev) => ({ ...prev, maxPrice: Number(value) }) })}>
                <SelectTrigger className="h-11 rounded-xl" aria-label="Maximum price"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="0">Any price</SelectItem><SelectItem value="1000">Up to GH₵ 10</SelectItem><SelectItem value="2500">Up to GH₵ 25</SelectItem><SelectItem value="5000">Up to GH₵ 50</SelectItem><SelectItem value="10000">Up to GH₵ 100</SelectItem></SelectContent>
              </Select>
            </label>
            <label className="grid gap-2 text-xs font-semibold text-muted-foreground">Minimum data
              <Select value={String(minData)} onValueChange={(value) => void navigate({ to: ".", search: (prev) => ({ ...prev, minData: Number(value) }) })}>
                <SelectTrigger className="h-11 rounded-xl" aria-label="Minimum data"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="0">Any size</SelectItem><SelectItem value="1024">1 GB or more</SelectItem><SelectItem value="5120">5 GB or more</SelectItem><SelectItem value="10240">10 GB or more</SelectItem><SelectItem value="20480">20 GB or more</SelectItem></SelectContent>
              </Select>
            </label>
            <label className="grid gap-2 text-xs font-semibold text-muted-foreground">Sort by
              <Select value={sort} onValueChange={(value) => void navigate({ to: ".", search: (prev) => ({ ...prev, sort: value }) })}>
                <SelectTrigger className="h-11 rounded-xl" aria-label="Sort bundles"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="recommended">Recommended</SelectItem><SelectItem value="price-low">Price: low to high</SelectItem><SelectItem value="price-high">Price: high to low</SelectItem><SelectItem value="data-high">Data: high to low</SelectItem></SelectContent>
              </Select>
            </label>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" aria-live="polite"><strong className="text-foreground">{visibleBundles.length}</strong> {visibleBundles.length === 1 ? "bundle" : "bundles"} found</p>
          {(activeNetwork || maxPrice || minData || sort !== "recommended") && <Button variant="ghost" size="sm" onClick={resetFilters}>Reset filters</Button>}
        </div>

        {visibleBundles.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed bg-card px-6 py-20 text-center"><SearchX className="mx-auto size-8 text-muted-foreground" /><h2 className="mt-5 text-xl font-extrabold">No bundles match those filters</h2><p className="mt-3 text-sm text-muted-foreground">Try a different price, size or network.</p><Button className="mt-6 rounded-full" onClick={resetFilters}>Show all bundles</Button></div>
        ) : (
          <div className="mt-6 space-y-14">
            {data.networks.filter((network) => !activeNetwork || network.slug === activeNetwork).map((network) => {
              const networkBundles = visibleBundles.filter((bundle) => bundle.networkId === network.id);
              if (!networkBundles.length) return null;
              return (
                <section key={network.id} aria-labelledby={`network-${network.slug}`}>
                  <div className="mb-6 flex items-center gap-4"><NetworkMark network={network} /><div><h2 id={`network-${network.slug}`} className="text-xl font-extrabold">{network.name}</h2><p className="mt-1 text-sm text-muted-foreground">{networkBundles.length} {networkBundles.length === 1 ? "option" : "options"} · {formatData(Math.min(...networkBundles.map((bundle) => bundle.dataAmountMb)))} to {formatData(Math.max(...networkBundles.map((bundle) => bundle.dataAmountMb)))}</p></div></div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{networkBundles.map((bundle) => <BundleCard key={bundle.id} bundle={bundle} network={network} />)}</div>
                </section>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
