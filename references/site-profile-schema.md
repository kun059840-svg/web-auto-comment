# Site Profile Schema

A site profile describes how the skill should adapt to one site or one family of sites.

## Required fields

```json
{
  "site": "example-site",
  "match": ["example.com", "www.example.com"],
  "requires_login": true,
  "login_signals": [".avatar", "button.logout"],
  "logged_out_signals": ["button.login", "a[href*='login']"],
  "comment_box_selectors": [
    "textarea",
    "[contenteditable='true']",
    ".comment-editor"
  ],
  "submit_selectors": [
    "button[type='submit']",
    ".comment-submit"
  ],
  "success_signals": [
    ".comment-item",
    ".toast-success"
  ],
  "anti_bot_signals": [
    "iframe[src*='captcha']",
    ".geetest_panel",
    "text=验证",
    "text=CAPTCHA"
  ],
  "input_mode": "auto",
  "fallback_input_mode": "js-eval",
  "submit_mode": "click",
  "notes": [
    "Prefer dry-run for first use"
  ]
}
```

## Field guidance

### `match`
Hostnames or recognizable URL patterns.

### `requires_login`
Whether comments normally require account auth.

### `login_signals` / `logged_out_signals`
Use these to quickly detect whether the current session can comment.

### `comment_box_selectors`
Ordered from most reliable to least reliable.

### `submit_selectors`
Ordered from most reliable to least reliable.

### `success_signals`
Things that indicate a successful post.

### `anti_bot_signals`
Anything indicating CAPTCHA, risk control, review-hold, or anti-automation challenge.

### `input_mode`
Allowed values:
- `auto`
- `fill`
- `type`
- `contenteditable`
- `js-eval`

### `fallback_input_mode`
The backup path if the primary input method fails.

### `submit_mode`
Allowed values:
- `click`
- `keyboard-shortcut`
- `js-eval`

## Best practice

- Keep profiles minimal.
- Put fragile site-specific notes in the site file, not the main SKILL.md.
- Prefer host-level matching + a few high-confidence selectors.
- Do not hardcode ephemeral element ids.
