#!/usr/bin/env python3
import json
import sys
from pathlib import Path

report = {
    'submitted': False,
    'verified': False,
    'notes': []
}

if len(sys.argv) > 1:
    report['submitted'] = sys.argv[1].lower() == 'true'
if len(sys.argv) > 2:
    report['verified'] = sys.argv[2].lower() == 'true'
if len(sys.argv) > 3:
    report['notes'].append(sys.argv[3])

print(json.dumps(report, ensure_ascii=False, indent=2))
