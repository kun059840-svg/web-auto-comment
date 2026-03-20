# Xiaohongshu Site Notes

Xiaohongshu-style sites often use dynamic UI, delayed editors, and comment entry from notification or content detail views.

## Key lessons

- do not assume the comment box is a plain textarea
- comments may appear in modal/thread contexts
- contenteditable or custom editor nodes are common
- page flow can change after each click, so re-check state

## Practical strategy

- prefer stable entry path before interacting
- inspect whether the comment editor is hidden until clicking a reply trigger
- use contenteditable-aware input when standard fill fails
- verify with visible reply text or updated thread state

## Risk notes

- anti-bot / app-only / scan-to-view prompts are common
- for unfamiliar flows, stop at confirm-first

## Profile hints

```json
{
  "site": "xiaohongshu",
  "match": ["xiaohongshu.com"],
  "requires_login": true,
  "comment_box_selectors": ["[contenteditable='true']", "textarea", "p.content-input"],
  "submit_selectors": ["button", "[role='button']"],
  "success_signals": [".comment-item", "text=回复成功", "text=发送成功"],
  "anti_bot_signals": ["text=请扫码", "text=验证", "iframe[src*='captcha']"],
  "input_mode": "contenteditable",
  "fallback_input_mode": "js-eval",
  "submit_mode": "click"
}
```
