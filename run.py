"""Preview locally. --run performs a single paid request with a charge ceiling."""
import argparse
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parent
catalog = json.loads((root / 'actors.json').read_text())
parser = argparse.ArgumentParser()
parser.add_argument('example', choices=catalog)
parser.add_argument('--run', action='store_true')
args = parser.parse_args()
config = catalog[args.example]
body = (root / 'examples' / args.example / 'input.json').read_bytes()
if not args.run:
    print(config, json.loads(body))
else:
    actor = config['actor'].replace('/', '~')
    url = f"https://api.apify.com/v2/actors/{actor}/run-sync-get-dataset-items?maxTotalChargeUsd={config['capUSD']}&timeout=120"
    request = Request(url, data=body, headers={
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + os.environ['APIFY_TOKEN'],
    })
    with urlopen(request, timeout=150) as response:
        print(json.dumps(json.load(response), indent=2, ensure_ascii=False))
