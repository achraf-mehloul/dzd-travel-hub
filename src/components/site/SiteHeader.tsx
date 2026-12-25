import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";

// Pages are added one by one; items without `to` are not built yet.
const nav: { label: string; to?: "/" | "/flights" | "/ferries" | "/hotels" | "/visa" }[] = [
  { label: "Home", to: "/" },
  { label: "Flights", to: "/flights" },
  { label: "Ferries", to: "/ferries" },
  { label: "Hotels", to: "/hotels" },
  { label: "Visa", to: "/visa" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <Compass className="size-7 text-primary" />
          <span className="font-display text-2xl font-semibold tracking-wide uppercase">Template</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className="text-foreground/85 transition-colors hover:text-primary"
                activeProps={{ className: "text-primary font-bold" }}
                activeOptions={{ exact: true, includeSearch: false }}
              >
                {item.label}
              </Link>
            ) : (
              <span key={item.label} title="Coming soon" className="cursor-default text-foreground/60">
                {item.label}
              </span>
            ),
          )}
        </nav>
        <a
          href="#search"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
        >
          Plan Your Trip
        </a>
      </div>
    </header>
  );
}
