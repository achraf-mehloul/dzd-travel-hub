import { Compass } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row lg:px-8">
        <div className="flex items-center gap-2 text-foreground">
          <Compass className="size-5 text-primary" />
          <span className="font-display text-lg font-bold">Template</span>
        </div>
        <p>Flights · Ferries · Hotels · Visa</p>
        <p>© 2026 Template. All rights reserved.</p>
      </div>
    </footer>
  );
}
