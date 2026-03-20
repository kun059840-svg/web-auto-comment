# web-auto-comment

A practical browser-automation skill/starter for commenting on websites with:

- site profiles
- login checks
- risk guards
- dedupe
- rate limiting
- verification-first reporting
- dry-run / confirm-first / submit modes

## What it is

This is **not** a magical universal commenter that works on every website without adaptation.

It is a **reusable comment automation framework**:
- a generic execution flow
- per-site profile configs
- safety rails to avoid false success and reckless posting

## Current status

This repository is **practical starter / early real-world version**.

Included:
- reusable skill docs
- site profiles
- CLI runner scaffold
- JSON profiles
- logging / dedupe / rate-limit helpers
- GitHub-ready repo layout

## Modes

- `dry-run` — inspect and prepare only
- `confirm-first` — reach ready-to-submit state and stop
- `submit` — submit only when allowed and explicit

## Quick start

```bash
git clone https://github.com/kun059840-svg/web-auto-comment.git
cd web-auto-comment
npm install
cp .env.example .env
node cli/run-comment.js --profile profiles/generic.json --url "https://example.com/post/123" --comment "hello world" --mode dry-run
```

## If Playwright is not installed

```bash
npm install
npx playwright install chromium
```

## Example

```bash
node cli/run-comment.js \
  --profile profiles/wordpress.json \
  --url "https://example.com/blog/post" \
  --comment "Great post. This part was especially useful." \
  --mode confirm-first
```

## Output contract

The runner prints structured JSON with:

- site
- url
- mode
- loginStatus
- profileUsed
- commentTargetFound
- inputModeUsed
- submitted
- verified
- riskNotes
- nextSuggestedAction

## Repo layout

```text
cli/
  run-comment.js
src/
  runner.js
  profile-loader.js
  risk-guard.js
  verifier.js
profiles/
  generic.json
  wordpress.json
  discuz.json
  reddit.json
  xiaohongshu.json
skill/
  SKILL.md
references/
scripts/
assets/
```

## Safety

- never report posted unless verified
- stop on captcha / anti-bot / frequency warnings
- preserve dry-run and confirm-first as first-class modes
- prefer adaptation over brittle blind retries

## Recommended next real-world step

Pick a concrete target site and validate selectors in-browser, then refine its profile.
