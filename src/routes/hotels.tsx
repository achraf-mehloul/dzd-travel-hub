import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, MapPin, Star } from "lucide-react";
import cover from "@/assets/dubai.jpg.asset.json";
import { PageHero, chip, control, field, head, pickSearch } from "@/components/site/PageHero";
import { filterHotels, hotelCities, hotels, stayTotal, type HotelFilters } from "@/lib/hotels";
import { formatPrice } from "@/lib/format";

const keys = ["city", "stars", "sort"] as const;

export const Route = createFileRoute("/hotels")({
  validateSearch: (search: Record<string, unknown>): HotelFilters => pickSearch(search, keys),
  head: () => head("Hotels | Template", "Find and book hotels in top destinations, with nightly prices shown in DZD."),
  component: HotelsPage,
});

const starOptions = [
  { value: "", label: "All categories" },
  { value: "3", label: "3 stars" },
  { value: "4", label: "4 stars" },
  { value: "5", label: "5 stars" },
];

function HotelsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [nights, setNights] = useState(3);
  const [rooms, setRooms] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const results = filterHotels(hotels, search);
  const selected = hotels.find((h) => h.id === selectedId);

  const setParam = (key: (typeof keys)[number], value: string) =>
    void navigate({
      to: ".",
      resetScroll: false,
      search: (prev) => {
        const next: HotelFilters = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });

  return (
    <main>
      <PageHero
        image={cover.url}
        alt="City skyline at dusk"
        eyebrow="HOTEL BOOKING"
        title={
          <>
            Stay Where
            <br />
            It Feels Right
          </>
        }
        text="Hand-picked hotels in the cities our travelers love most."
      >
        <div className="glass-panel mt-10 grid gap-3 rounded-3xl p-5 shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
          <label className={field}>
            <span className="text-xs text-muted-foreground">Destination</span>
            <select value={search.city ?? ""} onChange={(e) => setParam("city", e.target.value)} className={control}>
              <option value="">All cities</option>
              {hotelCities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className={field}>
            <span className="text-xs text-muted-foreground">Check-in</span>
            <input type="date" defaultValue="2027-01-15" className={control} />
          </label>
          <label className={field}>
            <span className="text-xs text-muted-foreground">Nights</span>
            <select value={nights} onChange={(e) => setNights(Number(e.target.value))} className={control}>
              {[1, 2, 3, 4, 5, 7, 10, 14].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "night" : "nights"}
                </option>
              ))}
            </select>
          </label>
          <label className={field}>
            <span className="text-xs text-muted-foreground">Rooms</span>
            <select value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className={control}>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "room" : "rooms"}
                </option>
              ))}
            </select>
          </label>
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 lg:grid-cols-[minmax(0,1fr)_21rem] lg:px-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {starOptions.map((o) => (
                <button key={o.label} type="button" onClick={() => setParam("stars", o.value)} className={chip((search.stars ?? "") === o.value)}>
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
                <option value="">Lowest price</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "hotel" : "hotels"} found
          </p>
          {results.length === 0 && (
            <div className="mt-3 rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="font-display text-xl">No hotels match</p>
              <p className="mt-1 text-sm text-muted-foreground">Try another city or category.</p>
            </div>
          )}
          <div className="mt-3 grid gap-5 sm:grid-cols-2">
            {results.map((h) => {
              const on = h.id === selectedId;
              return (
                <article key={h.id} className={`overflow-hidden rounded-2xl border bg-card transition-colors ${on ? "border-primary" : "border-border"}`}>
                  <div className="relative aspect-16/10">
                    <img src={h.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                    <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 text-xs font-bold">
                      <Star className="size-3 fill-primary text-primary" /> {h.rating}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-lg font-bold">{h.name}</h3>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3 shrink-0" /> {h.area}, {h.city}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-primary" aria-label={`${h.stars} stars`}>
                        {"★".repeat(h.stars)}
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">{h.perks.join(" · ")}</p>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-xl font-bold text-primary">{formatPrice(h.price)}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSelectedId(on ? null : h.id)}
                        className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                          on ? "bg-primary text-primary-foreground" : "bg-foreground text-background hover:bg-primary"
                        }`}
                      >
                        {on && <Check className="size-4" />}
                        {on ? "Selected" : "Select"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-6">
          <h2 className="font-display text-xl font-bold">Your Stay</h2>
          {selected ? (
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-lg font-bold">{selected.name}</p>
                <p className="text-muted-foreground">
                  {selected.area}, {selected.city}
                </p>
              </div>
              <dl className="space-y-2 border-y border-border py-4">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Price per night</dt>
                  <dd>{formatPrice(selected.price)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Nights</dt>
                  <dd>{nights}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Rooms</dt>
                  <dd>{rooms}</dd>
                </div>
              </dl>
              <div className="flex items-end justify-between">
                <span className="text-muted-foreground">Total</span>
                <span data-testid="stay-total" className="font-display text-2xl font-bold text-primary">
                  {formatPrice(stayTotal(selected.price, nights, rooms))}
                </span>
              </div>
              <button type="button" className="w-full rounded-xl bg-primary py-3.5 font-bold text-primary-foreground">
                Continue to booking
              </button>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">Choose a hotel from the list to see the total for your stay here.</p>
          )}
        </aside>
      </section>
    </main>
  );
}
