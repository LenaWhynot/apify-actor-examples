import {readFileSync} from 'node:fs';
const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const catalog = read('actors.json');
const [example, mode] = process.argv.slice(2);
if (!Object.hasOwn(catalog, example)) throw new Error('Choose ' + Object.keys(catalog).join(', '));
const config = catalog[example];
const input = read('examples/' + example + '/input.json');
if (mode !== '--run') {
  console.log(config, input);
} else {
  if (!process.env.APIFY_TOKEN) throw new Error('Set APIFY_TOKEN first');
  const actor = config.actor.replace('/', '~');
  const url = 'https://api.apify.com/v2/actors/' + actor + '/run-sync-get-dataset-items?maxTotalChargeUsd=' + config.capUSD + '&timeout=120';
  const response = await fetch(url, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(150000),
    headers: {'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.APIFY_TOKEN},
    body: JSON.stringify(input)
  });
  if (!response.ok) throw new Error('HTTP ' + response.status + '. Check existing runs before retrying.');
  console.log(await response.json());
}
