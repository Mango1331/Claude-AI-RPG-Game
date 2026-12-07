"""Neutral mechanical counts. A missing reference in a static scene is not a fault."""
import collections,json,sys
from pathlib import Path
run=Path(sys.argv[1])
def read(name):return [json.loads(v) for v in (run/name).read_text().splitlines() if v]
tech=read('mechanics.jsonl');network=read('chat-completions.jsonl')
groups=collections.defaultdict(collections.Counter); turns=collections.defaultdict(set); rows=[]; bad_raw=[]
for g in network:
 if g['role']!='extract':continue
 choices=(g.get('response') or {}).get('choices') or []
 if not choices:continue
 raw=choices[0].get('message',{}).get('content') or ''
 try: value=json.loads(raw.strip().strip('`').removeprefix('json').strip())
 except (TypeError,ValueError):continue
 if not isinstance(value,dict):continue
 for d in value.get('deltas') or []:
  if isinstance(d,dict) and d.get('stop') is not None:bad_raw.append({'turn':g['turn'],'n':g['n'],'seq':d.get('seq'),'type':d.get('type'),'stop':d['stop']})
for m in tech:
 arrivals=[s for s in m['steps'] if s['type']=='arrive']
 failed={(r.get('item',{}).get('seq'),r.get('item',{}).get('type')):r for r in m['rejections']}
 ng=sum(r['type'] in ('go','journey.continue') for r in m['resolved'])
 for s in m['steps']:
  if not s['eligible']:continue
  cited=s['provided'] is not None; inf=not cited and s['effective'] is not None
  rej=failed.get((s['seq'],s['type']));rule=rej.get('rule') if rej else None;reason=(rej.get('reason') or rej.get('why') or '') if rej else ''
  bad=bool(s['problem'] or rule=='scene_context' and ('named stop' in reason or 'reported stop' in reason))
  linked=rule in ('npc_continuity','creature_continuity') and 'at this stop' in reason
  row={'turn':m['turn'],'seq':s['seq'],'type':s['type'],'arrives':len(arrivals),'go':ng,'travelTurn':m['travelTurn'],'stop':s['provided'],'effective':s['effective'],'invalidVisit':bad,'subjectRefused':linked,'rule':rule,'reason':reason,'problem':s['problem']}
  rows.append(row)
  keys=['all', 'reported-arrival' if arrivals else 'no-arrival']
  if m['travelTurn']:keys+=['travel']
  if ng>=2:keys+=['two-chosen-legs']
  if len(arrivals)>=2:keys+=['two-reported-arrivals']
  if any(k[1]=='arrive' for k in failed): keys+=['refused-arrival']
  for k in keys:
   turns[k].add(m['turn']);c=groups[k];c['local']+=1;c['explicit' if cited else 'missing']+=1
   c['inferred' if inf else 'explicit-bound' if cited else 'sequential']+=1
   if bad:c['invalid-visit']+=1
   if linked:c['subject-refused']+=1
   if rule=='scene_context':c['scene-refused']+=1
   if rule:c['all-refusals']+=1
   if cited and not bad:c['explicit-passed-visit-check']+=1
   if inf and not bad:c['inferred-passed-visit-check']+=1
for k,ns in turns.items():groups[k]['inputs']=len(ns)
(run/'visits.json').write_text(json.dumps({'groups':groups,'rawProvidedAcrossAllAttempts':bad_raw,'localRows':rows},ensure_ascii=False,indent=1)+'\n')
