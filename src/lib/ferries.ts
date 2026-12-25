// Mock ferry data only: replace with real data when a backend is added.
export const ports: Record<string, string> = {
  ALG: "Algiers",
  ORN: "Oran",
  SKI: "Skikda",
  AAE: "Annaba",
  MRS: "Marseille",
  ALC: "Alicante",
  BCN: "Barcelona",
  ALM: "Almería",
};
export const departurePorts = ["ALG", "ORN", "SKI", "AAE"];
export const arrivalPorts = ["MRS", "ALC", "BCN", "ALM"];

export function port(code: string): string {
  return ports[code] ?? code;
}

export type Ferry = {
  id: string;
  operator: string;
  ship: string;
  from: string;
  to: string;
  day: string;
  depart: string;
  arrive: string;
  durationMin: number;
  /** Fare per passenger with a reclining seat. */
  price: number;
};

export const ferries: Ferry[] = [
  { id: "FR-101", operator: "Algérie Ferries", ship: "Badji Mokhtar III", from: "ALG", to: "MRS", day: "Mon, Jan 18", depart: "12:00", arrive: "08:00", durationMin: 1200, price: 38000 },
  { id: "FR-102", operator: "Corsica Linea", ship: "Danielle Casanova", from: "ALG", to: "MRS", day: "Wed, Jan 20", depart: "15:30", arrive: "12:30", durationMin: 1260, price: 42500 },
  { id: "FR-203", operator: "Algérie Ferries", ship: "El Djazair II", from: "ORN", to: "ALC", day: "Tue, Jan 19", depart: "20:00", arrive: "07:00", durationMin: 660, price: 27000 },
  { id: "FR-204", operator: "Algérie Ferries", ship: "Tassili II", from: "ORN", to: "ALM", day: "Fri, Jan 22", depart: "21:30", arrive: "06:30", durationMin: 540, price: 24500 },
  { id: "FR-305", operator: "Algérie Ferries", ship: "Tariq Ibn Ziyad", from: "ALG", to: "BCN", day: "Thu, Jan 21", depart: "13:00", arrive: "07:00", durationMin: 1080, price: 35000 },
  { id: "FR-406", operator: "Corsica Linea", ship: "Méditerranée", from: "SKI", to: "MRS", day: "Sat, Jan 23", depart: "14:00", arrive: "11:00", durationMin: 1260, price: 40000 },
  { id: "FR-507", operator: "Algérie Ferries", ship: "Badji Mokhtar III", from: "AAE", to: "MRS", day: "Sun, Jan 24", depart: "11:00", arrive: "09:00", durationMin: 1320, price: 41000 },
];

export const cabins = [
  { id: "seat", label: "Reclining seat", extra: 0 },
  { id: "shared", label: "Shared cabin", extra: 9000 },
  { id: "private", label: "Private cabin", extra: 21000 },
];
export const vehicleFee = 38000;

export type FerryFilters = { from?: string; to?: string };

/** Filters by ports; cheapest first. */
export function filterFerries(list: Ferry[], f: FerryFilters): Ferry[] {
  return list
    .filter((x) => (!f.from || x.from === f.from) && (!f.to || x.to === f.to))
    .sort((a, b) => a.price - b.price);
}

/** Each passenger pays the fare plus the cabin supplement; a vehicle is charged once. */
export function ferryTotal(price: number, cabinId: string, passengers: number, vehicle: boolean): number {
  const extra = cabins.find((c) => c.id === cabinId)?.extra ?? 0;
  return (price + extra) * passengers + (vehicle ? vehicleFee : 0);
}
