# Discuz / Chinese Forum Notes

Many Chinese forums use custom editors, reply layers, and stricter anti-spam checks.

## Common traits

- reply editor may be hidden until click
- UBB/editor wrappers may obscure the real input node
- flood-control messages are common
- login is usually required

## Practical strategy

- click reply first, then inspect the real editor
- prefer textarea / iframe / contenteditable inspection in that order
- watch for frequent-post warnings and stop immediately when seen
- verify by locating the reply in-thread after refresh if possible

## Profile hints

```json
{
  "site": "discuz-like",
  "match": ["forum.php", "thread-", "discuz"],
  "requires_login": true,
  "comment_box_selectors": ["textarea", "iframe", "[contenteditable='true']", ".edt"],
  "submit_selectors": ["button", "input[type='submit']", ".pn"],
  "success_signals": [".plhin", ".pcb", "text=回复", "text=发表成功"],
  "anti_bot_signals": ["text=发帖间隔", "text=操作过于频繁", "iframe[src*='captcha']"],
  "input_mode": "auto",
  "fallback_input_mode": "js-eval",
  "submit_mode": "click"
}
```
