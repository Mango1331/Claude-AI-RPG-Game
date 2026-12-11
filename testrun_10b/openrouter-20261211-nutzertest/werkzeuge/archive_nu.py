#!/usr/bin/env python3
"""Archive of the user-oriented natural test (Nutzertest 11.12.2026, N1/N2/N3… runs): lossless originals as xz, SHA-256
manifest. Derived from archive_mech.py of the mechanics natural test (same format, same credential check).

Usage: python3 -I harness/archive_nu.py <lab> <target> [<profile-lab>]
Never writes into runs/; copies only. Text files are compressed with xz (-6), PNG and Markdown stay as they are.
Refuses to archive a file that looks like it holds a credential value (sk-or-… or a Bearer token) or an e-mail address.
A run still in progress (no logs/<id>.exit) and its request bodies are skipped: an interim archive holds finished runs only.
"""
import hashlib, lzma, os, re, shutil, sys

lab, target = map(os.path.abspath, sys.argv[1:3])
profile_lab = os.path.abspath(sys.argv[3]) if len(sys.argv) > 3 else None
SECRET = re.compile(rb'sk-or-v1-[0-9a-f]{16,}|Bearer\s+sk-[A-Za-z0-9_-]{16,}|[A-Za-z0-9._%+-]+@gmail\.com')
PLAIN = ('.md', '.png', '.jpg', '.sha256')
finished = lambda rid: os.path.exists(os.path.join(lab, 'logs', rid + '.exit'))


def check(src, data):
    if SECRET.search(data):
        raise SystemExit(f'refused: credential-like value or e-mail address in {src}')


def put(src, dst_dir, name=None):
    name = name or os.path.basename(src)
    os.makedirs(dst_dir, exist_ok=True)
    with open(src, 'rb') as f:
        data = f.read()
    check(src, data)
    if name.endswith(PLAIN):
        out = os.path.join(dst_dir, name)
        with open(out, 'wb') as f:
            f.write(data)
    else:
        out = os.path.join(dst_dir, name + '.xz')
        with open(out, 'wb') as f:
            f.write(lzma.compress(data, preset=6))
    return out


def tree(src, dst, skip=lambda rel, fn: False):
    for root, _, files in os.walk(src):
        rel = os.path.relpath(root, src)
        for fn in sorted(files):
            if skip(rel, fn):
                continue
            put(os.path.join(root, fn), os.path.join(dst, rel) if rel != '.' else dst)


def runs(select, dst, skip=()):
    for rid in sorted(os.listdir(os.path.join(lab, 'runs'))):
        if not select(rid) or rid in skip:
            continue
        if not finished(rid):
            print(f'skipped, still running (no exit file): {rid}')
            continue
        tree(os.path.join(lab, 'runs', rid), os.path.join(target, dst, rid))
        for ext in ('.log', '.exit'):
            p = os.path.join(lab, 'logs', rid + ext)
            if os.path.exists(p):
                put(p, os.path.join(target, dst, rid, 'runner'))


# technical aborts (eval/HALT_REVIEW.md, logs): each with its reason; the repeats carry -T1/-T2
ABORTED = {
    'N1-TECH-41009': 'runner refused the arguments before any turn (open run needs at least 14 turns); no product call',
    'N1-G-41001': 'share 0.03 equalled the turn reserve: the guard refused the first player call (402); 0 turns; repeat -T1',
    'N1-G-41004': 'guard halt 1 (00:53 UTC): planner call answered HTTP 200 with only keep-alive whitespace; planner_failed '
                  'after 12 inputs (evaluated, eval/N1-G-41004.eval.json); repeat -T1',
    'N1-GX-41001': 'guard halt 1: 402 at turn 3 (comparison player); repeat -T1/-T2',
    'N1-TX-41004': 'guard halt 1: 402 before turn 1 (comparison player); repeat -T1',
    'N1-GX-41001-T1': 'SillyTavern did not start (exit 1) for this instance; 0 turns; repeat -T2',
    'N2-W-42001': 'runner (HUD-14, class 6, test tool only): at turn 39 the profile player chose the minor value "closer" '
                  'that the control does not list; the runner ended the run ("the control \"minor\" could not ..."). '
                  '38 inputs, evaluated (eval/N2-W-42001.eval.json); runner fixed in c8b496b4, repeat -T1 on N2H',
    'N3-R-42005': 'runner (HUD-17, class 6, test tool only): at turn 30 the player sent words with "rest-start" (closed while the '
                  'input holds text); his next looks had no words but the runner left the old words in the input; after 4 looks '
                  'the runner ended the run. 29 inputs, evaluated (eval/N3-R-42005.eval.json); runner fixed in a96fc6b6, '
                  'repeat -T1 on N3R',
    'N5-R-42008': 'OpenRouter account out of credit (402 in_flight_budget_exhausted; total_credits 20, total_usage 20.158) at '
                  'turn 13 (HUD turn-in, no narrator reply); class 6, no product finding; guard halted (meter/halt.json)',
    'N5-R-42010': 'OpenRouter account out of credit (402) at turn 11 (extractor failed, safe continuation, then engine_blocked); '
                  'class 6, no product finding',
    'N6-R-42010': 'provider output degeneration (class 6): from turn 18 every planner answer was word salad (six in a row, some '
                  'cut at the length limit), beginning with a longer cached prompt prefix at the provider; three safe continuations, '
                  'no misbooking; the runner ended at turn 20 (repeated_model_failure); repeat -T1 on N6',
    'P3-W-43001': 'phase 3 on N7 d676a605: death at turn 25 after three refused surrenders with gold (product finding SURR-01, '
                  'class 1); 23 inputs, evaluated; phase 3 restarted on the corrected candidate N8 (P3-W-43001-N8)',
    'P3-R-43002': 'phase 3 on N7: lab stop (class 6) after P3-W-43001 showed SURR-01: the guard share was lowered to the spend, '
                  'the next call was refused at turn 34 ("no reply after the message"); 32 inputs, evaluated; restarted on N8',
    'P3-M-43003': 'phase 3 on N7: lab stop (class 6) as P3-R-43002, at turn 32; 30 inputs, evaluated; restarted on N8',
    'P3-R-43002-N8': 'phase 3 on N8: the provider answered the narrator call of turn 32 with HTTP 429 (class 6, the only 429 of '
                     'the round); no reply in the chat, the runner ended the run; 30 inputs; repeat -T1 on N8',
    'P3-M-43003-N8': 'phase 3 on N8: death at turn 34 in level 1 of the Mossback Warrens against two goblin spearmen at 16 HP, '
                     'no refusal before it (game outcome; combat weight for a solo level-3 character is an open balance question '
                     'for the user); 32 inputs, evaluated; repeat -T1 on N8',
    'P3-R-43002-N8-T2': 'phase 3 on N8: runner look limit at turn 9 (class 4/6): the test player selected the travel target '
                        '"travel:go:loc.glassmere.verge:" four times without sending; 6 inputs; repeat -T3 on N8',
    'P3-M-43003-N8-T2': 'phase 3 on N8: runner look limit at turn 11 (class 4/6): the test player kept an attack selection on a '
                        'target behind full cover that the HUD named unsendable (with the way out "Entfernen"); 8 inputs; '
                        'repeat -T3 on N8',
    'P3-M-43003-N8-T3': 'phase 3 on N8: death at turn 38 (level 2, 95 HP) after he chose to fight four wolves of a pack on open '
                        'grass alone (game outcome; combat weight is an open balance question for the user); 36 inputs; no '
                        'budget left for a further Mage repeat (the long Mage campaign on N8 is P3-M-43003-N8-T1, 64 inputs)',
}
# Phase 3 repeats ended by the provider after many inputs (class 6) stay in kampagnen/phase3 as long campaigns with a note:
# P3-R-43002-N8-T1 (#68) and P3-M-43003-N8-T1 (#66): HTTP 429 concurrency_limit_exceeded before generation, then -T2
COMPARISON = lambda rid: re.match(r'N1-[A-Z]X-', rid) is not None  # the old stress/comparison player
runs(lambda rid: rid.startswith('N1-') and not COMPARISON(rid), 'kampagnen/phase1_nutzerprofil', skip=tuple(ABORTED))
runs(lambda rid: rid.startswith('N1-') and COMPARISON(rid), 'kampagnen/phase1_vergleichsspieler', skip=tuple(ABORTED))
runs(lambda rid: rid in ABORTED, 'kampagnen/abgebrochen')
# phase 2: wave A on N2/N2H (N2-…), wave B on N3 (N3-…; the prefix names the candidate); phase 3 on the frozen candidate (P3-…)
runs(lambda rid: rid.startswith(('N2-', 'N3-', 'N4-', 'N5-', 'N6-')), 'kampagnen/phase2', skip=tuple(ABORTED))
runs(lambda rid: rid.startswith('P3-'), 'kampagnen/phase3', skip=tuple(ABORTED))
for rid, why in ABORTED.items():
    d = os.path.join(target, 'kampagnen/abgebrochen', rid)
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, 'ABBRUCH.md'), 'w') as f:
        f.write(f'# {rid}\n\n{why}\n')
    if not os.path.isdir(os.path.join(lab, 'runs', rid)):
        for ext in ('.log', '.exit'):
            p = os.path.join(lab, 'logs', rid + ext)
            if os.path.exists(p):
                put(p, os.path.join(d, 'runner'))
# the guard's meter: ledger, budget, halts, transport; request bodies only of finished runs and probes
tree(os.path.join(lab, 'meter'), os.path.join(target, 'messung/meter'),
     skip=lambda rel, fn: fn == 'inflight.json' or (fn.startswith('bodies-') and not fn.startswith('bodies-X-')
                                                    and not finished(fn[len('bodies-'):-len('.jsonl')])))
for fn in sorted(os.listdir(os.path.join(lab, 'logs'))):
    if not re.match(r'(N\d|P3)-', fn) and not fn.endswith('.pid'):  # run logs go to runner/ of each run
        put(os.path.join(lab, 'logs', fn), os.path.join(target, 'messung/protokolle'))
ev = os.path.join(lab, 'eval')
for root, _, files in os.walk(ev):
    for fn in sorted(files):
        src = os.path.join(root, fn)
        dst = os.path.join(target, 'auswertung', os.path.relpath(root, ev))
        os.makedirs(dst, exist_ok=True)
        if fn.endswith(('.json', '.md', '.diff', '.txt')) and os.path.getsize(src) < 2_000_000:
            with open(src, 'rb') as f:
                check(src, f.read())
            shutil.copyfile(src, os.path.join(dst, fn))
        else:
            put(src, dst)
tree(os.path.join(lab, 'probes'), os.path.join(target, 'experimente/probes'))
for sub in ('harness', 'guides', 'plans'):
    for fn in sorted(os.listdir(os.path.join(lab, sub))):
        p = os.path.join(lab, sub, fn)
        if os.path.isfile(p):
            dst = os.path.join(target, 'werkzeuge', '' if sub == 'harness' else sub)
            os.makedirs(dst, exist_ok=True)
            with open(p, 'rb') as f:
                check(p, f.read())
            shutil.copyfile(p, os.path.join(dst, fn))
# the profile analysis of the personal user tests (testrun_10b/user-*): report, figures, scripts, annotations
if profile_lab:
    for root, dirs, files in os.walk(profile_lab):
        dirs[:] = [d for d in dirs if d != '__pycache__']
        rel = os.path.relpath(root, profile_lab)
        for fn in sorted(files):
            src = os.path.join(root, fn)
            dst = os.path.join(target, 'profil', rel) if rel != '.' else os.path.join(target, 'profil')
            os.makedirs(dst, exist_ok=True)
            with open(src, 'rb') as f:
                data = f.read()
            check(src, data)
            if fn.endswith(('.md', '.json', '.py')) and len(data) < 2_000_000:
                shutil.copyfile(src, os.path.join(dst, fn))
            else:
                put(src, dst)

# manifest over everything but itself (harness/manifest.py writes it again after the README is added)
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
