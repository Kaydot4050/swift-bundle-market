import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import type { Network } from "@/lib/domain";
import { cn } from "@/lib/utils";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="KoraData home">
      <img
        src="/images/koradata-logo.png"
        alt=""
        width="40"
        height="40"
        fetchPriority="high"
        className="size-10 rounded-xl shadow-sm transition-transform duration-300 group-hover:-rotate-3"
      />
      <span className={cn("text-xl font-extrabold tracking-[-0.04em]", inverse && "text-white")}>
        Kora<span className="text-mint">Data</span>
      </span>
    </Link>
  );
}

export function NetworkMark({ network, size = "default" }: { network: Network; size?: "small" | "default" }) {
  const label = network.slug === "mtn" ? "MTN" : network.slug === "telecel" ? "T" : "at";
  return (
    <span
      aria-hidden="true"
      style={{ color: network.brandColor } as CSSProperties}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl bg-background font-extrabold tracking-[-0.06em] shadow-xs ring-1 ring-border",
        size === "small" ? "size-8 rounded-lg text-[10px]" : "size-11 text-xs",
      )}
    >
      {label}
    </span>
  );
}
