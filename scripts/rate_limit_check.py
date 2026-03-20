#!/usr/bin/env python3
import json
import sys
from pathlib import Path
from datetime import datetime, timedelta

base = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
minutes = int(sys.argv[2]) if len(sys.argv) > 2 else 5
log_file = base / 'logs' / 'comment-attempts.jsonl'

if not log_file.exists():
    print('OK:no_log')
    sys.exit(0)

cutoff = datetime.now() - timedelta(minutes=minutes)
recent = 0
for line in log_file.read_text(encoding='utf-8').splitlines():
    if not line.strip():
        continue
    try:
        row = json.loads(line)
        ts = datetime.fromisoformat(row['timestamp'])
        if ts >= cutoff:
            recent += 1
    except Exception:
        pass

if recent > 0:
    print(f'BLOCK:recent_attempts={recent}')
    sys.exit(1)
print('OK:clear')
