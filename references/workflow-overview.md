# Workflow Overview

## Standard flow

1. Confirm target URL and desired comment text.
2. Identify site family.
3. Load matching site profile.
4. Open page and wait for stable load.
5. Detect whether user is logged in.
6. Detect anti-bot or moderation blockers.
7. Locate comment target area.
8. Choose input mode.
9. Insert comment text.
10. Validate submit affordance.
11. Submit only if mode allows.
12. Verify success.
13. Report result factually.

## Page inspection rules

- Prefer a small number of high-signal checks.
- Avoid repeated blind clicking.
- If selectors fail once, inspect structure before retrying.
- If the editor is hidden until a click, expand first, then inspect again.

## Input mode decision

### Use `fill`
For standard textareas and simple inputs.

### Use `type`
For sites that depend on key events or live character handling.

### Use `contenteditable`
For rich-text editors and social sites.

### Use `js-eval`
For stubborn editors, legacy forms, or sites that break on ordinary typing.

## Verification ladder

### Strong verification
- new comment visible with expected text
- comment persists after reload

### Medium verification
- success toast + count change

### Weak verification
- submit accepted but no reliable visible signal

If verification is weak, say so explicitly.

## Failure handling

- 1st failure: inspect and switch input strategy
- 2nd failure: stop and report blocker
- CAPTCHA / rate limit / auth wall: stop immediately
