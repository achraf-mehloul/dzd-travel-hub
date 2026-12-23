import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeftRight, ArrowRight, Check, Plane } from "lucide-react";
import cover from "@/assets/flight-clouds.jpg.asset.json";
import { arrivals, city, filterFlights, flights, formatDuration, origins, type FlightFilters } from "@/lib/flights";
import { formatPrice } from "@/lib/format";

const keys = ["from", "to", "stops", "sort"] as const;

export const Route = createFileRoute("/flights")({
  validateSearch: (search: Record<string, unknown>): FlightFilters => {
    const out: FlightFilters = {};
    for (const key of keys) {
      const v = search[key];
      if (typeof v === "string" && v) out[key] = v;
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Flights | Template" },
      { name: "description", content: "Search and compare flight tickets from Algeria, with fares shown in DZD." },
      { property: "og:title", content: "Flights | Template" },
      { property: "og:description", content: "Search and compare flight tickets from Algeria, with fares in DZD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlightsPage,
});

const stopOptions = [
  { value: "", label: "All flights" },
  { value: "direct", label: "Non-stop" },
  { value: "1", label: "1 stop" },
];
const sortOptions = [
  { value: "", label: "Cheapest" },
  { value: "earliest", label: "Earliest" },
  { value: "fastest", label: "Fastest" },
];

const field = "block rounded-xl border border-border bg-background/40 px-4 py-2.5";
const control = "mt-0.5 w-full bg-transparent text-sm outline-hidden [&>option]:bg-card";
const chip = (on: boolean) =>
  `rounded-full px-4 py-2 text-sm transition-colors ${
    on ? "bg-primary font-bold text-primary-foreground" : "bg-secondary text-foreground/80 hover:text-foreground"
  }`;

function FlightsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [roundTrip, setRoundTrip] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const results = filterFlights(flights, search);
  const selected = flights.find((f) => f.id === selectedId);

  const setParam = (key: (typeof keys)[number], value: string) =>
    void navigate({
      to: ".",
      resetScroll: false,
      search: (prev) => {
        const next: FlightFilters = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const from = String(data.get("from") ?? "");
    const to = String(data.get("to") ?? "");
    void navigate({
      to: ".",
      resetScroll: false,
      search: (prev) => {
        const next: FlightFilters = { ...prev };
        if (from) next.from = from;
        else delete next.from;
        if (to) next.to = to;
        else delete next.to;
        return next;
      },
    });
  };

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <img src={cover.url} alt="Airliner above the clouds at dusk" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/60 via-background/30 to-background" />
        <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8 lg:pt-40">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-primary">
            <span className="h-px w-10 bg-primary" /> FLIGHT BOOKING
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] font-medium sm:text-6xl">
            Reserve
            <br />
            Your Journey
          </h1>
          <p className="mt-5 max-w-md text-lg text-foreground/85">
            Compare airlines flying from Algeria and pick the fare that suits you.
          </p>

          <form onSubmit={onSearch} className="glass-panel mt-10 rounded-3xl p-5 shadow-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" aria-pressed={roundTrip} onClick={() => setRoundTrip(true)} className={chip(roundTrip)}>
                Round trip
              </button>
              <button type="button" aria-pressed={!roundTrip} onClick={() => setRoundTrip(false)} className={chip(!roundTrip)}>
                One-way
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_1fr_1fr_1fr_1fr_auto] lg:items-end">
              <label className={field}>
                <span className="text-xs text-muted-foreground">From</span>
                <select key={search.from ?? ""} name="from" defaultValue={search.from ?? ""} className={control}>
                  <option value="">Anywhere</option>
                  {origins.map((c) => (
                    <option key={c} value={c}>
                      {city(c)} ({c})
                    </option>
                  ))}
                </select>
              </label>
              <ArrowLeftRight className="mx-auto mb-3.5 hidden size-4 text-muted-foreground lg:block" />
              <label className={field}>
                <span className="text-xs text-muted-foreground">To</span>
                <select key={search.to ?? ""} name="to" defaultValue={search.to ?? ""} className={control}>
                  <option value="">Anywhere</option>
                  {arrivals.map((c) => (
                    <option key={c} value={c}>
                      {city(c)} ({c})
                    </option>
                  ))}
                </select>
              </label>
              <label className={field}>
                <span className="text-xs text-muted-foreground">Departure</span>
                <input type="date" defaultValue="2027-01-15" className={control} />
              </label>
              <label className={`${field} ${roundTrip ? "" : "opacity-40"}`}>
                <span className="text-xs text-muted-foreground">Return</span>
                <input type="date" defaultValue="2027-01-25" disabled={!roundTrip} className={control} />
              </label>
              <label className={field}>
                <span className="text-xs text-muted-foreground">Travelers</span>
                <select defaultValue="1" className={control}>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Adult" : "Adults"}
                    </option>
                  ))}
                </select>
              </label>
              <label className={field}>
                <span className="text-xs text-muted-foreground">Class</span>
                <select defaultValue="Economy" className={control}>
                  <option>Economy</option>
                  <option>Business</option>
                  <option>First</option>
                </select>
              </label>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03] sm:col-span-2 lg:col-span-1"
              >
                Search <ArrowRight className="size-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 lg:grid-cols-[minmax(0,1fr)_21rem] lg:px-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {stopOptions.map((o) => (
                <button key={o.label} type="button" onClick={() => setParam("stops", o.value)} className={chip((search.stops ?? "") === o.value)}>
                  {o.label}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              Sort by
              <select
                value={search.sort ?? ""}
                onChange={(e) => setParam("sort", e.target.value)}
                className="rounded-full border border-border bg-secondary px-3 py-2 text-foreground outline-hidden [&>option]:bg-card"
              >
                {sortOptions.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "flight" : "flights"} found
          </p>

          <div className="mt-3 space-y-4">
            {results.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                <p className="font-display text-xl">No flights on this route</p>
                <p className="mt-1 text-sm text-muted-foreground">Try another city or show all flights.</p>
              </div>
            )}
            {results.map((f) => {
              const on = f.id === selectedId;
              return (
                <article
                  key={f.id}
                  className={`grid items-center gap-4 rounded-2xl border bg-card p-5 transition-colors sm:grid-cols-[minmax(0,1fr)_auto] ${
                    on ? "border-primary" : "border-border"
                  }`}
                >
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {f.airline} · {f.id}
                    </p>
                    <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                      <div>
                        <p className="text-xl font-bold">{f.depart}</p>
                        <p className="text-xs text-muted-foreground">
                          {city(f.from)} ({f.from})
                        </p>
                      </div>
                      <div className="text-center text-xs text-muted-foreground">
                        {formatDuration(f.durationMin)}
                        <div className="relative mt-1 h-px bg-border">
                          <Plane className="absolute top-1/2 right-0 size-4 -translate-y-1/2 rotate-45 text-primary" />
                        </div>
                        <span className="mt-1 block">{f.stops === 0 ? "Non-stop" : "1 stop"}</span>
                      </div>
                      <div className="text-end">
                        <p className="text-xl font-bold">{f.arrive}</p>
                        <p className="text-xs text-muted-foreground">
                          {city(f.to)} ({f.to})
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <p className="font-display text-2xl font-bold text-primary">{formatPrice(f.price)}</p>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelectedId(on ? null : f.id)}
                      className={`flex items-center gap-1.5 rounded-full px-6 py-2 text-sm font-bold transition-colors ${
                        on ? "bg-primary text-primary-foreground" : "bg-foreground text-background hover:bg-primary"
                      }`}
                    >
                      {on && <Check className="size-4" />}
                      {on ? "Selected" : "Select"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-6">
          <h2 className="font-display text-xl font-bold">Your Selection</h2>
          {selected ? (
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-lg font-bold">
                  {city(selected.from)} → {city(selected.to)}
                </p>
                <p className="text-muted-foreground">
                  {selected.airline} · {selected.id}
                </p>
              </div>
              <dl className="space-y-2 border-y border-border py-4">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Departure</dt>
                  <dd>{selected.depart}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Arrival</dt>
                  <dd>{selected.arrive}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Duration</dt>
                  <dd>
                    {formatDuration(selected.durationMin)}, {selected.stops === 0 ? "non-stop" : "1 stop"}
                  </dd>
                </div>
              </dl>
              <div className="flex items-end justify-between">
                <span className="text-muted-foreground">Fare per traveler</span>
                <span className="font-display text-2xl font-bold text-primary">{formatPrice(selected.price)}</span>
              </div>
              <button type="button" className="w-full rounded-xl bg-primary py-3.5 font-bold text-primary-foreground">
                Continue to booking
              </button>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Choose a flight from the list to see its details and fare here.
            </p>
          )}
        </aside>
      </section>
    </main>
  );
}
