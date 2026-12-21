import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu } from "lucide-react";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigation = [
  { label: "Buy data", to: "/bundles" as const },
  { label: "Track order", to: "/track" as const },
  { label: "Support", to: "/support" as const },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl print:hidden">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Brand />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Button key={item.to} variant="ghost" asChild className="rounded-full px-5">
              <Link to={item.to} activeProps={{ className: "bg-secondary" }}>
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden rounded-full pr-4 sm:inline-flex">
            <Link to="/bundles">
              Buy data <ArrowUpRight />
            </Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full md:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[88%] max-w-sm">
              <SheetHeader className="mt-4">
                <SheetTitle><Brand /></SheetTitle>
                <SheetDescription>Affordable data, without the runaround.</SheetDescription>
              </SheetHeader>
              <nav className="mt-8 grid gap-2" aria-label="Mobile navigation">
                {navigation.map((item) => (
                  <SheetClose key={item.to} asChild>
                    <Link
                      to={item.to}
                      className="flex items-center justify-between rounded-2xl bg-secondary px-5 py-4 text-base font-semibold"
                    >
                      {item.label}<ArrowUpRight className="size-4" />
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <p className="absolute inset-x-6 bottom-8 text-sm text-muted-foreground">
                No sign-in. No hidden charges. Just data.
              </p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
