# Generic Site Profile

Use this when there is no site-specific profile yet.

## Assumptions

- comments may require login
- comment editor may be lazy-loaded
- submit button may remain disabled until valid input is present
- success may only be weakly observable

## Generic procedure

1. Open page.
2. Look for logged-in vs logged-out signals.
3. Scroll near comment area.
4. Try to expand collapsed editor.
5. Search in this order:
   - `textarea`
   - `[contenteditable='true']`
   - `.comment-editor`
   - `.reply-editor`
6. If normal input fails, switch to JS-based insertion.
7. Search for submit buttons by:
   - visible buttons near editor
   - common labels: Post / Reply / Submit / 评论 / 回复 / 发布 / 发送
8. Verify after submit by checking comment list, count, or toast.

## Recommended mode

- first use: dry-run
- second use after validation: confirm-first

## Generic profile example

```json
{
  "site": "generic",
  "match": ["*"],
  "requires_login": true,
  "login_signals": [".avatar", ".user-menu"],
  "logged_out_signals": ["a[href*='login']", "button.login"],
  "comment_box_selectors": ["textarea", "[contenteditable='true']", ".comment-editor"],
  "submit_selectors": ["button[type='submit']", "button"],
  "success_signals": [".comment-item", ".toast-success"],
  "anti_bot_signals": ["iframe[src*='captcha']", "text=验证", "text=too frequent"],
  "input_mode": "auto",
  "fallback_input_mode": "js-eval",
  "submit_mode": "click"
}
```
