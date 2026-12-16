import json, lzma, sys, collections, re
cnt=collections.Counter(); total=0
def cat(s):
    s=s.lower()
    if re.search(r'missing required|matches none of anyof|not valid json|no json|unexpected token|must be (an? )?(string|integer|object|array)|is not one of|additional propert|bare array', s): return 'schema/syntax'
    if re.search(r'price|gold|coin|money|offer|sell|buy|pay|goods|trade|counterparty|party_words', s): return 'trade/price semantics'
    if re.search(r'\bgo\b|move|band|travel|journey|manner|target', s): return 'movement/target semantics'
    return 'other semantics'
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if not o.get('repair') or o.get('role')!='plan': continue
            total+=1
            last=o['request']['messages'][-1]['content']
            last=last.split('Answer again')[0]
            cnt[cat(last)]+=1
print('plan repairs',total); [print(v,k) for k,v in cnt.most_common()]
