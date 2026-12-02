import type { Page } from "playwright";
import type { Offer } from "../models/offer.js";
import { parsePrice, type Scraper } from "./baseScraper.js";

export class AllegroLokalnieScraper implements Scraper {
  public canHandle(url: string): boolean {
    return new URL(url).hostname.includes("allegrolokalnie.pl");
  }

  public async scrape(page: Page): Promise<Offer[]> {
    const records = await page.locator('a[href*="/oferta/"]').evaluateAll((links) =>
      links.flatMap((link) => {
        const anchor = link as HTMLAnchorElement;
        const title = anchor.querySelector("h2, h3")?.textContent?.trim() ?? anchor.textContent?.trim();
        if (!title || !anchor.href) return [];
        const card = anchor.closest("article, li, div");
        const priceText = card?.querySelector('[class*="price" i]')?.textContent?.trim();
        const id = anchor.href.match(/\/oferta\/([^/?#]+)/)?.[1] ?? anchor.href;
        return [{ id, title, priceText, url: anchor.href }];
      }),
    );
    return records.map(({ id, title, priceText, url }) => ({
      id,
      source: "allegro-lokalnie" as const,
      title,
      price: parsePrice(priceText),
      url,
      olxShipping: false,
    }));
  }
}
