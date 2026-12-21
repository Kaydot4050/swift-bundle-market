import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="bg-hero text-hero-foreground print:hidden">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand inverse />
            <p className="mt-5 max-w-sm text-sm leading-7 text-hero-muted">
              Simple, transparent data bundles for MTN, Telecel and AirtelTigo numbers in Ghana.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-hero-muted">
              <ShieldCheck className="size-4 text-mint" /> Payment verification happens on the server
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold">Marketplace</h2>
            <div className="mt-5 grid gap-3 text-sm text-hero-muted">
              <Link to="/bundles" className="transition-colors hover:text-mint">Browse bundles</Link>
              <Link to="/track" className="transition-colors hover:text-mint">Track an order</Link>
              <Link to="/support" className="transition-colors hover:text-mint">Customer support</Link>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold">Need a hand?</h2>
            <p className="mt-5 text-sm leading-6 text-hero-muted">Send the details through our secure support form.</p>
            <Link to="/support" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-mint">
              Get support <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-hero-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} KoraData. Built for Ghana.</p>
          <p>Independent marketplace. Network names belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
