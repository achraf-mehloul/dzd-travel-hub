import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/format";

describe("formatPrice", () => {
  it("shows prices in DZD, never dollars", () => {
    expect(formatPrice(45000)).toBe("45,000 DZD");
    expect(formatPrice(45000)).not.toContain("$");
  });
});
