import { chromium } from "playwright";
import { config } from "./config/config.js";
import { TelegramNotifier } from "./notifications/telegramNotifier.js";
import { MonitorService } from "./services/monitorService.js";
import { SeenOffersStore } from "./storage/seenOffersStore.js";
import { errorLog, log } from "./utils/logger.js";

log("Starting Chromium");
const browser = await chromium.launch({ headless: config.headless });
const service = new MonitorService(
  browser,
  new TelegramNotifier(config.telegramToken, config.telegramChatId),
  new SeenOffersStore(config.seenOffersPath),
);

let stopping = false;
const shutdown = async (): Promise<void> => {
  if (stopping) return;
  stopping = true;
  await browser.close();
};
process.once("SIGINT", () => void shutdown());
process.once("SIGTERM", () => void shutdown());

try {
  await service.run();
} catch (error) {
  errorLog("MONITOR FAILED", error);
  process.exitCode = 1;
} finally {
  await shutdown();
  log("Browser closed");
}
