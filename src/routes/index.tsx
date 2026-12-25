import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowLeftRight,
  BadgeCheck,
  CalendarDays,
  CalendarCheck,
  FileCheck2,
  Headset,
  Hotel,
  Lock,
  MapPin,
  Plane,
  Ship,
  Star,
  Users,
} from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import heroVideo from "@/assets/coast-loop.mp4.asset.json";
import { destinations, flightDeals } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Template | Flights, Ferries, Hotels & Visa" },
      {
        name: "description",
        content: "Book flights, ferry tickets and hotels, and apply for your visa in one place, with clear prices in DZD.",
      },
      { property: "og:title", content: "Template | Travel Agency" },
      { property: "og:description", content: "Flights, ferries, hotels and visas in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tabs = [
  { id: "flights", label: "Flights", icon: Plane, from: "Algiers (ALG)", to: "Istanbul (IST)", cta: "Search Flights" },
  { id: "ferries", label: "Ferries", icon: Ship, from: "Port of Algiers", to: "Marseille", cta: "Search Ferries" },
  { id: "hotels", label: "Hotels", icon: Hotel, from: "Dubai, UAE", to: "4-star hotel", cta: "Search Hotels" },
  { id: "visa", label: "Visa", icon: FileCheck2, from: "Algerian", to: "Türkiye, tourist", cta: "Start Visa Request" },
] as const;

const tabRoutes = { flights: "/flights", ferries: "/ferries", hotels: "/hotels", visa: "/visa" } as const;

const fieldLabels: Record<(typeof tabs)[number]["id"], [string, string]> = {
  flights: ["From", "To"],
  ferries: ["Departure port", "Arrival port"],
  hotels: ["Destination", "Category"],
  visa: ["Nationality", "Destination & visa type"],
};

const perks = [
  { icon: BadgeCheck, title: "Best Price", text: "Guarantee" },
  { icon: Headset, title: "24/7 Travel", text: "Support" },
  { icon: CalendarCheck, title: "Flexible", text: "Bookings" },
  { icon: Lock, title: "Secure", text: "Payments" },
];

const stats = [
  { value: "+500", label: "Destinations" },
  { value: "+10K", label: "Happy Travelers" },
  { value: "+150", label: "Travel Experts" },
  { value: "4.9", label: "Average Rating" },
];

function SearchCard() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("flights");
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  const labels = fieldLabels[tab.id];
  const navigate = useNavigate();
  return (
    <form
      id="search"
      onSubmit={(e) => {
        e.preventDefault();
        void navigate({ to: tabRoutes[active] });
      }}
      className="glass-panel w-full max-w-sm rounded-3xl p-6 shadow-2xl"
    >
      <h2 className="font-display text-2xl font-bold">Where to next?</h2>
      <p className="mt-1 text-sm text-muted-foreground">Find your perfect escape</p>
      <div className="mt-5 grid grid-cols-4 gap-1 border-b border-border" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={`flex flex-col items-center gap-1.5 border-b-2 pb-3 text-xs transition-colors ${
              t.id === active
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <t.icon className="size-4" />
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        <label className="block rounded-xl border border-border bg-background/40 px-4 py-2.5">
          <span className="text-xs text-muted-foreground">{labels[0]}</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            <input key={tab.id + "a"} defaultValue={tab.from} className="w-full bg-transparent text-sm outline-hidden" />
            <ArrowLeftRight className="size-4 shrink-0 text-muted-foreground" />
          </span>
        </label>
        <label className="block rounded-xl border border-border bg-background/40 px-4 py-2.5">
          <span className="text-xs text-muted-foreground">{labels[1]}</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            <input key={tab.id + "b"} defaultValue={tab.to} className="w-full bg-transparent text-sm outline-hidden" />
          </span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block rounded-xl border border-border bg-background/40 px-4 py-2.5">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="size-3" /> Dates
            </span>
            <input defaultValue="May 20 - May 30" className="w-full bg-transparent text-sm outline-hidden" />
          </label>
          <label className="block rounded-xl border border-border bg-background/40 px-4 py-2.5">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="size-3" /> Travelers
            </span>
            <input defaultValue="2 Adults" className="w-full bg-transparent text-sm outline-hidden" />
          </label>
        </div>
      </div>
      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
      >
        {tab.cta} <ArrowRight className="size-4" />
      </button>
    </form>
  );
}

function Index() {
  // Clicking a destination card swaps the hero background to that destination.
  const [activeName, setActiveName] = useState<string | null>(null);
  const active = destinations.find((d) => d.name === activeName);
  const bg = "absolute inset-0 -z-20 size-full object-cover animate-in fade-in duration-700";
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {active && !active.video ? (
          <img key={active.name} src={active.image} alt={active.name} className={bg} />
        ) : (
          <video
            key={active?.name ?? "default"}
            src={active?.video ?? heroVideo.url}
            poster={active?.image ?? hero.url}
            autoPlay
            muted
            loop
            playsInline
            aria-label={active?.name ?? "Tropical coastline at sunset"}
            className={bg}
          />
        )}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/70 via-background/25 to-background" />
        <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8 lg:pt-40">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-primary">
                <span className="h-px w-10 bg-primary" />{" "}
                {active ? `NOW SHOWING · ${active.name}, ${active.country}`.toUpperCase() : "THE WORLD IS WAITING"}
              </p>
              <h1 className="mt-5 font-display text-5xl leading-[1.05] font-medium sm:text-6xl lg:text-7xl">
                Adventures
                <br />
                That Stay
                <br />
                With You
              </h1>
              <p className="mt-6 max-w-md text-lg text-foreground/85">
                Flights, ferries, hotels and visas. Everything your trip needs in one place, with clear prices in DZD.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#destinations"
                  className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
                >
                  Explore Destinations <ArrowRight className="size-4" />
                </a>
                <a href="#deals" className="text-sm font-medium underline-offset-4 hover:underline">
                  See flight deals
                </a>
              </div>
            </div>
            <SearchCard />
          </div>

          {/* Destinations + perks */}
          <div id="destinations" className="mt-16 grid scroll-mt-24 gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <h2 className="font-display text-xl font-bold">Popular Destinations</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {destinations.map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    aria-pressed={active?.name === d.name}
                    onClick={() => setActiveName((prev) => (prev === d.name ? null : d.name))}
                    className={`group relative aspect-3/4 overflow-hidden rounded-2xl text-start outline-hidden ring-primary transition-shadow focus-visible:ring-2 ${
                      active?.name === d.name ? "ring-2" : ""
                    }`}
                  >
                    <img
                      src={d.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 block p-3">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate font-bold">{d.name}</span>
                        <span className="flex shrink-0 items-center gap-1 text-xs">
                          <Star className="size-3 fill-primary text-primary" /> {d.rating}
                        </span>
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-3" /> {d.country}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <ul className="glass-panel grid grid-cols-2 gap-px overflow-hidden rounded-2xl sm:grid-cols-4 lg:w-[26rem] lg:grid-cols-4">
              {perks.map((p) => (
                <li key={p.title} className="flex flex-col items-center gap-2 px-3 py-5 text-center">
                  <p.icon className="size-6 text-primary" />
                  <span className="text-xs font-bold">{p.title}</span>
                  <span className="text-xs text-muted-foreground">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-primary" dir="ltr">{s.value}</dd>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Flight deals */}
      <section id="deals" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 lg:px-8">
        <p className="text-sm font-medium text-primary">THIS WEEK'S DEALS</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Popular flights from Algeria</h2>
        <div className="mt-8 space-y-4">
          {flightDeals.map((f) => (
            <article
              key={f.from + f.to}
              className="grid items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div>
                <p className="text-xs text-muted-foreground">{f.date} · {f.airline}</p>
                <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                  <div>
                    <p className="text-xl font-bold" dir="ltr">{f.depart}</p>
                    <p className="text-xs text-muted-foreground">{f.from}</p>
                  </div>
                  <div className="text-center text-xs text-muted-foreground">
                    {f.duration}
                    <div className="relative mt-1 h-px bg-border">
                      <Plane className="absolute top-1/2 right-0 size-4 -translate-y-1/2 rotate-45 text-primary" />
                    </div>
                    <span className="mt-1 block">Non-stop</span>
                  </div>
                  <div className="text-end">
                    <p className="text-xl font-bold" dir="ltr">{f.arrive}</p>
                    <p className="text-xs text-muted-foreground">{f.to}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <Link
                  to="/flights"
                  search={{ from: f.fromCode, to: f.toCode }}
                  className="rounded-full bg-foreground px-6 py-2 text-sm font-bold text-background transition-colors hover:bg-primary"
                >
                  View prices
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
