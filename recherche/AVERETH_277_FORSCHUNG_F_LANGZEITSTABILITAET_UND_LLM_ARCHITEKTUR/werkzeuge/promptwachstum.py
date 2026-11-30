#!/usr/bin/env python3
"""Forschung F: median size of the dynamic (user) part of the planner and extractor requests around each snapshot
length, from the calls.jsonl that kampagnen_regie.mjs writes for every lane (one line per model call: turn, msgs,
purpose, chars, sys, user).
usage: python3 -I promptwachstum.py <runs-dir> <out.json>
Window per snapshot (messages): 60-140 -> 100, 260-340 -> 300, 460-540 -> 500, 940-1060 -> 1000, 2400-2600 -> 2500,
4800-5100 -> 5000. A lane that stops at a snapshot contributes only the calls before it.
"""
import glob, json, os, statistics as st, sys

WINDOWS = [(60, 140, 100), (260, 340, 300), (460, 540, 500), (940, 1060, 1000), (2400, 2600, 2500), (4800, 5100, 5000)]


def lane(path):
    rows = []
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if not line:
            continue
        try:
            rows.append(json.loads(line))
        except ValueError:
            pass  # an unfinished last line of a running lane
    out = {}
    for lo, hi, label in WINDOWS:
        p = [x['user'] for x in rows if x['purpose'] == 'plan' and lo <= x['msgs'] <= hi]
        xx = [x['user'] for x in rows if x['purpose'] == 'extract' and lo <= x['msgs'] <= hi]
        if p or xx:
            out[label] = {'planner_user_median': int(st.median(p)) if p else None,
                          'extractor_user_median': int(st.median(xx)) if xx else None,
                          'n_plan': len(p), 'n_extract': len(xx)}
    return out


def main(runs, dst):
    out = {os.path.basename(os.path.dirname(f)): lane(f) for f in sorted(glob.glob(os.path.join(runs, '*', 'calls.jsonl')))}
    with open(dst, 'w', encoding='utf-8') as fh:
        json.dump(out, fh, indent=1)
    for name, r in out.items():
        print(name, ' '.join(f"{k}:P{v['planner_user_median']}/X{v['extractor_user_median']}" for k, v in r.items()))


if __name__ == '__main__':
    main(*sys.argv[1:3])
