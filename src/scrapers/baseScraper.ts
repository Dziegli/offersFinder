import type { Browser, Page } from "playwright";
import type { Offer } from "../models/offer.js";

export interface Scraper {
  canHandle(url: string): boolean;
  scrape(page: Page, url: string): Promise<Offer[]>;
}

export const retry = async <T>(
  operation: () => Promise<T>,
  attempts: number,
  delayMs = 500,
): Promise<T> => {
  let lastError: unknown;
  for (let attempt = 0; attempt <= attempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, delayMs * (attempt + 1)));
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
};

export const withPage = async <T>(
  browser: Browser,
  url: string,
  timeoutMs: number,
  action: (page: Page) => Promise<T>,
  userAgent?: string,
): Promise<T> => {
  const context = await browser.newContext(userAgent ? { userAgent } : undefined);
  const page = await context.newPage();
  try {
    page.setDefaultTimeout(timeoutMs);
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: timeoutMs });
    return await action(page);
  } finally {
    await context.close();
  }
};

export const parsePrice = (value: string | undefined): number => {
  if (!value) return Number.POSITIVE_INFINITY;
  const normalized = value.replace(/\s/g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const price = Number.parseFloat(normalized);
  return Number.isFinite(price) ? price : Number.POSITIVE_INFINITY;
};
