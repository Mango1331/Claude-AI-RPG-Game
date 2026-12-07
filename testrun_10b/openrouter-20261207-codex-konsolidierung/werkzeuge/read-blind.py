from pathlib import Path
import json,re,sys
# A compact reading view. Pass 'full' on any entry to read all of it. Projections retain the complete original.
b,stage,alias,lo,hi=sys.argv[1:6]
full='full' in sys.argv[6:]
brief='brief' in sys.argv[6:]
rows=[json.loads(s) for s in (Path(b)/stage/(alias+'.jsonl')).read_text().splitlines()]
def compact(s,limit):
 s=' '.join(s.split())
 if full or len(s)<=limit:return s
 return s[:max(50,limit//3)].rstrip()+' … '+s[-(limit-max(50,limit//3)):].lstrip()
def mask(s):
 return re.sub(r'\b(?:warrior|rogue|mage)\b','[Klasse]',s,flags=re.I)
for a in rows[int(lo)-1:int(hi)]:
 if stage=='story':
  print(f"{a['turn']:2} {mask(compact(a['player'],155 if brief else 210))} | {a['reply'][0]} {mask(compact(a['prose'],125 if a['reply']=='system' else 260 if brief else 420))}")
 else:
  h=a['hud']; s=h['after']
  ppl=', '.join(f"{p['label']}<{p['id']}>"+('+' if p['talk'] else '')+('€' if p['trade'] else '') for p in s['people'])
  qs=','.join(f'{q[1]}={q[2]}' for q in s['quests'])
  print(f"{a['turn']:2} {a['after']} | {ppl} | {'Brett' if s['board'] else '-'} {s['coin']}cp | {compact(qs,180)} | Ziele {','.join(s['attackTargets'])} | Boden {[(o['name'],o['take']) for o in s['ground']]} | nächstes {mask(compact(a.get('next_player') or '',120))}")
