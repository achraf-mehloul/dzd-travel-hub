import istanbul from "@/assets/istanbul.jpg.asset.json";
import dubai from "@/assets/dubai.jpg.asset.json";
import paris from "@/assets/paris.jpg.asset.json";
import tunis from "@/assets/tunis.jpg.asset.json";

// Mock hotel data only: replace with real data when a backend is added.
export type Hotel = {
  id: string;
  name: string;
  city: string;
  area: string;
  stars: number;
  rating: number;
  /** Price per room, per night. */
  price: number;
  image: string;
  perks: string[];
};

export const hotelCities = ["Istanbul", "Dubai", "Paris", "Tunis"];

export const hotels: Hotel[] = [
  { id: "h1", name: "Golden Horn Suites", city: "Istanbul", area: "Sultanahmet", stars: 4, rating: 4.6, price: 14500, image: istanbul.url, perks: ["Breakfast", "Free Wi-Fi", "Airport shuttle"] },
  { id: "h2", name: "Bosphorus Palace Hotel", city: "Istanbul", area: "Beşiktaş", stars: 5, rating: 4.9, price: 31000, image: istanbul.url, perks: ["Sea view", "Spa", "Breakfast"] },
  { id: "h3", name: "Marina Lights Hotel", city: "Dubai", area: "Dubai Marina", stars: 4, rating: 4.5, price: 22000, image: dubai.url, perks: ["Pool", "Free Wi-Fi", "Gym"] },
  { id: "h4", name: "Burj Vista Resort", city: "Dubai", area: "Downtown", stars: 5, rating: 4.8, price: 46000, image: dubai.url, perks: ["Skyline view", "Pool", "Spa"] },
  { id: "h5", name: "Hôtel Lumière", city: "Paris", area: "Montmartre", stars: 3, rating: 4.3, price: 18500, image: paris.url, perks: ["Free Wi-Fi", "Metro nearby"] },
  { id: "h6", name: "Maison de la Seine", city: "Paris", area: "Saint-Germain", stars: 4, rating: 4.7, price: 29500, image: paris.url, perks: ["Breakfast", "River view", "Free Wi-Fi"] },
  { id: "h7", name: "Dar Bleu", city: "Tunis", area: "Sidi Bou Said", stars: 3, rating: 4.4, price: 9500, image: tunis.url, perks: ["Sea view", "Breakfast"] },
  { id: "h8", name: "Carthage Bay Resort", city: "Tunis", area: "Gammarth", stars: 5, rating: 4.7, price: 21000, image: tunis.url, perks: ["Beach", "Pool", "Spa"] },
];

export type HotelFilters = { city?: string; stars?: string; sort?: string };

/** Filters by city and star category; cheapest first unless "rating" sort is chosen. */
export function filterHotels(list: Hotel[], f: HotelFilters): Hotel[] {
  return list
    .filter((h) => (!f.city || h.city === f.city) && (!f.stars || h.stars === Number(f.stars)))
    .sort((a, b) => (f.sort === "rating" ? b.rating - a.rating : a.price - b.price));
}

/** A stay costs the nightly price for every night and every room. */
export function stayTotal(price: number, nights: number, rooms: number): number {
  return price * nights * rooms;
}
