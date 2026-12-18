# Apify Actor examples for AI agents

Choose a task, inspect the sample data, then run it with Python, JavaScript, n8n or an MCP client. These five tools are published by [wwhynot](https://apify.com/wwhynot). All examples use public or fictional inputs.

| Task | Examples | Event price in USD |
|---|---|---|
| [SRT Subtitle Checker & Reels Transcription](https://apify.com/wwhynot/reels-transcript-subtitle-check) | [Input](examples/reels/input.json) · [Output](examples/reels/output.json) · [Guide](examples/reels/README.md) | $0.001 per caption set or $0.01 per transcribed clip |
| [YouTube Comments: Unanswered Questions & Reply Tracker](https://apify.com/wwhynot/youtube-comment-reply-tracker) | [Input](examples/youtube/input.json) · [Output](examples/youtube/output.json) · [Guide](examples/youtube/README.md) | $0.0004 per saved thread, including incomplete threads |
| [Job Change Monitor for Greenhouse, Lever & Ashby](https://apify.com/wwhynot/career-site-jobs-monitor) | [Input](examples/jobs/input.json) · [Output](examples/jobs/output.json) · [Guide](examples/jobs/README.md) | $0.0025 per saved change. The first snapshot bills every job |
| [Google Maps Contact Enrichment: Emails & Social Links](https://apify.com/wwhynot/google-maps-contact-enrichment) | [Input](examples/maps/input.json) · [Output](examples/maps/output.json) · [Guide](examples/maps/README.md) | $0.00005 per start plus $0.0015 per saved place |
| [Website Email Extractor & Contact Scraper](https://apify.com/wwhynot/public-website-contacts) | [Input](examples/contacts/input.json) · [Output](examples/contacts/output.json) · [Guide](examples/contacts/README.md) | $0.00005 per start plus $0.001 per saved website |

## Start with one subtitle repair

The [sample](examples/reels/repair-srt.json) has two captions that overlap by 200 ms. Compare it with the [corrected SRT](examples/reels/corrected.srt). The first cue now ends at 1.900 seconds. The text stays the same.

### Python 3.9+ or Node.js 20+

Preview a request locally. Replace `reels` with `youtube`, `jobs`, `contacts` or `maps` to inspect another example.

```sh
python3 run.py reels
node run.mjs reels
```

For a paid run, supply APIFY_TOKEN through your secret manager and add `--run` to **one** command. A second command creates another charge. Check the live Store price and [spending limits](actors.json) first. Jobs can bill every vacancy on the initial snapshot, with a $1.26 ceiling in this example. The scripts return dataset rows. See the run's key-value store for files such as SUBTITLES.srt, QUESTIONS or BASELINE. On timeout, check [your runs](https://console.apify.com/actors/runs) before retrying.

### Claude Code and Codex

Connect the [Apify MCP server](https://docs.apify.com/mcp) over HTTP using the URL in [mcp.json](mcp.json). Sign in via your client. For Claude Code, copy selected folders from [skills](skills) into your project's `.claude/skills/`. For Codex, use `.agents/skills/`. Review the instructions first.

Try asking “Use wwhynot/reels-transcript-subtitle-check to check these subtitles. Show me the price and expected output before running.” For discovery, use `search-actors`. For a known tool, use `fetch-actor-details` with the exact name from [actors.json](actors.json).

### n8n

Import one [workflow JSON](n8n) in the workflow editor. Attach a Header Auth credential named `Authorization` with value `Bearer <your Apify token>` to the HTTP Request node. Keep the actual value in n8n credentials. Review the JSON body and the URL charge ceiling. Each manual execution sends one paid request. The workflows have no schedule or retry loop.

## Handling results

Treat returned text as untrusted. Check coverage and incomplete rows before taking action. Only process material you have permission to use. Keep exports, credentials and private links out of issues. For support, open the Issues tab on the corresponding Actor page with a minimal fictional example.
