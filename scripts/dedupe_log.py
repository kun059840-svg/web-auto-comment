#!/usr/bin/env python3
import hashlib
import json
import sys
from pathlib import Path
from datetime import datetime

base = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
log_dir = base / 'logs'
log_dir.mkdir(parents=True, exist_ok=True)
log_file = log_dir / 'comment-attempts.jsonl'

payload = {
    'timestamp': datetime.now().isoformat(),
    'site': sys.argv[2] if len(sys.argv) > 2 else 'unknown',
    'url': sys.argv[3] if len(sys.argv) > 3 else '',
    'comment': sys.argv[4] if len(sys.argv) > 4 else ''
}
payload['dedupe_key'] = hashlib.sha256(
    f"{payload['site']}|{payload['url']}|{payload['comment']}".encode('utf-8')
).hexdigest()

with log_file.open('a', encoding='utf-8') as f:
    f.write(json.dumps(payload, ensure_ascii=False) + '\n')

print(payload['dedupe_key'])
