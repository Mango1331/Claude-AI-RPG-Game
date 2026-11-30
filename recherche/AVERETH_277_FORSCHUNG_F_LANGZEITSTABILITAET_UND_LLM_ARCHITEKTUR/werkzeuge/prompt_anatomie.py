#!/usr/bin/env python3
"""Forschung F: anatomy of the physical prompts of one natural run (output of st_log_parse.py).
Per role: size, tokens (provider usage), chars/token, longest common prefix over all calls of the role
(= upper bound of what a prefix cache could reuse), static vs. dynamic lines, catalog sections of the
dynamic part, duplicates inside one request and across roles of the same turn.
usage: python3 -I prompt_anatomie.py <calls.json> [--json out.json]
"""
import sys, json, re, statistics as st, collections

def role_of(c):
    r = c['role']
    if r != 'other': return r
    sysm = (c['req'].get('messages') or [{}])[0].get('content') or ''
    if sysm.startswith('You are the command interpreter'): return 'planner'
    if 'official contracts on an Adventurers' in sysm[:200]: return 'board'
    if sysm.startswith('Decide for the named NPC alone'): return 'party_decision'
    return 'other'

def serial(c):
    return ''.join('\x00%s\x00%s' % (m.get('role'), m.get('content') or '') for m in c['req'].get('messages') or [])

def lcp(strs):
    if not strs: return 0
    a, b = min(strs), max(strs)
    n = 0
    for x, y in zip(a, b):
        if x != y: break
        n += 1
    return n

HDR = re.compile(r"^([A-Z][A-Z0-9 &/'’()\-]{2,40}?)(:| —| \(|$)")

def sections(text):
    """split a dynamic text into header sections: header -> chars"""
    out = collections.OrderedDict(); cur = '(start)'
    for ln in text.split('\n'):
        m = HDR.match(ln.strip())
        if m and len(ln.strip()) > 2:
            cur = m.group(1).strip()
        out[cur] = out.get(cur, 0) + len(ln) + 1
    return out

def main(path, out=None):
    calls = [c for c in json.load(open(path, encoding='utf-8')) if '_parse_error' not in c['req']]
    by = collections.defaultdict(list)
    for i, c in enumerate(calls):
        c['i'] = i; c['R'] = role_of(c); by[c['R']].append(c)
    rep = {}
    for R, cs in by.items():
        ser = [serial(c) for c in cs]
        chars = [len(s) for s in ser]
        toks = [c['resp']['usage']['prompt_tokens'] for c in cs if c.get('resp') and isinstance(c['resp'].get('usage'), dict) and c['resp']['usage'].get('prompt_tokens')]
        outt = [c['resp']['usage']['completion_tokens'] for c in cs if c.get('resp') and isinstance(c['resp'].get('usage'), dict) and c['resp']['usage'].get('completion_tokens') is not None]
        cached = [c['resp']['usage'].get('cached_tokens') or (c['resp']['usage'].get('prompt_tokens_details') or {}).get('cached_tokens') or 0 for c in cs if c.get('resp') and isinstance(c['resp'].get('usage'), dict)]
        ratio = (sum(toks) / sum(len(serial(c)) for c in cs if c.get('resp') and isinstance(c['resp'].get('usage'), dict) and c['resp']['usage'].get('prompt_tokens'))) if toks else None
        L = lcp(ser) if len(ser) > 1 else len(ser[0])
        # line classification
        lines_per = [set(l for l in s.split('\n') if l.strip()) for s in ser]
        cnt = collections.Counter(l for ls in lines_per for l in ls)
        thr = max(1, int(round(0.95 * len(cs))))
        static_lines = {l for l, n in cnt.items() if n >= thr}
        stat_chars = [sum(len(l) + 1 for l in s.split('\n') if l in static_lines) for s in ser]
        # sections of each message (by message index & role)
        msg_sizes = collections.defaultdict(list)
        for c in cs:
            for k, m in enumerate(c['req'].get('messages') or []):
                msg_sizes['%02d:%s' % (k, m.get('role'))].append(len(m.get('content') or ''))
        # dynamic sections: only user/last-system messages
        secs = collections.defaultdict(list)
        for c in cs:
            msgs = c['req'].get('messages') or []
            dyn = [m for m in msgs if m.get('role') == 'user'] if R in ('planner', 'extractor') else [msgs[-2]] if len(msgs) > 2 else []
            for m in dyn:
                for k, v in sections(m.get('content') or '').items():
                    secs[k].append(v)
        # duplicates within a request (lines >= 40 chars occurring twice)
        dup = []
        for s in ser:
            cc = collections.Counter(l.strip() for l in s.split('\n') if len(l.strip()) >= 40)
            dup.append(sum(len(l) * (n - 1) for l, n in cc.items() if n > 1))
        rep[R] = {
            'calls': len(cs), 'responses_with_usage': len(toks),
            'prompt_chars': {'mean': round(st.mean(chars)), 'min': min(chars), 'max': max(chars)},
            'prompt_tokens': {'mean': round(st.mean(toks)) if toks else None, 'min': min(toks) if toks else None, 'max': max(toks) if toks else None, 'sum': sum(toks)},
            'completion_tokens': {'mean': round(st.mean(outt)) if outt else None, 'sum': sum(outt)},
            'cached_tokens_sum': sum(cached),
            'chars_per_token': round(1 / ratio, 3) if ratio else None,
            'common_prefix_chars': L, 'common_prefix_share_of_mean': round(L / st.mean(chars), 3),
            'static_line_chars_mean': round(st.mean(stat_chars)), 'static_line_share': round(st.mean(stat_chars) / st.mean(chars), 3),
            'message_sizes_mean': {k: round(st.mean(v)) for k, v in sorted(msg_sizes.items())},
            'dynamic_sections_mean_chars': {k: round(st.mean(v)) for k, v in sorted(secs.items(), key=lambda kv: -st.mean(kv[1]))[:25]},
            'within_request_duplicate_chars_mean': round(st.mean(dup)),
        }
    # cross-role duplication per turn: pair each extractor with the preceding planner and narrator
    cross = collections.Counter(); pairs = collections.Counter()
    last = {}
    for c in calls:
        R = c['R']
        lines = set(l.strip() for l in serial(c).split('\n') if len(l.strip()) >= 40)
        if R == 'extractor':
            for other in ('planner', 'narrator'):
                if other in last:
                    shared = lines & last[other]
                    cross['extractor∩' + other] += sum(len(l) for l in shared); pairs['extractor∩' + other] += 1
        if R in ('planner', 'narrator', 'extractor'): last[R] = lines
    rep['_cross_role_shared_line_chars_mean'] = {k: round(v / pairs[k]) for k, v in cross.items()}
    s = json.dumps(rep, ensure_ascii=False, indent=1)
    if out: open(out, 'w', encoding='utf-8').write(s)
    print(s)

if __name__ == '__main__':
    a = sys.argv[1:]
    out = a[a.index('--json') + 1] if '--json' in a else None
    main(a[0], out)
