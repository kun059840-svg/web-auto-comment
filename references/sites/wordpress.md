# WordPress Comment Forms

WordPress blogs often use standard forms, but themes vary.

## Common traits

- plain textarea forms are common
- submit buttons are usually standard buttons
- login may be optional on some blogs
- anti-spam plugins may introduce moderation or challenge flows

## Practical strategy

- prefer normal textarea fill first
- inspect required fields: name / email / website
- if guest comment requires extra fields, stop and ask before submitting personal data
- after submit, verify whether the comment appears immediately or enters moderation

## Profile hints

```json
{
  "site": "wordpress",
  "match": ["wp-comments-post", "/comments/"],
  "requires_login": false,
  "comment_box_selectors": ["textarea[name='comment']", "#comment", "textarea"],
  "submit_selectors": ["#submit", "button[type='submit']"],
  "success_signals": [".comment-list", "#comments", "text=Your comment is awaiting moderation"],
  "anti_bot_signals": ["iframe[src*='captcha']", "text=awaiting moderation"],
  "input_mode": "fill",
  "fallback_input_mode": "type",
  "submit_mode": "click"
}
```
