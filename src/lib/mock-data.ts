import istanbul from "@/assets/istanbul.jpg.asset.json";
import dubai from "@/assets/dubai.jpg.asset.json";
import paris from "@/assets/paris.jpg.asset.json";
import tunis from "@/assets/tunis.jpg.asset.json";

// Mock data only: replace with real data when a backend is added.
export const destinations: { name: string; country: string; rating: number; image: string; video?: string }[] = [
  { name: "Istanbul", country: "Türkiye", rating: 4.9, image: istanbul.url },
  { name: "Dubai", country: "UAE", rating: 4.8, image: dubai.url },
  { name: "Paris", country: "France", rating: 4.7, image: paris.url },
  { name: "Sidi Bou Said", country: "Tunisia", rating: 4.8, image: tunis.url },
];

export const flightDeals = [
  { airline: "Air Algérie", from: "Algiers (ALG)", to: "Istanbul (IST)", depart: "08:45", arrive: "13:10", duration: "3h 25m", date: "Wed, March 24", fromCode: "ALG", toCode: "IST" },
  { airline: "Tassili Airlines", from: "Oran (ORN)", to: "Paris (CDG)", depart: "12:30", arrive: "15:50", duration: "2h 20m", date: "Thu, March 25", fromCode: "ORN", toCode: "CDG" },
  { airline: "Tunisair", from: "Constantine (CZL)", to: "Tunis (TUN)", depart: "16:15", arrive: "17:20", duration: "1h 05m", date: "Fri, March 26", fromCode: "CZL", toCode: "TUN" },
];
