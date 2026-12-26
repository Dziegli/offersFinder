# OLX / Allegro Lokalnie Monitor

Monitoruje wyniki wyszukiwania OLX i Allegro Lokalnie, filtruje oferty i wysyła nowe dopasowania do Telegrama.

## Instalacja

Wymagany jest Node.js 22.

```bash
npm install
npx playwright install chromium
copy .env.example .env
```

Ustaw `TELEGRAM_TOKEN` i `TELEGRAM_CHAT_ID` w `.env`. Adresy wyszukiwania i filtry są w [src/config/config.ts](src/config/config.ts).
Konfiguracja znajduje się w tablicy `config.offers`. Każdy element opisuje jedną ofertę
i może mieć własne `maxPrice`, `requiredKeywords`, `excludedKeywords` oraz `searchUrls`,
więc można monitorować wiele różnych produktów niezależnie:

```ts
offers: [
  {
    maxPrice: 1300,
    requiredKeywords: ["series s"],
    excludedKeywords: ["uszkodzony"],
    searchUrls: ["https://..."],
  },
  {
    maxPrice: 2000,
    requiredKeywords: ["steam deck", "oled"],
    excludedKeywords: ["uszkodzony"],
    searchUrls: ["https://..."],
  },
],
```

## Uruchomienie lokalne

```bash
npm run start
```

Stan przetworzonych ofert jest przechowywany w `data/seen-offers.json`. Błędy pojedynczej strony są logowane, ale nie zatrzymują pozostałych wyszukiwań.

## Testy i kontrola jakości

```bash
npm run test
npm run build
npm run lint
```

## GitHub Actions

Workflow `.github/workflows/offer-monitor.yml` uruchamia monitor co 5 minut lub ręcznie przez `workflow_dispatch`, a następnie zapisuje zmiany `data/seen-offers.json`.

W repozytorium wybierz **Settings → Secrets and variables → Actions → New repository secret** i dodaj:

1. `TELEGRAM_TOKEN` — token otrzymany od BotFather.
2. `TELEGRAM_CHAT_ID` — identyfikator czatu, na który bot ma wysyłać wiadomości.

Bot musi mieć dostęp do tego czatu. Workflow ma uprawnienie `contents: write`, aby commitować zaktualizowany plik stanu.
