# Custom Site Template

Use this template when a site is not yet covered.

## Step 1: identify site family

Questions:
- blog / forum / social / SaaS app / help center?
- comment is top-level or reply?
- login required?
- plain textarea or rich editor?

## Step 2: inspect stable signals

Capture:
- logged-in indicator
- logged-out indicator
- comment box selectors
- submit button selectors
- success signals
- anti-bot signals

## Step 3: choose input mode

- plain textarea -> `fill`
- event-driven editor -> `type`
- rich editor -> `contenteditable`
- broken legacy editor -> `js-eval`

## Step 4: define safe default mode

For first use on new site:
- `dry-run` or `confirm-first`

## Step 5: write profile

```json
{
  "site": "custom-site-name",
  "match": ["example.com"],
  "requires_login": true,
  "login_signals": [],
  "logged_out_signals": [],
  "comment_box_selectors": [],
  "submit_selectors": [],
  "success_signals": [],
  "anti_bot_signals": [],
  "input_mode": "auto",
  "fallback_input_mode": "js-eval",
  "submit_mode": "click",
  "notes": []
}
```

## Step 6: validate

Before trusting the profile:
- test locating the editor
- test draft insertion
- test submit path in confirm-first mode
- verify post-submit signal

If verification is weak, mark the profile as provisional.
