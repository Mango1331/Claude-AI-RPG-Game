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
# technical aborts with a whole run directory and evaluable inputs on K12, each repeated as -T1 on K13: M3-M-32059 (40
# inputs; the player's call came back without a terminal response, remote completion unknown), M3-R-32061 (43 inputs; the
# runner sent during a takeover the page ran, HUD-11)
ABORTED_K12 = ('M3-M-32059', 'M3-R-32061')
# technical abort on K14 at turn 1, 0 inputs reached the product (the runner's look limit: the test player invented the
# controls 'base-class' and 'action-mode' at character creation); repeated as M4-G-31015-T1 on K15
ABORTED_K14 = ('M4-G-31015',)
# technical abort on K17 at turn 10 with evaluable inputs: the runner's 'open:combat-start' folded the open combat panel and
# the looks alternated until the look limit (runner defect HUD-12, be606453); repeated as M4-E-31025-T1 on K18
ABORTED_K17 = ('M4-E-31025',)
runs(('M1-',), 'kampagnen/phase1', skip=ABORTED)
runs(ABORTED + ABORTED_PARTIAL + ABORTED_K12 + ABORTED_K14 + ABORTED_K17, 'kampagnen/abgebrochen', exact=True)
runs(('M2-',), 'kampagnen/phase2')       # targeted natural checks of the last corrections on the final state (K17)
runs(('M3-',), 'kampagnen/phase3', skip=ABORTED_PARTIAL + ABORTED_K12)  # free long campaigns
runs(('M4-',), 'kampagnen/gegenproben', skip=ABORTED_K14 + ABORTED_K17)  # Phase-4 counter-probes on the final candidate
for fn in sorted(os.listdir(os.path.join(lab, 'logs'))):
    rid = re.sub(r'\.(log|exit)$', '', fn)
    if re.match(r'M[1-4]-', fn) and fn.endswith(('.log', '.exit')) and not os.path.isdir(os.path.join(lab, 'runs', rid)):
        assert rid in ABORTED, f'run log without run directory and not marked aborted: {fn}'
        put(os.path.join(lab, 'logs', fn), os.path.join(target, 'kampagnen/abgebrochen', rid, 'runner'))
tree(os.path.join(lab, 'runs-stub'), os.path.join(target, 'technische_vorlaeufe/stub'))
# faults/ holds the fault injection of the guard tests and the backups taken before every lab edit (*.before-HHMM.*)
for root, _, files in os.walk(os.path.join(lab, 'faults')):
    rel = os.path.relpath(root, os.path.join(lab, 'faults'))
    for fn in sorted(files):
        kind = 'werkzeuge/sicherungen' if '.before-' in fn else 'technische_vorlaeufe/fehlerinjektion'
        put(os.path.join(root, fn), os.path.join(target, kind, rel) if rel != '.' else os.path.join(target, kind))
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
# the manifest is written below and again by harness/manifest.py after the README is added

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
