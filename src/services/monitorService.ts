import type { Browser } from "playwright";
import { config, type OfferConfig } from "../config/config.js";
import type { Notifier } from "../notifications/telegramNotifier.js";
import type { Offer } from "../models/offer.js";
import { AllegroLokalnieScraper } from "../scrapers/allegroLokalnieScraper.js";
import { OlxScraper } from "../scrapers/olxScraper.js";
import { retry, withPage, type Scraper } from "../scrapers/baseScraper.js";
import { SeenOffersStore } from "../storage/seenOffersStore.js";
import { matchesOffer } from "./offerFilter.js";
import { errorLog, log } from "../utils/logger.js";

export class MonitorService {
  private readonly scrapers: readonly Scraper[] = [new OlxScraper(), new AllegroLokalnieScraper()];

  public constructor(
    private readonly browser: Browser,
    private readonly notifier: Notifier,
    private readonly store: SeenOffersStore,
  ) {}

  public async run(): Promise<void> {
    const searchUrlCount = config.offers.reduce((count, offer) => count + offer.searchUrls.length, 0);
    log(`MONITOR STARTED (${searchUrlCount} search URLs, ${config.offers.length} offers)`);
    const seen = await this.store.load();
    for (const offerConfig of config.offers) {
      for (const searchUrl of offerConfig.searchUrls) {
        log(`SCANNING ${searchUrl}`);
        const scraper = this.scrapers.find((candidate) => candidate.canHandle(searchUrl));
        if (!scraper) {
          log(`SKIPPED unsupported URL: ${searchUrl}`);
          continue;
        }
        try {
          const offers = await retry(
            () =>
              withPage(
                this.browser,
                searchUrl,
                config.timeoutMs,
                (page) => scraper.scrape(page, searchUrl),
                config.userAgent,
              ),
            config.retryCount,
          );
          log(`FOUND ${offers.length} offers: ${searchUrl}`);
          for (const offer of offers) await this.processOffer(offer, seen, offerConfig);
        } catch (error) {
          errorLog(`FAILED ${searchUrl}`, error);
        }
      }
    }
    await this.store.save(seen);
    log("MONITOR FINISHED");
  }

  private async processOffer(offer: Offer, seen: Set<string>, offerConfig: OfferConfig): Promise<void> {
    if (seen.has(offer.id)) return;
    if (!matchesOffer(offer, offerConfig)) {
      log(`FILTERED ${offer.source}: ${offer.title}`);
      return;
    }
    try {
      await this.notifier.notify(offer);
      seen.add(offer.id);
      log(`NEW OFFER ${offer.source}: ${offer.title} (${offer.price} PLN)`);
    } catch (error) {
      errorLog(`NOTIFICATION FAILED ${offer.title}`, error);
    }
  }
}
