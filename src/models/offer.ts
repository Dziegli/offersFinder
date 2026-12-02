export interface Offer {
  id: string;
  source: "olx" | "allegro-lokalnie";
  title: string;
  price: number;
  location?: string;
  url: string;
  createdAt?: string;
}
