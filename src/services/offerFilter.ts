import type { Offer } from "../models/offer.js";

export interface OfferFilterOptions {
  maxPrice: number;
  requiredKeywords: readonly string[];
  excludedKeywords: readonly string[];
}

export const matchesOffer = (offer: Offer, options: OfferFilterOptions): boolean => {
  const title = offer.title.toLocaleLowerCase();
  return (
    offer.price <= options.maxPrice &&
    options.requiredKeywords.every((keyword) => title.includes(keyword.toLocaleLowerCase())) &&
    options.excludedKeywords.every((keyword) => !title.includes(keyword.toLocaleLowerCase()))
  );
};
