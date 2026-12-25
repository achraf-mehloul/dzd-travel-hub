// Mock visa data only: replace with real data when a backend is added.
export type Visa = {
  id: string;
  country: string;
  type: string;
  /** Government / consulate fee per traveler. */
  fee: number;
  processing: string;
  validity: string;
  documents: string[];
};

const base = ["Passport valid for at least 6 months", "2 recent ID photos", "Completed application form"];

export const visas: Visa[] = [
  { id: "tr", country: "Türkiye", type: "Tourist e-Visa", fee: 12000, processing: "3 to 5 working days", validity: "30 days, single entry", documents: [...base, "Hotel booking or invitation", "Return flight ticket"] },
  { id: "ae", country: "UAE", type: "Tourist visa", fee: 28000, processing: "4 to 7 working days", validity: "30 days, single entry", documents: [...base, "Hotel booking", "Return flight ticket"] },
  { id: "fr", country: "France", type: "Schengen short stay", fee: 19500, processing: "15 to 30 days", validity: "Up to 90 days", documents: [...base, "Travel insurance", "Bank statements (3 months)", "Proof of employment", "Accommodation proof"] },
  { id: "eg", country: "Egypt", type: "Tourist visa", fee: 9000, processing: "7 to 10 working days", validity: "30 days, single entry", documents: [...base, "Hotel booking", "Return flight ticket"] },
  { id: "sa", country: "Saudi Arabia", type: "Umrah visa", fee: 34000, processing: "5 to 10 working days", validity: "90 days", documents: [...base, "Vaccination certificate", "Umrah package booking"] },
  { id: "uk", country: "United Kingdom", type: "Standard visitor", fee: 39000, processing: "3 to 6 weeks", validity: "Up to 6 months", documents: [...base, "Bank statements (6 months)", "Proof of employment", "Travel itinerary"] },
];

/** Agency service fee per traveler, added to the visa fee. */
export const serviceFee = 6000;

export function visaTotal(fee: number, travelers: number): number {
  return (fee + serviceFee) * travelers;
}
