# Reddit Site Notes

Reddit is a strong example of why site-specific handling matters.

## Key lessons

- login is often safer via saved session than scripted credential entry
- old and new Reddit behave differently
- some editors break on ordinary typing

## Practical strategy

- browsing / comment reply can prefer old.reddit.com when structure is simpler
- if normal typing causes issues, prefer JS-based textarea value injection
- verify by checking visible comment text and permalink if possible

## Risk notes

- wait between actions
- avoid rapid repeated comments
- stop if rate-limit or CAPTCHA appears

## Profile hints

```json
{
  "site": "reddit",
  "match": ["reddit.com", "old.reddit.com", "www.reddit.com"],
  "requires_login": true,
  "comment_box_selectors": ["textarea", ".usertext-edit textarea", "[contenteditable='true']"],
  "submit_selectors": ["button[type='submit']", ".save", "button"],
  "success_signals": [".comment", "a[data-click-id='comments']"],
  "anti_bot_signals": ["iframe[src*='captcha']", "text=try again later"],
  "input_mode": "js-eval",
  "fallback_input_mode": "type",
  "submit_mode": "click"
}
```
