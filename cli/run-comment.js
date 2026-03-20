#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { runCommentFlow } from '../src/runner.js';

function arg(name, fallback = '') {
  const idx = process.argv.indexOf(`--${name}`);
  return idx >= 0 ? process.argv[idx + 1] : fallback;
}

if (process.argv.includes('--help') || process.argv.length <= 2) {
  console.log(`Usage:\n  node cli/run-comment.js --profile profiles/generic.json --url <url> --comment <text> --mode dry-run|confirm-first|submit [--headless true|false]\n`);
  process.exit(0);
}

const profilePath = arg('profile');
const url = arg('url');
const comment = arg('comment');
const mode = arg('mode', 'dry-run');
const headless = arg('headless', 'false') === 'true';

if (!profilePath || !url || !comment) {
  console.error('Missing required args: --profile --url --comment');
  process.exit(2);
}

const fullProfilePath = path.resolve(process.cwd(), profilePath);
if (!fs.existsSync(fullProfilePath)) {
  console.error(`Profile not found: ${fullProfilePath}`);
  process.exit(2);
}

const profile = JSON.parse(fs.readFileSync(fullProfilePath, 'utf8'));
const result = await runCommentFlow({ profile, url, comment, mode, headless, cwd: process.cwd() });
console.log(JSON.stringify(result, null, 2));
process.exit(result.ok ? 0 : 1);
