import { describe, expect, it } from "vitest";
import { ferryTotal, filterFerries, ferries } from "@/lib/ferries";
import { filterHotels, hotels, stayTotal } from "@/lib/hotels";
import { visaTotal } from "@/lib/visa";

describe("service page pricing", () => {
  it("charges fare plus cabin per passenger and the vehicle once", () => {
    expect(ferryTotal(38000, "seat", 1, false)).toBe(38000);
    expect(ferryTotal(38000, "shared", 2, true)).toBe((38000 + 9000) * 2 + 38000);
  });
  it("charges a hotel stay per night and per room", () => {
    expect(stayTotal(14500, 3, 2)).toBe(87000);
  });
  it("adds the service fee to the visa fee for each traveler", () => {
    expect(visaTotal(12000, 2)).toBe(36000);
  });
  it("filters ferries by port and hotels by city and stars", () => {
    expect(filterFerries(ferries, { from: "ORN" }).every((f) => f.from === "ORN")).toBe(true);
    expect(filterFerries(ferries, { from: "ORN" }).length).toBe(2);
    expect(filterHotels(hotels, { city: "Dubai", stars: "5" }).map((h) => h.id)).toEqual(["h4"]);
  });
});
