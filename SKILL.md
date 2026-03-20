---
name: web-auto-comment
description: Automate commenting on websites via browser automation with site-specific profiles, login checks, risk guards, dedupe, verification, and human-confirmation fallbacks. Use when a user wants to post comments or replies on websites, forums, blogs, social platforms, or web apps, especially when the site differs each time and needs a reusable process rather than one hardcoded flow.
---

# Web Auto Comment

Use this skill for **website commenting and replying workflows**.

This is not a “one selector fits all sites” skill. It is a **comment automation framework** built from:

- browser automation as the execution layer
- site profiles as the adaptation layer
- risk guard / dedupe / verification as the safety layer

If exactly one site-specific skill already exists and clearly fits better, use that instead. Otherwise use this skill.

## What this skill is for

- commenting on arbitrary websites
- replying to forum threads or article comments
- handling rich-text / textarea / contenteditable comment boxes
- checking login state before attempting comment actions
- stopping safely when CAPTCHA / rate limit / moderation risk appears
- building new site profiles when a site is not yet supported

## Hard boundaries

- Default to **draft / pre-submit / confirmation-first** mode for unfamiliar or risky sites.
- Never claim a comment was posted unless success was verified.
- If the site triggers CAPTCHA, hard anti-bot checks, or unclear moderation state, stop and report.
- Do not brute-force selectors repeatedly. Inspect, adapt, retry once, then switch strategy.
- For a brand new site, start with dry-run and produce a site profile.

## Required workflow

1. Identify the target site and comment target URL.
2. Read `references/site-profile-schema.md`.
3. Choose the best existing site profile from `references/sites/`.
4. If no profile fits, read `references/sites/custom-site-template.md` and use generic flow.
5. Read `references/workflow-overview.md`.
6. Read `references/risk-guard.md` before executing submit actions.
7. Use browser automation to:
   - open target page
   - detect login state
   - locate comment editor
   - prepare / insert comment text
   - verify submit button and state
   - submit only if allowed by mode
   - verify result
8. Log key result fields in a structured note to the user:
   - site
   - url
   - mode used
   - login status
   - input mode used
   - submit result
   - verification result
   - any blocker / captcha / moderation signal

## Operating modes

### 1. dry-run
Use when:
- site is new
- login state is unclear
- selector confidence is low
- user only asked for feasibility / setup

Do:
- navigate
- inspect
- detect comment box
- fill draft if safe
- stop before submit

### 2. confirm-first
Default for:
- unfamiliar sites
- higher-risk communities
- high-value accounts

Do:
- prepare comment
- reach ready-to-submit state
- ask user before final submit

### 3. submit
Use only when:
- site profile is known or execution is clearly low-risk
- login state is valid
- risk guard passes
- user intent is explicit

## Input strategy priority

Try in this order unless site profile says otherwise:

1. `fill`
2. `type`
3. `contenteditable` handling
4. JS/evaluate injection

Reason: different sites break differently.

## Verification rules

A comment is only “posted” if one or more of these is confirmed:

- new comment appears in the thread
- success toast/banner appears
- comment count changes consistently
- reload still shows the comment

If none of these are confirmed, report as:
- attempted
- not verified

## When adding a new site profile

Read:
- `references/sites/custom-site-template.md`
- `references/site-profile-schema.md`

Then produce a reusable profile covering:
- host matching
- login signals
- comment editor selectors
- submit selectors
- success signals
- anti-bot indicators
- preferred input mode
- fallback strategy

Keep the profile generic and reusable.

## Recommended references to read by situation

- Generic site or unknown site → `references/sites/generic.md`
- Reddit-like forum / thread reply → `references/sites/reddit.md`
- Xiaohongshu / creator-social style site → `references/sites/xiaohongshu.md`
- Blog comment forms → `references/sites/wordpress.md`
- Chinese forum systems → `references/sites/discuz.md`

## Output format

At the end, report with this shape:

- Site:
- URL:
- Mode:
- Login status:
- Profile used:
- Comment target found:
- Input mode used:
- Submitted:
- Verified:
- Risk notes:
- Next suggested action:

Keep it factual. Do not overstate success.
