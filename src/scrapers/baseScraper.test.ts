import { describe, expect, it } from "vitest";
import { parsePrice } from "./baseScraper.js";

describe("parsePrice", () => {
  it("parses Polish formatted prices", () => {
    expect(parsePrice("1 800,50 zł")).toBe(1800.5);
  });

  it("returns infinity for missing or invalid values", () => {
    expect(parsePrice(undefined)).toBe(Number.POSITIVE_INFINITY);
    expect(parsePrice("brak ceny")).toBe(Number.POSITIVE_INFINITY);
  });
});
