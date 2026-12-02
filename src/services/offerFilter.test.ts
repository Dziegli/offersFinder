import { describe, expect, it } from "vitest";
import { matchesOffer } from "./offerFilter.js";
import type { Offer } from "../models/offer.js";

const offer: Offer = {
  id: "1",
  source: "olx",
  title: "Steam Deck OLED",
  price: 1800,
  url: "https://example.com",
};
const options = {
  maxPrice: 2000,
  requiredKeywords: ["steam deck", "oled"],
  excludedKeywords: ["uszkodzony"],
};

describe("matchesOffer", () => {
  it("accepts an offer matching all filters", () => expect(matchesOffer(offer, options)).toBe(true));
  it("rejects an offer over the price limit or with excluded text", () => {
    expect(matchesOffer({ ...offer, price: 2001 }, options)).toBe(false);
    expect(matchesOffer({ ...offer, title: "Steam Deck OLED uszkodzony" }, options)).toBe(false);
  });

});
