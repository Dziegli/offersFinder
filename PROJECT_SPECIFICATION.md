\# OLX / Allegro Lokalnie Monitor



\## Goal



Create a complete Node.js + TypeScript + Playwright project that monitors OLX and Allegro Lokalnie search results and sends instant Telegram notifications about new offers.



The solution should be production-ready and deployable to GitHub.



\---



\# Technology Stack



\- Node.js 22

\- TypeScript

\- Playwright

\- GitHub Actions

\- Telegram Bot API

\- Vitest

\- ESLint

\- Prettier



\---



\# Main Requirements



\## 1. Offer Monitoring



The application must monitor one or many search result URLs.



Examples:



```text

OLX\_URL

ALLEGRO\_LOKALNIE\_URL

```



For every offer collect:



\- title

\- price

\- location

\- offer URL

\- offer ID

\- publication date (if available)



\---



\## 2. New Offer Detection



The system must persist already processed offers.



Store data in:



```text

data/seen-offers.json

```



The unique key should be:



```text

offerId

```



or



```text

offer URL

```



Only new offers should trigger notifications.



\---



\## 3. Telegram Notifications



Use environment variables:



```env

TELEGRAM\_TOKEN=

TELEGRAM\_CHAT\_ID=

```



Notification format:



```text

🚨 NEW OFFER



Title: Steam Deck OLED

Price: 1800 PLN

Location: Wrocław



Link:

https://...

```



\---



\## 4. Search Filters



Filters must be configurable.



Example:



```typescript

maxPrice: 2000

```



Required keywords:



```typescript

\[

&#x20; "oled"

]

```



Excluded keywords:



```typescript

\[

&#x20; "uszkodzony",

&#x20; "na części",

&#x20; "zamienię",

&#x20; "rezerwacja"

]

```



Only offers that pass all filters should trigger notifications.



\---



\## 5. Configuration



All configuration must be located in:



```text

src/config/config.ts

```



Example:



```typescript

export const config = {

&#x20; intervalMinutes: 5,

&#x20; maxPrice: 2000,

&#x20; searchUrls: \[

&#x20;   "https://...",

&#x20;   "https://..."

&#x20; ]

};

```



\---



\## 6. Logging



Log every operation.



Example:



```text

\[2026-12-02 09:00:00]

NEW OFFER

Steam Deck OLED

1800 PLN

```



Include:



\- timestamp

\- portal

\- offer title

\- price

\- processing result



\---



\## 7. GitHub Actions



Create a workflow that:



\- runs every 5 minutes

\- supports manual execution using workflow\_dispatch

\- restores dependencies

\- executes monitoring

\- updates seen-offers.json

\- commits changes automatically

\- pushes updates back to repository



Workflow file:



```text

.github/workflows/offer-monitor.yml

```



\---



\## 8. Project Structure



Project structure should be:



```text

src/

├── config

├── scrapers

├── notifications

├── storage

├── services

├── utils

└── tests

```



\---



\## 9. Scrapers



Implement dedicated scrapers:



```text

src/scrapers/olxScraper.ts

src/scrapers/allegroLokalnieScraper.ts

```



Each scraper should:



\- return normalized offer objects

\- support retry logic

\- handle temporary failures

\- provide meaningful error messages



\---



\## 10. Offer Model



Create a common offer interface.



Example:



```typescript

interface Offer {

&#x20; id: string;

&#x20; source: string;

&#x20; title: string;

&#x20; price: number;

&#x20; location?: string;

&#x20; url: string;

&#x20; createdAt?: string;

}

```



\---



\## 11. Error Handling



Requirements:



\- retry failed requests

\- configurable retry count

\- timeout handling

\- graceful shutdown

\- detailed error logging



The application should never crash because a single page fails.



\---



\## 12. Storage Layer



Create a dedicated storage module.



Responsibilities:



\- load seen offers

\- save seen offers

\- update state

\- avoid duplicate records



\---



\## 13. Unit Tests



Use:



```text

Vitest

```



Create tests for:



\- offer filtering

\- duplicate detection

\- storage layer

\- scraper parsing



Target coverage:



```text

80%+

```



\---



\## 14. Linting \& Formatting



Configure:



\- ESLint

\- Prettier

\- TypeScript strict mode



Code must pass all checks.



\---



\## 15. README



Generate a complete README.md containing:



\### Installation



```bash

npm install

```



\### Local Run



```bash

npm run start

```



\### Test Execution



```bash

npm run test

```



\### Environment Variables



```env

TELEGRAM\_TOKEN=

TELEGRAM\_CHAT\_ID=

```



\### GitHub Secrets Configuration



Explain step-by-step how to configure:



\- TELEGRAM\_TOKEN

\- TELEGRAM\_CHAT\_ID



\---



\# Advanced Requirements



\## Use JSON Data Whenever Possible



If OLX or Allegro Lokalnie expose data inside page JSON objects or API calls, use those sources instead of HTML scraping.



Avoid brittle selectors whenever possible.



\---



\## Anti-Bot Protection



Implement:



\- retry strategy

\- browser fingerprint stabilization

\- configurable user-agent



\---



\## Notification Extensions



The architecture should allow adding:



\- Discord

\- Email

\- Microsoft Teams



without changing scraper code.



\---



\## Performance



Use:



\- Playwright Chromium

\- headless mode

\- minimal browser instances

\- reusable browser context



\---



\## Deliverables



Generate all required files:



\- package.json

\- tsconfig.json

\- eslint.config.js

\- prettier.config.js

\- README.md

\- .env.example

\- GitHub Actions workflow

\- complete TypeScript source code



The generated project should compile and run without additional modifications.

