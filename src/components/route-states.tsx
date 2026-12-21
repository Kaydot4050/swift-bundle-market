import { useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <span className="rounded-2xl bg-destructive/10 p-4 text-destructive"><AlertCircle /></span>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">We couldn’t load this page</h1>
      <p className="mt-3 leading-7 text-muted-foreground">The catalogue may be temporarily unavailable. Please try again.</p>
      <Button className="mt-7 rounded-full" onClick={() => { router.invalidate(); reset(); }}>
        <RefreshCw /> Try again
      </Button>
    </main>
  );
}

export function RouteNotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="text-sm font-bold tracking-[0.2em] text-primary">404</p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">This page isn’t here</h1>
      <p className="mt-3 text-muted-foreground">Head back to the marketplace to find your next bundle.</p>
      <Button className="mt-7 rounded-full" onClick={() => window.history.back()}><ArrowLeft /> Go back</Button>
    </main>
  );
}
