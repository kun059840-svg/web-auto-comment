import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { checkRisk } from './risk-guard.js';
import { verifyOutcome } from './verifier.js';

function firstMatch(page, selectors) {
  return (async () => {
    for (const s of selectors || []) {
      try {
        const loc = page.locator(s).first();
        if (await loc.count()) return { selector: s, locator: loc };
      } catch (_) {}
    }
    return null;
  })();
}

async function visibleTextExists(page, text) {
  try {
    return await page.getByText(text, { exact: false }).first().isVisible({ timeout: 1000 });
  } catch (_) {
    return false;
  }
}

export async function runCommentFlow({ profile, url, comment, mode, headless, cwd }) {
  const out = {
    ok: false,
    site: profile.site,
    url,
    mode,
    loginStatus: 'unknown',
    profileUsed: profile.site,
    commentTargetFound: false,
    inputModeUsed: null,
    submitted: false,
    verified: false,
    riskNotes: [],
    nextSuggestedAction: null
  };

  const risk = checkRisk({ profile, mode });
  out.riskNotes.push(...risk.notes);
  if (!risk.allowed) {
    out.nextSuggestedAction = 'Use dry-run or confirm-first';
    return out;
  }

  const browser = await chromium.launch({ headless });
  const page = await browser.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(1500);

    for (const s of profile.anti_bot_signals || []) {
      if (s.startsWith('text=')) {
        const t = s.slice(5);
        if (await visibleTextExists(page, t)) {
          out.riskNotes.push(`anti-bot signal detected: ${t}`);
          out.nextSuggestedAction = 'Stop and ask for manual takeover';
          return out;
        }
      } else {
        try {
          if (await page.locator(s).first().count()) {
            out.riskNotes.push(`anti-bot selector detected: ${s}`);
            out.nextSuggestedAction = 'Stop and ask for manual takeover';
            return out;
          }
        } catch (_) {}
      }
    }

    const loginHit = await firstMatch(page, profile.login_signals || []);
    const loggedOutHit = await firstMatch(page, profile.logged_out_signals || []);
    if (loginHit) out.loginStatus = 'logged-in';
    else if (loggedOutHit) out.loginStatus = 'logged-out';

    const boxHit = await firstMatch(page, profile.comment_box_selectors || []);
    if (!boxHit) {
      out.nextSuggestedAction = 'Refine site profile selectors';
      return out;
    }
    out.commentTargetFound = true;

    const preferred = profile.input_mode || 'auto';
    const fallback = profile.fallback_input_mode || 'js-eval';

    async function tryInput(modeName) {
      const loc = boxHit.locator;
      if (modeName === 'fill') {
        await loc.fill(comment);
      } else if (modeName === 'type') {
        await loc.click();
        await loc.type(comment, { delay: 20 });
      } else if (modeName === 'contenteditable') {
        await loc.click();
        await page.keyboard.type(comment, { delay: 20 });
      } else if (modeName === 'js-eval') {
        await page.evaluate(({ selector, comment }) => {
          const el = document.querySelector(selector);
          if (!el) throw new Error('comment box not found');
          if (el.matches('textarea,input')) {
            el.value = comment;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
          } else {
            el.textContent = comment;
            el.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }, { selector: boxHit.selector, comment });
      } else {
        try { await loc.fill(comment); }
        catch { await page.evaluate(({ selector, comment }) => {
          const el = document.querySelector(selector);
          if (!el) throw new Error('comment box not found');
          if (el.matches('textarea,input')) el.value = comment;
          else el.textContent = comment;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }, { selector: boxHit.selector, comment }); }
      }
      out.inputModeUsed = modeName;
    }

    try {
      await tryInput(preferred === 'auto' ? 'fill' : preferred);
    } catch (_) {
      await tryInput(fallback);
    }

    if (mode !== 'submit') {
      out.ok = true;
      out.nextSuggestedAction = mode === 'dry-run' ? 'Switch to confirm-first or submit after review' : 'Ready for final submit';
      return out;
    }

    const submitHit = await firstMatch(page, profile.submit_selectors || []);
    if (!submitHit) {
      out.nextSuggestedAction = 'Refine submit selectors';
      return out;
    }

    await submitHit.locator.click();
    out.submitted = true;
    await page.waitForTimeout(2500);

    const verify = await verifyOutcome(page, profile, comment);
    out.verified = verify.verified;
    out.riskNotes.push(...verify.notes);
    out.ok = out.submitted;
    out.nextSuggestedAction = out.verified ? 'Done' : 'Submission attempted but needs manual verification';
    return out;
  } finally {
    const logsDir = path.join(cwd, 'logs');
    fs.mkdirSync(logsDir, { recursive: true });
    fs.writeFileSync(path.join(logsDir, 'last-run.json'), JSON.stringify(out, null, 2));
    await browser.close();
  }
}
