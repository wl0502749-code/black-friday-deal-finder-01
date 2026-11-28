# Deal Beacon — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/wl0502749-code/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/wl0502749-code/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Deal Beacon** is a Black Friday & Cyber Monday 2026 deal finder: 37 verified deals, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict on whether it is really a deal.

## What it does

- **37 real deals** across Audio, Wearables, Laptops, Tablets, Phones, Smart home, Gaming, Accessories, Home, Kitchen, Toys and TVs, from Amazon, Target, Walmart and Best Buy.
- **Search and filters that work**: free-text search, category, store, minimum discount (30/40/50%+), verdict, and sorting by biggest % off, biggest $ saving, new lows first, or price.
- **One page per deal** (`#/deal/<id>`) with the full facts, the evidence behind its verdict, and a link to the product at its store.
- **An honest verdict on every deal**: NEW LOW only when the source itself calls the price an all-time low; STRONG DEAL at 30%+ off or $100+ saved; ROUTINE SALE for a modest cut with no record-low claim. The site says what the evidence is — including where a list price looks softer than the street price.
- **Works on desktop and phone**, with no network requests at all: the deals are data in `app/deals.js`.

## How the deals were checked

Every price was read by the builder on **28 November 2026, about 01:50 UTC**, from a deals source that names the store and the price:

- 9to5Toys, "Last Call — Amazon's 2026 main event Black Friday sale ends soon" (published 2026-11-28 01:00 UTC) — the 27 Amazon deals.
- Hunt4Freebies, "Best Black Friday Deals 2026 — Live List" (updated 2026-11-27 18:11 ET) — the Target, Walmart and Best Buy deals.
- Slickdeals, "The Best Black Friday TV Deals" — the Best Buy TV prices.

The site's footer names the sources and the check time on every page. Prices change and stock sells out, so the site tells shoppers to confirm on the store page.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `http://localhost:8080` in a browser. `main.ts` hands the site in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — the shell (header, mount point, methodology footer).
- `app/style.css` — the whole look: warm paper, dark header, card grid.
- `app/deals.js` — the 37 verified deals, the verdict rule, and the price maths.
- `app/filters.js` — pure filter and sort functions.
- `app/render.js` — the list, card and deal-page HTML.
- `app/main.js` — routing (`#/` and `#/deal/<id>`) and the toolbar wiring.
- `main.ts` — the entrypoint: copies the site and builds the dossier.
- `vendor/makefun-frontend.ts` — the kit's library, unchanged.
- `screenshots/` — 4 real renders of the site in Chrome (list, filtered list, deal page, phone view).

## License

MIT. See [LICENSE](LICENSE).

---
Built for the [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01?ref=4rzbqkgp) competition on make.fun.
