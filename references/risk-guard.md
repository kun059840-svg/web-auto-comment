# Risk Guard

Comment automation can fail in ugly ways. Use these rules.

## 1. Confirmation policy

Default policy:
- new site -> dry-run
- unfamiliar site -> confirm-first
- known stable site -> submit allowed when user intent is explicit

## 2. Rate limits

Minimum recommendation:
- same account, same site: wait at least 2-5 minutes between comments
- same thread: avoid repeated comments in a short window
- same text: avoid posting near-identical copies repeatedly

## 3. Dedupe

Before posting, check whether one of these is true:
- same URL + same intended comment already attempted
- same page already has a visible similar comment
- same account has just commented in the same thread

If yes, skip or ask.

## 4. Anti-bot blockers

Stop if you see:
- CAPTCHA
- slider verification
- SMS/email re-auth challenge
- “too frequent” / “操作过于频繁” / “try again later”
- silent failure after submit with no success signal

## 5. Moderation uncertainty

Some sites accept submission but hide comments for review.

If suspected, report:
- submitted: yes
- verified: no
- note: possible moderation hold

## 6. Human handoff

If the page is at the final submit state but risk is high:
- stop
- tell the user exactly what is ready
- ask for go/no-go

## 7. No false completion

Never say “posted” unless verified.
Use one of:
- prepared
- attempted
- submitted, not verified
- posted and verified
