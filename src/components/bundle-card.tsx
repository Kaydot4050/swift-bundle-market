import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Zap } from "lucide-react";
import type { Bundle, Network } from "@/lib/domain";
import { formatData, formatGhs } from "@/lib/domain";
import { NetworkMark } from "./brand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function BundleCard({ bundle, network }: { bundle: Bundle; network: Network }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      {bundle.featured && <div className="absolute inset-x-0 top-0 h-1 bg-mint" />}
      <div className="flex items-start justify-between gap-4">
        <NetworkMark network={network} />
        <div className="flex flex-wrap justify-end gap-2">
          {bundle.featured && <Badge className="rounded-full bg-mint text-mint-foreground hover:bg-mint">Popular</Badge>}
          {bundle.instantProcessing && (
            <Badge variant="secondary" className="rounded-full"><Zap className="mr-1 size-3" />Instant processing</Badge>
          )}
        </div>
      </div>
      <div className="mt-7">
        <p className="text-sm font-semibold text-muted-foreground">{network.name}</p>
        <h3 className="mt-1 text-3xl font-extrabold tracking-[-0.05em]">{formatData(bundle.dataAmountMb)}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{bundle.description}</p>
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
        <Check className="size-4 text-primary" /> {bundle.validity}
      </div>
      <div className="mt-auto flex items-end justify-between gap-4 pt-7">
        <div>
          <p className="text-xs text-muted-foreground">Total price</p>
          <p className="mt-1 text-xl font-extrabold tracking-tight">{formatGhs(bundle.pricePesewas)}</p>
        </div>
        <Button asChild className="rounded-full pr-3">
          <Link to="/checkout" search={{ bundle: bundle.id }} aria-label={`Buy ${formatData(bundle.dataAmountMb)} for ${network.shortName}`}>
            Buy now <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </article>
  );
}
