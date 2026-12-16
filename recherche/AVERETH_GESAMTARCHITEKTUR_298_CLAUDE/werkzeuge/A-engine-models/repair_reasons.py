import json, glob, lzma, collections, re
files = sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261211-nutzertest/kampagnen/**/calls.json.xz', recursive=True))
files += sorted(glob.glob('/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261210-*/kampagnen/**/calls.json.xz', recursive=True))
reasons=collections.Counter(); n=0; ex=[]
for f in files:
    try: d=json.load(lzma.open(f))
    except Exception: continue
    for c in d:
        if c['role']=='plan' and c.get('repair'):
            n+=1
            lu=c.get('last_user') or ''
            # classify
            t=lu
            k=('ran_out' if 'ran out of room' in t else
               'price_words' if re.search(r'price words|max_gold|agreed_gold|min_gold|names money|named price', t) else
               'move_ineffective' if re.search(r'moves him relative to nobody|Recheck the player.s stated destination|ineffective', t) else
               'quote' if re.search(r'quote', t) else
               'target/id' if re.search(r'target must|not an id|unknown id|is not in the CATALOG|not a CATALOG', t) else
               'schema' if re.search(r'must be|required|is not one of|JSON', t) else 'other')
            reasons[k]+=1
            if len(ex)<25: ex.append((k, t[:300].replace('\n',' | ')))
print('plan repairs',n); print(reasons.most_common())
for e in ex: print(e)
