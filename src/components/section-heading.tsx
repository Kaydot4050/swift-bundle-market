import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, align = "left", action }: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between", align === "center" && "mx-auto max-w-2xl text-center sm:block")}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">{title}</h2>
        {description && <p className="mt-4 text-base leading-7 text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}
