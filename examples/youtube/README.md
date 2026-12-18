# [YouTube Comments: Unanswered Questions & Reply Tracker](https://apify.com/wwhynot/youtube-comment-reply-tracker)

## When to use this Actor

Find unanswered YouTube questions in a thread export for a video you manage.

## When NOT to use this Actor

You need automatic replies, sentiment analysis or proof about comments missing from the export.

## Agent example

> Use my YouTube comment export to list questions with no visible creator reply. Keep incomplete threads in a separate review list.

In an Apify MCP client, call `fetch-actor-details` with `actor` set to `wwhynot/youtube-comment-reply-tracker`. Check pricing and the input schema. After the user approves the budget, use `call-actor` with this Actor and the JSON below as input. Check the run status before reading output.

**Cost** — $0.0004 per saved thread, including incomplete threads. Check the current price on the Store page before running.

**Input**

```json
{
  "videoId": "DemoVid0001",
  "threads": [
    {
      "snippet": {
        "videoId": "DemoVid0001",
        "channelId": "UCAAAAAAAAAAAAAAAAAAAAAA",
        "totalReplyCount": 0,
        "topLevelComment": {
          "id": "DemoThread11",
          "snippet": {
            "authorChannelId": {
              "value": "UCBBBBBBBBBBBBBBBBBBBBBB"
            },
            "textDisplay": "What is the next step?"
          }
        }
      }
    }
  ]
}
```

**One output row** · Sample dataset rows from a fictional test.

```json
{
  "commentUrl": "https://www.youtube.com/watch?v=DemoVid0001&lc=DemoThread11",
  "isQuestion": true,
  "status": "unanswered",
  "expectedReplies": 0,
  "observedReplies": 0,
  "ownerReplies": 0
}
```

Read QUESTIONS for the links. Only queue rows where isQuestion is true and status is unanswered. The sample has one of each status.
