"""Joins the ranked runs into one corpus (full records) and one slim file with exactly the requested fields.
Usage: python3 -I combine_selected.py   (after build_corpus.py)"""
import collections, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
SELECTED = ['U25-284', 'U24-283', 'U23-283', 'NAT282-B-mage', 'NAT282-C-rogue', 'OPT-K1-seed287-explorativ',
            'NAT282-A-warrior', 'OPT-K1-seed288-explorativ', 'ABC2-A2-seed286', 'ABC-B-284-seed286']
SUPPLEMENT_NO_WI = ['U22-277', 'U20-270', 'U21-276']  # natural play, keys verified, but no lorebook was linked (actualWI null)

stats = []
with open(os.path.join(OUT, 'corpus_selected.jsonl'), 'w', encoding='utf-8') as full, \
        open(os.path.join(OUT, 'corpus_selected_slim.jsonl'), 'w', encoding='utf-8') as slim:
    for rank, rid in enumerate(SELECTED + SUPPLEMENT_NO_WI, 1):
        c = collections.Counter()
        wi_sets = set()
        wi_chars = []
        for line in open(os.path.join(OUT, rid + '.jsonl'), encoding='utf-8'):
            g = json.loads(line)
            g['rank'] = rank
            g['tier'] = 'selected' if rid in SELECTED else 'supplement-no-actualWI'
            full.write(json.dumps(g, ensure_ascii=False) + '\n')
            slim.write(json.dumps({'run': g['run'], 'turn': g['turn'], 'msgIndex': g['msgIndex'], 'swipe': g['swipe'],
                                   'messages': [{'name': m['name'], 'is_user': m['is_user'], 'mes': m['mes']} for m in g['messages'] or []],
                                   'bridgeKeys': g['bridgeKeys'], 'sceneClass': g['sceneClass'], 'actualWI': g['actualWI']}, ensure_ascii=False) + '\n')
            c['gens'] += 1
            c['class:' + str(g['sceneClass'])] += 1
            f = g.get('sceneFlags') or {}
            for k in ('travel', 'combat', 'guild', 'board', 'speechHeuristic', 'realmChange'):
                if f.get(k):
                    c['flag:' + k] += 1
            if f.get('dungeon'):
                c['flag:dungeon'] += 1
            if f.get('town'):
                c['flag:inTown'] += 1
            if g['actualWI'] is not None:
                c['actualWI'] += 1
                wi_sets.add(tuple(g['actualWIEntries']))
                wi_chars.append(len(g['actualWI']))
        stats.append({'rank': rank, 'run': rid, **dict(c), 'distinctWIEntrySets': len(wi_sets),
                      'avgWIChars': round(sum(wi_chars) / len(wi_chars)) if wi_chars else None})
json.dump(stats, open(os.path.join(OUT, 'corpus_selected_stats.json'), 'w'), indent=1)
for s in stats:
    print(json.dumps(s))
