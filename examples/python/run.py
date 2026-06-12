"""
etsy-listings — Python example.

    pip install apify-client
    export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
    python run.py

Docs: https://apify.com/bovi/etsy-listings
"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {   'searchKeywords': 'handmade soy candle',
    'shopId': '12345678',
    'maxItems': 100,
    'enrichDetails': True}

run = client.actor("bovi/etsy-listings").call(run_input=run_input)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
