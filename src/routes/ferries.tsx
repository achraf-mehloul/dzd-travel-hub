import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Car, Check, Ship } from "lucide-react";
import cover from "@/assets/hero.jpg.asset.json";
import { PageHero, chip, control, field, head, pickSearch } from "@/components/site/PageHero";
import { arrivalPorts, cabins, departurePorts, ferries, ferryTotal, filterFerries, port, vehicleFee, type FerryFilters } from "@/lib/ferries";
import { formatDuration } from "@/lib/flights";
import { formatPrice } from "@/lib/format";

const keys = ["from", "to"] as const;

export const Route = createFileRoute("/ferries")({
  validateSearch: (search: Record<string, unknown>): FerryFilters => pickSearch(search, keys),
  head: () => head("Ferries | Template", "Book ferry tickets from Algerian ports to Europe, with seats, cabins and vehicle fares in DZD."),
  component: FerriesPage,
});

function FerriesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cabin, setCabin] = useState("seat");
  const [passengers, setPassengers] = useState(1);
  const [vehicle, setVehicle] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const results = filterFerries(ferries, search);
  const selected = ferries.find((f) => f.id === selectedId);
  const cabinLabel = cabins.find((c) => c.id === cabin)?.label ?? "";

  const setParam = (key: (typeof keys)[number], value: string) =>
    void navigate({
      to: ".",
      resetScroll: false,
      search: (prev) => {
        const next: FerryFilters = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });

  return (
    <main>
      <PageHero
        image={cover.url}
        alt="Coastline at sunset"
        eyebrow="FERRY TICKETS"
        title={
          <>
            Cross the
            <br />
            Mediterranean
          </>
        }
        text="Sail from Algerian ports to France and Spain, with your car on board if you like."
      >
        <div className="glass-panel mt-10 rounded-3xl p-5 shadow-2xl">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className={field}>
              <span className="text-xs text-muted-foreground">Departure port</span>
              <select value={search.from ?? ""} onChange={(e) => setParam("from", e.target.value)} className={control}>
                <option value="">Any port</option>
                {departurePorts.map((c) => (
                  <option key={c} value={c}>
                    {port(c)}
                  </option>
                ))}
              </select>
            </label>
            <label className={field}>
              <span className="text-xs text-muted-foreground">Arrival port</span>
              <select value={search.to ?? ""} onChange={(e) => setParam("to", e.target.value)} className={control}>
                <option value="">Any port</option>
                {arrivalPorts.map((c) => (
                  <option key={c} value={c}>
                    {port(c)}
                  </option>
                ))}
              </select>
            </label>
            <label className={field}>
              <span className="text-xs text-muted-foreground">Passengers</span>
              <select value={passengers} onChange={(e) => setPassengers(Number(e.target.value))} className={control}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Passenger" : "Passengers"}
                  </option>
                ))}
              </select>
            </label>
            <label className={`${field} flex cursor-pointer items-center gap-3`}>
              <input type="checkbox" checked={vehicle} onChange={(e) => setVehicle(e.target.checked)} className="size-4 accent-primary" />
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-sm">
                  <Car className="size-4 text-primary" /> Take a vehicle
                </span>
                <span className="text-xs text-muted-foreground">+{formatPrice(vehicleFee)}</span>
              </span>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {cabins.map((c) => (
              <button key={c.id} type="button" aria-pressed={cabin === c.id} onClick={() => setCabin(c.id)} className={chip(cabin === c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 lg:grid-cols-[minmax(0,1fr)_21rem] lg:px-8">
        <div>
          <p className="text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "crossing" : "crossings"} found
          </p>
          <div className="mt-3 space-y-4">
            {results.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                <p className="font-display text-xl">No crossings on this route</p>
                <p className="mt-1 text-sm text-muted-foreground">Try another port.</p>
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
                      {f.day} · {f.operator} · {f.ship}
                    </p>
                    <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                      <div>
                        <p className="text-xl font-bold">{f.depart}</p>
                        <p className="text-xs text-muted-foreground">{port(f.from)}</p>
                      </div>
                      <div className="text-center text-xs text-muted-foreground">
                        {formatDuration(f.durationMin)}
                        <div className="relative mt-1 h-px bg-border">
                          <Ship className="absolute top-1/2 right-0 size-4 -translate-y-1/2 text-primary" />
                        </div>
                        <span className="mt-1 block">Overnight crossing</span>
                      </div>
                      <div className="text-end">
                        <p className="text-xl font-bold">{f.arrive}</p>
                        <p className="text-xs text-muted-foreground">{port(f.to)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="sm:text-end">
                      <p className="font-display text-2xl font-bold text-primary">{formatPrice(ferryTotal(f.price, cabin, 1, false))}</p>
                      <p className="text-xs text-muted-foreground">per passenger</p>
                    </div>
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
          <h2 className="font-display text-xl font-bold">Your Crossing</h2>
          {selected ? (
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-lg font-bold">
                  {port(selected.from)} → {port(selected.to)}
                </p>
                <p className="text-muted-foreground">
                  {selected.day} · {selected.ship}
                </p>
              </div>
              <dl className="space-y-2 border-y border-border py-4">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Passengers</dt>
                  <dd>{passengers}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Accommodation</dt>
                  <dd>{cabinLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Vehicle</dt>
                  <dd>{vehicle ? formatPrice(vehicleFee) : "None"}</dd>
                </div>
              </dl>
              <div className="flex items-end justify-between">
                <span className="text-muted-foreground">Total</span>
                <span data-testid="ferry-total" className="font-display text-2xl font-bold text-primary">
                  {formatPrice(ferryTotal(selected.price, cabin, passengers, vehicle))}
                </span>
              </div>
              <button type="button" className="w-full rounded-xl bg-primary py-3.5 font-bold text-primary-foreground">
                Continue to booking
              </button>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">Choose a crossing from the list to see its total here.</p>
          )}
        </aside>
      </section>
    </main>
  );
}
