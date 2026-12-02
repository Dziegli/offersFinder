import type { Page } from "playwright";
import type { Offer } from "../models/offer.js";
import { parsePrice, type Scraper } from "./baseScraper.js";

export class OlxScraper implements Scraper {
  public canHandle(url: string): boolean {
    return new URL(url).hostname.includes("olx.");
  }

  public async scrape(page: Page): Promise<Offer[]> {
    await page.waitForTimeout(1500);
    const pageTitle = await page.title();
    const bodyText = (await page.locator("body").innerText()).toLocaleLowerCase();
    if (
      pageTitle.includes("ERROR") ||
      bodyText.includes("request could not be satisfied") ||
      bodyText.includes("request blocked")
    ) {
      throw new Error("OLX returned a blocked/403 page");
    }
    const records = await page.locator('[data-cy="l-card"]').evaluateAll((cards) =>
      cards.flatMap((card) => {
        const anchor = card.querySelector<HTMLAnchorElement>("a");
        const title = card.querySelector('[data-testid="ad-card-title"] h4, h4')?.textContent?.trim();
        const priceText = card.querySelector('[data-testid="ad-price"]')?.textContent?.trim();
        if (!anchor?.href || !title) return [];
        const url = anchor.href;
        const id = url.match(/-ID([A-Za-z0-9]+)/)?.[1] ?? url;
        const location = card.querySelector('[data-testid="location-date"]')?.textContent?.trim();
        return [{ id, title, priceText, location, url }];
      }),
    );
    return records.map(({ id, title, priceText, location, url }) => ({
      id,
      source: "olx" as const,
      title,
      price: parsePrice(priceText),
      ...(location ? { location } : {}),
      url,

    }));
  }
}
