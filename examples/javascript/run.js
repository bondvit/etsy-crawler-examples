/**
 * etsy-listings — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/etsy-listings
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "searchKeywords": "handmade soy candle",
    "shopId": "12345678",
    "maxItems": 100,
    "enrichDetails": true
};

const run = await client.actor('bovi/etsy-listings').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
