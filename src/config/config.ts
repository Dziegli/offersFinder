import "dotenv/config";

const numberFromEnv = (name: string, fallback: number): number => {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
};

const booleanFromEnv = (name: string, fallback: boolean): boolean => {
  const value = process.env[name];
  return value === undefined ? fallback : value.toLowerCase() !== "false";
};

export const config = {
  intervalMinutes: numberFromEnv("INTERVAL_MINUTES", 5),
  maxPrice: 1300,
  requiredKeywords: ["series s"],
  excludedKeywords: ["uszkodzony", "na części", "zamienię", "rezerwacja", "one"],
  searchUrls: [
    "https://www.olx.pl/elektronika/q-series-s/?courier=1&search%5Border%5D=created_at:desc&search%5Bfilter_float_price:from%5D=800&search%5Bfilter_float_price:to%5D=1300",
    "https://allegrolokalnie.pl/oferty/q/series%20s?zrodlo=allegro&zrodlo=lokalnie&typ=kup-teraz&price_from=800&price_to=1300",
  ],
  telegramToken: process.env.TELEGRAM_TOKEN ?? "",
  telegramChatId: process.env.TELEGRAM_CHAT_ID ?? "",
  headless: booleanFromEnv("HEADLESS", true),
  userAgent:
    process.env.USER_AGENT ??
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36",
  retryCount: numberFromEnv("RETRY_COUNT", 2),
  timeoutMs: numberFromEnv("REQUEST_TIMEOUT_MS", 30_000),
  seenOffersPath: "data/seen-offers.json",
} as const;
