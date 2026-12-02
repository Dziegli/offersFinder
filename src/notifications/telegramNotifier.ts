import type { Offer } from "../models/offer.js";

export interface Notifier {
  notify(offer: Offer): Promise<void>;
}

export class TelegramNotifier implements Notifier {
  public constructor(
    private readonly token: string,
    private readonly chatId: string,
  ) {}

  public async notify(offer: Offer): Promise<void> {
    if (!this.token || !this.chatId) {
      throw new Error("TELEGRAM_TOKEN and TELEGRAM_CHAT_ID must be configured");
    }
    const text = [
      "🚨 NEW OFFER",
      "",
      `Title: ${offer.title}`,
      `Price: ${offer.price} PLN`,
      `Location: ${offer.location ?? "unknown"}`,
      "",
      "Link:",
      offer.url,
    ].join("\n");
    const response = await fetch(`https://api.telegram.org/bot${this.token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: this.chatId, text, disable_web_page_preview: false }),
    });
    if (!response.ok) {
      throw new Error(`Telegram API returned HTTP ${response.status}`);
    }
  }
}
