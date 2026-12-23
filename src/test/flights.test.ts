import { describe, expect, it } from "vitest";
import { filterFlights, flights } from "@/lib/flights";

describe("filterFlights", () => {
  it("lists cheapest first by default", () => {
    const prices = filterFlights(flights, {}).map((f) => f.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
  it("keeps only the chosen route and non-stop flights", () => {
    const out = filterFlights(flights, { from: "ALG", to: "DXB", stops: "direct" });
    expect(out.map((f) => f.id)).toEqual(["AH4062"]);
  });
});
