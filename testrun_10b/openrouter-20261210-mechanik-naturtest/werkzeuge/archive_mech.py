#!/usr/bin/env python3
"""Archive of the mechanics natural test (10.12.2026, M1/M3/M4 runs): lossless originals as xz, SHA-256 manifest.

Derived from archive.py of the architecture natural test (same format, same credential check).

Usage: python3 -I harness/archive_mech.py <lab> <target>
Never writes into runs/; copies only. Text files are compressed with xz (-6), PNG and Markdown stay as they are.
Refuses to archive a file that looks like it holds a credential value (sk-or-… or a Bearer token).
"""
import hashlib, lzma, os, re, shutil, sys

lab, target = map(os.path.abspath, sys.argv[1:3])
SECRET = re.compile(rb'sk-or-v1-[0-9a-f]{16,}|Bearer\s+sk-[A-Za-z0-9_-]{16,}')
PLAIN = ('.md', '.png', '.jpg', '.sha256')


def put(src, dst_dir, name=None):
    name = name or os.path.basename(src)
    os.makedirs(dst_dir, exist_ok=True)
    with open(src, 'rb') as f:
        data = f.read()
    if SECRET.search(data):
        raise SystemExit(f'refused: credential-like value in {src}')
    if name.endswith(PLAIN):
        out = os.path.join(dst_dir, name)
        with open(out, 'wb') as f:
            f.write(data)
    else:
        out = os.path.join(dst_dir, name + '.xz')
        with open(out, 'wb') as f:
            f.write(lzma.compress(data, preset=6))
    return out


def tree(src, dst):
    for root, _, files in os.walk(src):
        rel = os.path.relpath(root, src)
        for fn in sorted(files):
            put(os.path.join(root, fn), os.path.join(dst, rel) if rel != '.' else dst)


def runs(prefixes, dst, skip=(), exact=False):
    for rid in sorted(os.listdir(os.path.join(lab, 'runs'))):
        if not (rid in prefixes if exact else rid.startswith(prefixes)) or rid in skip:
            continue
        if not os.path.exists(os.path.join(lab, 'logs', rid + '.exit')):
            print(f'skipped, still running (no exit file): {rid}')
            continue
        tree(os.path.join(lab, 'runs', rid), os.path.join(target, dst, rid))
        for ext in ('.log', '.exit'):
            p = os.path.join(lab, 'logs', rid + ext)
            if os.path.exists(p):
                put(p, os.path.join(target, dst, rid, 'runner'))


# technical aborts without an evaluable input: each has a technical repeat with its own id (-T1/-T2), see logs/runs.txt
ABORTED = ('M1-C-31005',  # 0 turns: 10 Wafer pre-generation 429 on the player request
           'M1-D-31009', 'M1-H-31014', 'M1-H-31017',  # preflight 60 s timeout during the Wafer overload, no run directory
           'M1-F-31010', 'M1-F-31013')  # turn 1: the LLM player sent an invalid HUD reference, no product call (HUD-02)
# technical aborts WITH evaluable inputs: a container restart (17:25:54 UTC) ended both K3 long runs; no run.json, the
# last chat SillyTavern saved and the runner log are under runs/<id>/<stamp>/partial; repeats -T1 on K4
ABORTED_PARTIAL = ('M3-W-32047', 'M3-R-32049')
runs(('M1-',), 'kampagnen/phase1', skip=ABORTED)
runs(ABORTED + ABORTED_PARTIAL, 'kampagnen/abgebrochen', exact=True)
runs(('M2-',), 'kampagnen/phase2')       # targeted natural checks of Phase-2 corrections, if any
runs(('M3-',), 'kampagnen/phase3', skip=ABORTED_PARTIAL)  # free long campaigns
runs(('M4-',), 'kampagnen/gegenproben')  # Phase-4 counter-probes on the final candidate
for fn in sorted(os.listdir(os.path.join(lab, 'logs'))):
    rid = re.sub(r'\.(log|exit)$', '', fn)
    if re.match(r'M[1-4]-', fn) and fn.endswith(('.log', '.exit')) and not os.path.isdir(os.path.join(lab, 'runs', rid)):
        assert rid in ABORTED, f'run log without run directory and not marked aborted: {fn}'
        put(os.path.join(lab, 'logs', fn), os.path.join(target, 'kampagnen/abgebrochen', rid, 'runner'))
tree(os.path.join(lab, 'runs-stub'), os.path.join(target, 'technische_vorlaeufe/stub'))
tree(os.path.join(lab, 'faults'), os.path.join(target, 'technische_vorlaeufe/fehlerinjektion'))
tree(os.path.join(lab, 'meter'), os.path.join(target, 'messung/meter'))
for fn in sorted(os.listdir(os.path.join(lab, 'logs'))):
    if not re.match(r'M[1-4]-', fn) and not fn.endswith('.pid'):
        put(os.path.join(lab, 'logs', fn), os.path.join(target, 'messung/protokolle'))
ev = os.path.join(lab, 'eval')
# technical pre-runs of Phase-2 candidates (paid, small, own run ids TV-*): with the technical pre-runs, not the evaluation
if os.path.isdir(os.path.join(ev, 'tv')):
    tree(os.path.join(ev, 'tv'), os.path.join(target, 'technische_vorlaeufe/tv'))
for root, _, files in os.walk(ev):
    if os.path.relpath(root, ev).split(os.sep)[0] == 'tv':
        continue
    for fn in sorted(files):
        src = os.path.join(root, fn)
        dst = os.path.join(target, 'auswertung', os.path.relpath(root, ev))
        os.makedirs(dst, exist_ok=True)
        if fn.endswith(('.json', '.md', '.diff', '.txt')) and os.path.getsize(src) < 2_000_000:
            with open(src, 'rb') as f:
                if SECRET.search(f.read()):
                    raise SystemExit(f'refused: credential-like value in {src}')
            shutil.copyfile(src, os.path.join(dst, fn))
        else:
            put(src, dst)
for fn in sorted(os.listdir(os.path.join(lab, 'harness'))):
    p = os.path.join(lab, 'harness', fn)
    if os.path.isfile(p):
        dst = os.path.join(target, 'werkzeuge')
        os.makedirs(dst, exist_ok=True)
        shutil.copyfile(p, os.path.join(dst, fn))

# manifest over everything but itself
lines = []
for root, _, files in os.walk(target):
    for fn in sorted(files):
        p = os.path.join(root, fn)
        rel = os.path.relpath(p, target)
        if rel == 'MANIFEST.sha256':
            continue
        h = hashlib.sha256(open(p, 'rb').read()).hexdigest()
        lines.append(f'{h}  {rel}')
with open(os.path.join(target, 'MANIFEST.sha256'), 'w') as f:
    f.write('\n'.join(sorted(lines, key=lambda l: l[66:])) + '\n')
print(f'{len(lines)} files')
