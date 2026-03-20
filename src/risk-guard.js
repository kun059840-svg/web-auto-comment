export function checkRisk({ profile, mode }) {
  const notes = [];
  if (mode === 'submit' && profile.site === 'generic') {
    notes.push('generic profile in submit mode is risky');
    return { allowed: true, notes };
  }
  if (!['dry-run', 'confirm-first', 'submit'].includes(mode)) {
    notes.push('invalid mode');
    return { allowed: false, notes };
  }
  if (mode !== 'dry-run' && profile.requires_login) {
    notes.push('requires valid login state');
  }
  return { allowed: true, notes };
}
