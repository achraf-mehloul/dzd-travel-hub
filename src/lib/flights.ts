// Mock flight data only: replace with real data when a backend is added.
export const airports: Record<string, string> = {
  ALG: "Algiers",
  ORN: "Oran",
  CZL: "Constantine",
  AAE: "Annaba",
  IST: "Istanbul",
  CDG: "Paris",
  DXB: "Dubai",
  TUN: "Tunis",
  MRS: "Marseille",
};
export const origins = ["ALG", "ORN", "CZL", "AAE"];
export const arrivals = ["IST", "CDG", "DXB", "TUN", "MRS"];

export function city(code: string): string {
  return airports[code] ?? code;
}

export type Flight = {
  id: string;
  airline: string;
  from: string;
  to: string;
  depart: string;
  arrive: string;
  durationMin: number;
  stops: number;
  price: number;
};

export const flights: Flight[] = [
  { id: "AH3012", airline: "Air Algérie", from: "ALG", to: "IST", depart: "08:45", arrive: "13:10", durationMin: 205, stops: 0, price: 68000 },
  { id: "TK654", airline: "Turkish Airlines", from: "ALG", to: "IST", depart: "15:20", arrive: "19:50", durationMin: 210, stops: 0, price: 74500 },
  { id: "AH1004", airline: "Air Algérie", from: "ALG", to: "CDG", depart: "07:10", arrive: "10:30", durationMin: 140, stops: 0, price: 49000 },
  { id: "SF2110", airline: "Tassili Airlines", from: "ORN", to: "CDG", depart: "12:30", arrive: "15:50", durationMin: 140, stops: 0, price: 54000 },
  { id: "AH4062", airline: "Air Algérie", from: "ALG", to: "DXB", depart: "22:15", arrive: "06:40", durationMin: 385, stops: 0, price: 112000 },
  { id: "QR1380", airline: "Qatar Airways", from: "ALG", to: "DXB", depart: "13:05", arrive: "23:55", durationMin: 530, stops: 1, price: 95000 },
  { id: "TU713", airline: "Tunisair", from: "CZL", to: "TUN", depart: "16:15", arrive: "17:20", durationMin: 65, stops: 0, price: 32000 },
  { id: "AH1420", airline: "Air Algérie", from: "AAE", to: "MRS", depart: "09:40", arrive: "11:15", durationMin: 95, stops: 0, price: 41000 },
  { id: "AH3120", airline: "Air Algérie", from: "ORN", to: "IST", depart: "06:00", arrive: "13:30", durationMin: 330, stops: 1, price: 61000 },
  { id: "TU321", airline: "Tunisair", from: "ALG", to: "TUN", depart: "18:30", arrive: "19:45", durationMin: 75, stops: 0, price: 29500 },
];

export type FlightFilters = { from?: string; to?: string; stops?: string; sort?: string };

/** Filters by route and stops; sorts cheapest first unless another sort is chosen. */
export function filterFlights(list: Flight[], f: FlightFilters): Flight[] {
  const out = list.filter(
    (x) =>
      (!f.from || x.from === f.from) &&
      (!f.to || x.to === f.to) &&
      (f.stops === "direct" ? x.stops === 0 : f.stops === "1" ? x.stops === 1 : true),
  );
  return out.sort((a, b) =>
    f.sort === "earliest"
      ? a.depart.localeCompare(b.depart)
      : f.sort === "fastest"
        ? a.durationMin - b.durationMin
        : a.price - b.price,
  );
}

export function formatDuration(min: number): string {
  return `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m`;
}
