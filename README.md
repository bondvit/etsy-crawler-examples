# Etsy Crawler — examples

Runnable examples for the **[Etsy Scraper — Listings, Prices & Tags via Official API | $4/1K](https://apify.com/bovi/etsy-listings)** on Apify.

Scrape Etsy active listings: title, price, currency, quantity, tags, views, favorites, and taxonomy. Uses the official Etsy Open API v3 — structured, reliable data. Free Etsy API key required (etsy.com/developers — takes 5 min). Pay per result.

## What you get per record
see the actor's output schema on the Store page

## Who uses this
- **Niche research** — what sells in a handmade/craft category, at what price points.
- **Shop monitoring** — track a competitor shop's new listings and review velocity.
- **Price tracking** — asking-price bands for a product type across the marketplace.

## Quickstart
1. Get your Apify token: <https://console.apify.com/account/integrations>
2. Run a language example below. Both call the actor and print the results.

| Example | File |
|---|---|
| Python (`apify-client`) | [`examples/python/run.py`](examples/python/run.py) |
| JavaScript (`apify-client`) | [`examples/javascript/run.js`](examples/javascript/run.js) |

## Example input
```json
{
  "searchKeywords": "handmade soy candle",
  "shopId": "12345678",
  "maxItems": 100,
  "enrichDetails": true
}
```

## Links
- **Actor on Apify Store:** <https://apify.com/bovi/etsy-listings>
- **Apify client docs:** [Python](https://docs.apify.com/api/client/python/) · [JavaScript](https://docs.apify.com/api/client/js/)

---
_MIT-licensed examples. The actor runs on the caller's Apify account (you pay platform compute + per-result)._
