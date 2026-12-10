#!/usr/bin/env python3
"""SHA-256 manifest of an archive folder over every file but itself (same format as archive_mech.py).

Usage: python3 -I harness/manifest.py <archive folder>   (run again after the README is written)"""
import hashlib, os, sys

target = os.path.abspath(sys.argv[1])
lines = []
for root, _, files in os.walk(target):
    for fn in sorted(files):
        p = os.path.join(root, fn)
        rel = os.path.relpath(p, target)
        if rel == 'MANIFEST.sha256':
            continue
        lines.append(f'{hashlib.sha256(open(p, "rb").read()).hexdigest()}  {rel}')
with open(os.path.join(target, 'MANIFEST.sha256'), 'w') as f:
    f.write('\n'.join(sorted(lines, key=lambda l: l[66:])) + '\n')
print(f'{len(lines)} files')
