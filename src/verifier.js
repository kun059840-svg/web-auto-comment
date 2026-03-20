async function textVisible(page, text) {
  try {
    return await page.getByText(text, { exact: false }).first().isVisible({ timeout: 1000 });
  } catch {
    return false;
  }
}

export async function verifyOutcome(page, profile, comment) {
  const notes = [];
  for (const s of profile.success_signals || []) {
    if (s.startsWith('text=')) {
      const t = s.slice(5);
      if (await textVisible(page, t)) {
        notes.push(`success text visible: ${t}`);
        return { verified: true, notes };
      }
    } else {
      try {
        const count = await page.locator(s).count();
        if (count > 0) {
          notes.push(`success selector visible: ${s}`);
          return { verified: true, notes };
        }
      } catch {}
    }
  }
  if (await textVisible(page, comment.slice(0, 30))) {
    notes.push('comment text appears visible on page');
    return { verified: true, notes };
  }
  notes.push('no strong success signal found');
  return { verified: false, notes };
}
