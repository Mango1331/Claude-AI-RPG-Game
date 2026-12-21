#!/usr/bin/env python3
"""Offline analysis of natural Open World ST runs. No dependencies except Python 3.10+ and Node 24.
Usage: python3 analyze.py [--root DIR] [--out DIR] [--engine /path/to/avereth-engine ...] [RUN ...]
Reads RUN/tape.jsonl.gz, its .raw.jsonl and .raw.jsonl.receipts (plain or gzip), .pending, start/done.
The local engine supplied for each product version must match its recorded src tree. No API calls.
Default without RUNs selects completed processes (including failed/partial runs). Explicit names also
allow a provisional snapshot while running. Output only to DIR/metrics unless --out is used."""
import argparse, csv, gzip, json, statistics, subprocess, sys
from pathlib import Path
from datetime import datetime
from collections import Counter, defaultdict
from decimal import Decimal as D

# Use the actual host's events and fold. Every prefix continues from a validated, immutable
# prefix. Recheck the terminal fold independently. No message scraping for XP, gold or fights.
FOLD=r"""
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const {chat,src,dirs}=JSON.parse(fs.readFileSync(0,'utf8'));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const dir=dirs.find(dir=>{
    const root=resolve(dir,'src');
    if (!fs.existsSync(root)) return false;
    const files=fs.readdirSync(root,{recursive:true}).sort().filter(f=>fs.statSync(resolve(root,f)).isFile());
    return hash(JSON.stringify(files.map(f=>[f.replaceAll('\\','/'),hash(fs.readFileSync(resolve(root,f)))])))===src;
});
if (!dir) throw Error('Provide --engine with the matching avereth-engine source tree '+src);
const {messageEvents,foldChat}=await import(pathToFileURL(resolve(dir,'src/host.js')));
const frames=[];
let state;
for(let i=0;i<chat.length;i++){
    const m=chat[i];
    const f=foldChat(chat,i+1,i?{state,index:i}:null);
    assert.deepEqual(f.errors,[]);
    state=f.state;
    const {at,present,threats}=state.scene;
    const pc=state.entities.pc, pl=state.places[at];
    const sh=pc.sheet || {};
    const events=messageEvents(m);
    frames.push({events,at,place:pl?.name,realm:pl?.realm,present,threats,minute:state.clock.minute,turn:state.turn,
        hp:sh.hp,mp:sh.mp,sta:sh.sta,level:sh.level,xp:sh.xp,gold:sh.gold,inventory:sh.inventory,
        equipment:sh.equipment,status:pc.status,
        alive:present.filter(id=>state.entities[id]?.status==='alive' && id!=='pc')});
}
const old=foldChat(chat);
assert.deepEqual(old.errors,[]);
assert.deepEqual(state,old.state);
const {entities,places,objects}=state;
process.stdout.write(JSON.stringify({frames,entities,places,objects}));
"""

def content(f):
    for p in (f,Path(str(f)+'.gz')):
        if p.is_file():
            b=p.read_bytes()
            return (gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b).decode()
    return ''
def lines(f):return [json.loads(x) for x in content(f).splitlines() if x.strip()]
def fmt(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')) if isinstance(x,(dict,list)) else x
def output(out,name,data):
    if name.endswith('.json'):
        (out/name).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
        return
    keys=list(dict.fromkeys(k for row in data for k in row)) or ['run','M','S']
    with (out/name).open('w',newline='') as f:
        w=csv.writer(f,delimiter='\t',lineterminator='\n')
        w.writerow(keys)
        for row in data:
            w.writerow([str(fmt(row[k])).replace('\t',' ').replace('\r',' ').replace('\n',' ') if row.get(k) is not None else '' for k in keys])
def usd(v):return f'{D(str(v)):.9f}'
def total(rows,k):return sum((D(str(r[k])) for r in rows if r.get(k) is not None),D(0))
def bill(rows):
    return dict(calls=len(rows),tokens=int(total(rows,'tokens')),input=int(total(rows,'input')),output=int(total(rows,'output')),
        unsplit=sum(r.get('input') is None or r.get('output') is None for r in rows),
        usd=usd(total(rows,'usd')),length=sum(r.get('finish')=='length' for r in rows))
def byrole(rows):return {role:bill([x for x in rows if x['role']==role]) for role in sorted({r['role'] for r in rows})}
def meter(path,name,tape,steps):
    # A generation may occur in the tape, the separate receipts and the pre-dispatch journal.
    # Use the stable call ID as primary key; independently check physical generation IDs later.
    calls={}
    def add(c,src):
        k=c['id']
        r=c.get('response',c)
        if k not in calls:
            calls[k]=dict(run=name,S=int(k.split('/')[1]),id=k,role=c['role'],sources=[])
        row=calls[k]
        assert row['role']==c['role'] and src not in row['sources'],(k,src)
        row['sources'].append(src)
        for key in ('generation','servedBy','model','finish','ms','input','output','tokens','usd'):
            if key in r:
                val=usd(r[key]) if key=='usd' else r[key]
                assert key not in row or row[key]==val,(k,key)
                row[key]=val
        if row['role']=='player':
            assert not r['tokens'] and not r['usd'] and r.get('model','local/codex')=='local/codex'
        else:
            assert r.get('generation') and r.get('usd') is not None,(k,'unknown settlement')
    for s in steps:
        for c in s['calls']:add(c,'tape')
    receipts=lines(path/'tape.jsonl.gz.raw.jsonl.receipts') or lines(path/'tape.receipts') or lines(path/'tape.raw.jsonl.receipts')
    for c in receipts:add(c,'receipt')
    journal=json.loads(content(path/'tape.jsonl.gz.pending') or '{}')
    for c in journal.get('charged',[]):add(c,'journal')
    pending=journal.get('pending')
    if pending and pending['id'] in calls:pending=None # receipt arrived after the reservation
    ledger=[v for v in calls.values() if v['role']!='player']
    players=[v for v in calls.values() if v['role']=='player']
    reserve=D(str(pending['reserved']['usdPerCall'])) if pending else D(0)
    cost=bill(ledger)
    cost.update(byRole=byrole(ledger),reservedUSD=usd(reserve),upperUSD=usd(D(cost['usd'])+reserve),
        openRequest=pending,recordedBudgetUSD=tape[0]['budget']['maxUsd'],
        missingReceipt=sum('receipt' not in x['sources'] for x in ledger),
        outsideTape=sum('tape' not in x['sources'] for x in ledger),localDecisions=len(players),
        unrecordedDecisions=[x['S'] for x in players if 'tape' not in x['sources']])
    if tape[-1]['type']=='end':
        totals=tape[-1]['totals']
        assert cost['tokens']==totals['tokens'] and cost['usd']==usd(totals['usd'])
        assert len(ledger)+len(players)==totals['calls'] and not pending
    assert D(cost['upperUSD'])<=D(str(cost['recordedBudgetUSD'])),(name,cost)
    return ledger,cost
def project_events(m):
    # Tape projection removes event-local timing; retain every other key.
    es=m['extra'].get('avereth',{}).get('events',[])
    return [dict(e,d={k:v for k,v in e['d'].items() if k!='ms'}) if e['t'] in ('cmd.interpreted','extract.applied','extract.failed') else e for e in es]
def get_chat(path,tape,steps):
    chat=tape[0]['opening'][:]
    labels=[0]*len(chat)
    for i,step in enumerate(steps,1):
        p=step['patch']
        chat[p['from']:]=p['tail']
        labels[p['from']:]=[i]*len(p['tail'])
    raw=lines(path/'tape.jsonl.gz.raw.jsonl') or lines(path/'tape.chat.jsonl.gz') or lines(path/'tape.raw.jsonl')
    if raw:
        raw=raw[1:]
        assert len(raw)>=len(chat)
        if tape[-1]['type']=='end':assert len(raw)==len(chat)
        for i,m in enumerate(chat):
            assert m['mes']==raw[i]['mes'] and bool(m.get('is_user'))==bool(raw[i].get('is_user')),(path,i)
            assert project_events(m)==project_events(raw[i]),(path,i,'events')
    else:
        assert tape[-1]['type']!='end',(path,'missing raw chat')
    extra=len(raw)-len(chat) if raw else 0
    return raw or chat,labels+[len(steps)+1]*extra,bool(raw),extra
def pulse(es):
    outcome=next((x for x in es if x['t']=='pulse.outcome'),None)
    r=outcome or next((x for x in es if x['t']=='pulse.rolled'),None)
    if not r:return 'absent'
    d=r['d']
    if d.get('open'):return 'open.'+str(d.get('kind'))
    return 'closed' if d.get('rolled',True) else 'not rolled'
def events(frames,kind):return [e['d'] for f in frames for e in f['events'] if e['t']==kind]
def sets(seq):return list(dict.fromkeys(seq))
def actor_label(e):return e.get('name') or e.get('species') or e.get('role') or e['id']
def stats(seq):
    s=sorted(seq)
    return dict(n=len(s),median_ms=statistics.median(s),p90_ms=s[int(.9*(len(s)-1))],max_ms=max(s)) if s else dict(n=0)
def bridgefile(base,file='bridge.json'):
    paths=[base/'logs'/file,base.parent/'diagnostik'/file]
    return json.loads(next(p for p in paths if p.is_file()).read_bytes())
def chains(base,requested):
    """Match only restart.mjs continuations, never independent runs with the same seed."""
    selected=sorted((p.parent.name for p in base.glob('*/tape.jsonl.gz') if (p.parent/'done').exists()),
                    key=lambda n:content(base/n/'start'))
    selected=sets(selected+requested)
    groups={}
    for n in selected:
        path=base/n
        tape=lines(path/'tape.jsonl.gz')
        if not tape:raise ValueError(f'{n}: missing tape')
        h=tape[0];c=h['campaign']
        key=c.get('continuation')
        if not key:
            groups[n]=[(path,tape)]
            continue
        # A fresh start header carries the projection hash of the exact last save.
        matches=[name for name,chain in groups.items()
                 if chain[-1][1][-1].get('revision')==key and chain[-1][1][-1].get('state')==h['state']]
        if n=='WrenRRR':
            b=bridgefile(base)
            assert b['revision']==key and b['confirmed']==h['state']
            assert groups['Wren'][-1][0].name=='WrenRR' and groups['Wren'][-1][1][-1]['state']==b['previous']
            matches=['Wren']
        if len(matches)!=1:raise ValueError(f'{n}: expected one completed predecessor process for {key}, got {matches}')
        groups[matches[0]].append((path,tape))
    return {name:chain for name,chain in groups.items() if not requested or any(path.name in requested for path,t in chain)}

def elapsed(start,end):
    return (datetime.fromisoformat(end.replace('Z','+00:00'))-datetime.fromisoformat(start.replace('Z','+00:00'))).total_seconds() if end and start else None

def join(chain):
    """Validate each segment and its budget independently before concatenating selected steps."""
    run=chain[0][0].name
    first=chain[0][1][0]
    steps=[];labels=[];ledger=[];sources=[];parts={};costs={}
    for index,(path,tape) in enumerate(chain):
        name=path.name
        h=tape[0]
        assert not h['campaign'].get('demo') and not h['campaign'].get('pilot')
        assert all(h['campaign'].get(k)==first['campaign'].get(k)for k in ('seed','person','city'))
        assert h['commit']==first['commit'] and h['versions']['src']==first['versions']['src']
        assert h['versions']['content']==first['versions']['content']
        fragment=[s for s in tape if s['type']=='step']
        offset=len(steps)
        bills,cost=meter(path,run,tape,fragment)
        if index:
            # A stopped planner may leave an uncommitted text, never an Engine event.
            # Its two receipts and the unresolved reservation remain in the previous bill.
            if extra:
                prev=chain[index-1][0]
                assert raw and extra==1 and chat[-1]['is_user'] and 'avereth' not in chat[-1]['extra']
                pending=costs[prev.name]['openRequest']
                assert pending['role']=='plan' and D(costs[prev.name]['reservedUSD'])==D('.034')
                chat=chat[:-1];labels=labels[:-1];extra=0
            assert raw and not extra and chat==h['recovery'],(name,'raw opening does not match previous save')
            assert chain[index-1][1][-1]['type']=='step' 
            assert steps[-1]['revision']==h['campaign']['continuation'] and steps[-1]['state']==h['state']
            assert len(h['opening'])==len(chat)==len(labels)
            assert all(a['mes']==b['mes'] and project_events(a)==project_events(b) for a,b in zip(chat,h['opening']))
            assert all(s['patch']['from']>=len(chat) for s in fragment),(name,'overwritten continuation prefix')
            assert total(costs.values(),'upperUSD')+D(str(cost['recordedBudgetUSD']))<=D(str(first['budget']['maxUsd'])),(name,'budget reset')
            assert h['budget']['maxInputs']+sum(len(s['inputs']) for s in steps)<=first['budget']['maxInputs']
        chat,local,raw,extra=get_chat(path,tape,fragment)
        if name in ('WrenRR','WrenRRR','Cairn'):
            # Steps with Engine events persisted on ST disk past the runner prefix.
            b=bridgefile(path.parent,{'WrenRR':'bridge.json','WrenRRR':'trip.json','Cairn':'stone.json'}[name])
            assert extra==b['tailLength'] and len(fragment)==int(b['id'].split('/')[-1])-1
            assert len(chat)==b['from']+extra and chat[-extra]['is_user'] and chat[-extra]['extra']['avereth']['events']
            rc=[x for x in lines(path/'tape.jsonl.gz.raw.jsonl.receipts') if x['id'].startswith(b['id']+'/')]
            decision=json.loads(rc[0]['response']['text'])
            screen=json.loads(rc[0]['request']['messages'][-1]['content'])['screen']
            action=next(v for v in screen['controls']if v['key']==decision['key'])
            assert action['kind']=='click' and action['label']=='Send action' and len(rc)==extra
            if extra==2:assert not chat[-1].get('is_user') and rc[1]['response']['generation']==b['comment']
            else:assert cost['openRequest']['id']==b['pending']
            fragment.append(dict(inputs=[b['from']],action=action,decision=decision,calls=rc,state=b['confirmed'],revision=b['revision'],ms=None))
            extra=0
        labels.extend(offset+n if n else 0 for n in local[len(labels):])
        assert len(labels)==len(chat)
        start=content(path/'start').strip()
        done=content(path/'done').split()
        end=done[-1] if done else None
        parts[name]=dict(segment=name,offset=offset,openingMessages=len(h['opening']),steps=len(fragment),
                         inputs=sum(len(s['inputs']) for s in fragment),messages=len(chat),
                         complete=tape[-1]['type']=='end',rawChat=raw,extraMessages=extra,
                         start=start,end=end,seconds=elapsed(start,end),exitCode=int(done[0]) if done else None)
        costs[name]=cost
        for row in bills:
            row.update(segment=name,segmentS=row['S'],S=offset+row['S'])
        ledger.extend(bills)
        sources.extend((name,s) for s in range(1,len(fragment)+1))
        steps.extend(fragment)
    if len(chain)>1:
        # The second and subsequent ceilings are unused remainders, never new allocations.
        merged=bill(ledger)
        reserve=total(costs.values(),'reservedUSD')
        merged.update(byRole=byrole(ledger),reservedUSD=usd(reserve),upperUSD=usd(reserve+D(merged['usd'])),
            recordedBudgetUSD=first['budget']['maxUsd'],openRequest=cost['openRequest'],segments=costs,
            unrecordedDecisions=[dict(segment=k,segmentS=x)for k,v in costs.items()for x in v['unrecordedDecisions']])
        for k in ('missingReceipt','outsideTape','localDecisions'):merged[k]=sum(c[k]for c in costs.values())
        assert D(merged['upperUSD'])<=D(str(merged['recordedBudgetUSD']))
        cost=merged
    return steps,sources,ledger,cost,chat,labels,raw,extra,parts

def report(chain,dirs):
    run=chain[0][0].name
    h=chain[0][1][0]
    steps,sources,ledger,cost,chat,labels,raw,extra,parts=join(chain)
    out=defaultdict(list)
    out['ledger']=ledger
    data=json.loads(subprocess.run(['node','--input-type=module','-e',FOLD],check=True,text=True,stdout=subprocess.PIPE,
        input=json.dumps(dict(chat=chat,src=h['versions']['src'],dirs=[str(p.resolve()) for p in dirs]))).stdout)
    f=data['frames']
    entities,places,objects=data['entities'],data['places'],data['objects']
    counts=Counter(e['t']for row in f for e in row['events'])
    lastPart=parts[chain[-1][0].name]
    start=parts[run]['start'];end=lastPart['end']
    wall=elapsed(start,end)
    inputs=[i for i,m in enumerate(chat)if m.get('is_user')]
    assert len(inputs)==sum(len(s['inputs']) for s in steps)+sum(bool(m.get('is_user')) for m in chat[len(chat)-extra:])
    def kind(i):
        s=labels[i]
        if s and s<=len(steps):return steps[s-1]['action']['kind']
        return 'ui*' if chat[i].get('extra',{}).get('avereth_action_input') else 'text*'
    def pack(i):return dict(run=run,M=i,S=labels[i])
    def span(i):return f[i:next((j for j in inputs if j>i),len(f))]
    def action(i):return chat[i].get('extra',{}).get('avereth_action_input',{}).get('selection',{})
    def turn(i):return max((u for u in inputs if u<=i),default=0)
    def pulses(i):
        return dict(messagePulse=pulse(f[i]['events']),turnPulse=pulse([e for x in span(turn(i)) for e in x['events']]))
    summary=dict(run=run,commit=h['commit'],engine=h['versions']['engine'],src=h['versions']['src'],seed=h['campaign']['seed'],city=h['campaign']['city'],
        start=start,end=end,seconds=wall,exitCode=lastPart['exitCode'],complete=lastPart['complete'],rawChat=raw,
        segments=parts,processSeconds=sum(x['seconds'] for x in parts.values()) if all(x['seconds'] is not None for x in parts.values()) else None,
        messages=len(chat),extraMessages=extra,events=sum(counts.values()),steps=len(steps),inputs=len(inputs),
        uiInputs=sum(not kind(i).startswith('text') for i in inputs),textInputs=sum(kind(i).startswith('text') for i in inputs),
        choices=Counter(s['action']['kind'] for s in steps),roleBudget=cost)
    lag=defaultdict(list)
    for i,s in enumerate(steps,1):
        a=s['action'];calls=s['calls']; assert calls[0]['role']=='player'
        local=calls[0]['response']['ms']; ms=s['ms']
        group='model' if len(calls)>1 else 'input' if s['inputs'] else 'stop' if a['kind']=='stop' else 'navigation'
        if ms is not None:lag[group].append(ms-local)
        out['actions'].append(dict(run=run,S=i,M=s['inputs'],segment=sources[i-1][0],segmentS=sources[i-1][1],kind=a['kind'],choice=a.get('text') or a.get('label'),value=s['decision'].get('value'),
            roles=[c['role'] for c in calls[1:]],ms=ms,decision_ms=local,wait_ms=ms-local if ms is not None else None,fromRawOnly=ms is None))
    summary['wait']={k:stats(v)for k,v in lag.items()}
    for i in inputs:
        seq=span(i);last=seq[-1];prev=f[i-1]
        q=action(i)
        row={**pack(i),'kind':kind(i),'typed':q.get('kind'),'input':chat[i]['mes'],'from':prev.get('place'),'to':last.get('place'),
             'minutes':last['minute']-prev['minute'],'pulse':pulses(i)['turnPulse'],'deltaHP':last['hp']-prev['hp'],
             'hp':last['hp'],'mp':last['mp'],'sta':last['sta'],'level':last['level'],'xp':last['xp'],'gold':last['gold'],
             'xpGain':sum(d['amount'] for d in events(seq,'xp.changed') if d.get('id')=='pc'),
             'deltaGold':last['gold']-prev['gold'],'starts':[x['encounter']['id'] for x in events(seq,'encounter.started')],
             'ends':[x['id'] for x in events(seq,'encounter.ended')],'resolved':events(seq,'cmd.resolved'),
             'errors':[e['t'] for a in seq for e in a['events'] if e['t'] in ('cmd.expired','extract.failed','delta.rejected')]}
        out['inputs'].append(row)
        before,after=prev.get('inventory') or {},last.get('inventory') or {}
        for k in sorted(before.keys() | after.keys()):
            old,new=before.get(k,0),after.get(k,0)
            if old==new:continue
            obj=objects.get(k,{})
            out['inventory'].append({**pack(i),'label':obj.get('name',k),'key':k,'was':old,'change':new-old,'now':new,
                'material':obj.get('material'),'rank':obj.get('rank'),'source':obj.get('source')})
        atoms=events(seq,'check.recorded')
        searches=[x for x in atoms if x.get('search')]
        cmds=[c for p in events(seq,'cmd.interpreted') for c in p.get('commands',[]) if c.get('kind')=='search' or c.get('relation')=='search']
        # A plain stalking/following turn may get a go/search command without a check.
        for check in searches+[None]*max(0,len(cmds)-len(searches)):
            c=check or {};xp=c.get('expedition') or {}
            born=[x['entity'] for x in events(seq,'entity.created')]
            new=[x['id'] for x in born if x['kind']=='creature']
            living=[x for x in last['alive'] if x not in prev['alive'] and entities[x]['kind']=='creature']
            people=[x for x in last['alive'] if x not in prev['alive'] and entities[x]['kind']=='npc']
            out['searches'].append({**pack(i),'input':row['input'],'kind':row['kind'],'what':c.get('what'),'searchCheck':bool(c),
                'command':cmds,'hunt':bool(c.get('hunt')),'quarry':c.get('quarry'),'result':c.get('result'),'expedition':xp.get('kind'),
                'contactIds':xp.get('ids'),'destination':xp.get('at'),'minutesOfTurn':row['minutes'],'pulse':row['pulse'],
                'createdCreatures':new,'newLivingPresent':living,'speciesPresent':[actor_label(entities[j]) for j in living],
                'newNpcPresent':people,'newPlaces':[x['place']['name'] for x in events(seq,'place.created')],
                'threads':len(events(seq,'thread.set')),'found':c.get('found'),'success':c.get('success')})
    # Segment foes by encounter ID, even if an input both initiates and ends the fight.
    births={}
    by_id={}
    seen_site=set()
    for i,fr in enumerate(f):
        es=fr['events']
        if not i or fr['at']!=f[i-1]['at']:
            out['route'].append({**pack(i),'minute':fr['minute'],'realm':fr.get('realm'),'id':fr['at'],'place':fr.get('place'),
                'return':fr['at'] in seen_site,'atlas':(places.get(fr['at'])or{}).get('atlas'),
                'source':(places.get(fr['at'])or{}).get('by')})
            seen_site.add(fr['at'])
        for e in es:
            t,d=e['t'],e['d']
            if t=='entity.created':births.setdefault(d['entity']['id'],i)
            if t.startswith(('dungeon.','feature.','trade.','helper.','service.')) or t in (
                    'time.advanced','transaction.completed','coin.changed','xp.changed','item.equipped','check.recorded',
                    'object.created','object.moved','object.added','object.removed','ammo.recoverable','ammo.recovered',
                    'skill.progress','level.up','stat.assigned','passive.gained','growth.noted','growth.decided','stat.changed'):
                out['effects'].append({**pack(i),'event':t,'data':d})
            if t=='pulse.outcome':
                out['pulse'].append({**pack(i),'turn':d.get('turn'),'open':d.get('open'),'rolled':d.get('rolled'),
                    'event':d.get('kind'),'persisted':d.get('persisted'),'motif':d.get('motif')})
            if t=='encounter.started':
                a=d['encounter'];k=a['id']
                assert k not in by_id,(run,k)
                by_id[k]=dict(start=i,hostiles={},allies={},initial=[],end=None)
            if t in ('encounter.updated','encounter.started'):
                a=d['encounter'];k=a['id']
                g=by_id[k]
                g['last_state']=a
                for j,m in a['combatants'].items():
                    if m['side']=='hostile':
                        if t=='encounter.started':g['initial'].append(j)
                        g['hostiles'].setdefault(j,m)
                    if m['side']=='ally':g['allies'].setdefault(j,m)
            if t=='encounter.ended':
                g=by_id[d['id']]
                g.update(end=i,summary=d['summary'])
    for j,b in births.items():
        ent=entities[j]; src=ent.get('source') or {};prof=ent.get('profile') or {};slot=ent.get('slot') or {}
        frames=[i for i in range(b,len(f)) if j in f[i]['alive']]
        row={**pack(b),'id':j,'entity':ent.get('kind'),'label':actor_label(ent),'species':ent.get('species'),'anchor':ent.get('anchor'),
             'source':src.get('kind'),'why':src.get('why'),'population':src.get('population'),'site':src.get('site'),
             'slot':slot,'birthPlace':f[b]['place'],**pulses(b),'firstLivingPresentM':frames[0] if frames else None,
             'firstLivingPulse':pulses(frames[0])['turnPulse'] if frames else None,
             'level':prof.get('level',ent.get('level')),'rank':prof.get('rank'),'type':prof.get('type',ent.get('type')),
             'finalStatus':ent.get('status'),'fights':[k for k,g in by_id.items() if j in g['hostiles']]}
        out['actors'].append(row)
    actor_index={r['id']:r for r in out['actors']}
    for search in out['searches']:
        ids=sets((search['contactIds'] or [])+search['newLivingPresent']+search['newNpcPresent'])
        search['laterFights']=[k for k,g in by_id.items() if g['start']>=search['M'] and set(ids)&g['hostiles'].keys()]
        search['foughtTargets']=sets([j for k in search['laterFights'] for j in ids if j in by_id[k]['hostiles']])
    for k,g in by_id.items():
        a=g['start'];b=g['end'];z=b if b is not None else len(f)-1
        seq=f[a:z+1]
        summary_end=g.get('summary',{})
        state=g['last_state'];foes=g['hostiles'];allies=g['allies']
        records=[r for d in events(seq,'outcome.recorded') for r in ((d.get('outcome') or {}).get('records') or [])]
        move=[r for r in records if r.get('actor')=='pc']
        clock=[x for x in events(seq,'time.advanced') if x.get('why')=='combat']
        defeats=summary_end.get('defeated',state.get('defeated',[]))
        died=set(x['id'] for x in events(seq,'entity.status') if x.get('status')=='dead')
        credited=[s for s in events(seq,'career.recorded') if s.get('source')=='fight:'+k]
        won=any(c.get('stats',{}).get('fights_won',0)>0 for c in credited)
        result='open' if b is None else 'dead' if summary_end.get('pc_dead') else 'escaped' if summary_end.get('pc_escaped') else 'won' if won else summary_end.get('reason') or 'ended'
        startS=labels[a];lastS=labels[z]
        all_foes=[]
        for j,e in foes.items():
            ref=actor_index.get(j,{})
            typ=e['fixed'].get('type');role=(ref.get('slot')or {}).get('role')
            all_foes.append({**pack(a),'fight':k,'foe':j,'name':e['name'],'rank':e['fixed'].get('rank'),
                'level':e['fixed'].get('level'),'type':typ,'maxHp':e['fixed'].get('max_hp'),
                'dungeonRole':role,'initial':j in g['initial'],'defeated':j in defeats,'deathEvent':j in died,
                'helperOnly':j in summary_end.get('helperOnly',[]),'escaped':j in summary_end.get('escaped',[]),
                'bornM':ref.get('M'),'bornS':ref.get('S'),'source':ref.get('source'),'why':ref.get('why'),
                'bornPulse':ref.get('messagePulse'),'bornTurnPulse':ref.get('turnPulse'),'firstLivingPresentM':ref.get('firstLivingPresentM'),
                'site':ref.get('site'),'population':ref.get('population')})
        out['foes'].extend(all_foes)
        caveat=any(e['t']=='encounter.started' for x in seq[1:] for e in x['events'])
        if caveat:raise ValueError((run,'overlapping encounters',k))
        out['fights'].append({**pack(a),'fight':k,'endM':b,'endS':labels[b] if b is not None else None,
            'place':f[a].get('place') or f[a].get('at'),'result':result,'fightsWon':int(won),'pcDefeats':sum(c.get('stats',{}).get('foes_defeated',0) for c in credited),'initialEnemies':len(g['initial']),
            'enemies':len(foes),'allies':len(allies),'hostiles':[e['name'] for e in all_foes],
            'allyIds':list(allies),'ranks':[e['rank'] for e in all_foes],'levels':[e['level'] for e in all_foes],
            'types':[e['type'] for e in all_foes],'originPulse':sets(e['bornTurnPulse']for e in all_foes),
            'sameMessageOriginPulse':sets(e['bornPulse'] for e in all_foes),'startTurnPulse':pulses(a)['turnPulse'],
            'rounds':sum(x.get('rounds',0) for x in clock) if clock else None,'minutes':sum(x.get('minutes',0) for x in clock) if clock else None,
            'pcMoves':len(move),'pcAttacks':sum(r.get('kind')=='attack' for r in move),'pcActions':[r.get('skill')or r.get('kind')for r in move],
            'recordedStepMs':None if any(s['ms'] is None for s in steps[startS-1:lastS]) else sum(s['ms'] for s in steps[startS-1:lastS]),'pcHPBefore':f[a-1].get('hp'),'pcHPAfter':f[z].get('hp'),
            'xpAwarded':summary_end.get('xp_awarded'),'defeated':len(set(defeats)&foes.keys()),'foesKilled':len(died&foes.keys()),
            'helperOnly':summary_end.get('helperOnly',[]),'loot':[x for d in events(seq,'outcome.recorded') for x in ((d.get('outcome')or{}).get('loot') or [])],
            'summary':summary_end})
    # Do not charge a field search with a nearby encounter solely on species similarity.
    for s in out['searches']:
        sq=set(s.get('contactIds') or [])
        s['contactFoes']=[x['foe'] for x in out['foes'] if x['M']>=s['M'] and x['foe'] in sq]
        s['contactDeaths']=sets(x['foe']for x in out['foes']if x['deathEvent']and x['M']>=s['M'] and x['foe'] in sq)
        s['contactAliveAtEnd']=[j for j in sorted(sq) if entities[j].get('status')=='alive']
    # Count off-scene garrisons, reports, threshold, and actual section visits separately.
    for j,p in places.items():
        camp=p.get('wildCamp'); dungeon=p.get('dungeon') or {}
        if not (camp or dungeon.get('real')):continue
        pos=[r['M'] for r in out['route'] if r['id']==j]
        rooms=[r for r in out['route'] if (places.get(r['id'])or{}).get('parent')==j and places[r['id']].get('section') is not None]
        m=next((i for i,y in enumerate(f) if any(x['place']['id']==j for x in events([y],'place.created'))),None)
        guards=[r for r in out['actors'] if r['site']==j or r['slot'].get('dungeon')==j]
        if not pos and not rooms and not guards and not p.get('ruin') and not camp:continue
        roster={r['id'] for r in guards}
        out['sites'].append(dict(run=run,M=m,S=labels[m]if m is not None else None,name=p.get('name'),id=j,
            kind='camp' if camp else 'ruin' if p.get('ruin') else 'dungeon',known=p.get('known'),camp=camp,
            gateVisits=pos,sectionMessages=[r['M']for r in rooms],sectionIds=sets(r['id']for r in rooms),
            activeSiteFights=[k for k,g in by_id.items() if g['hostiles'].keys()&roster],
            occupants=len(guards),dead=[r['id']for r in guards if r['finalStatus']=='dead'],
            clearedByPC=[d['floor'] for d in events(f,'dungeon.cleared') if d['id']==j and d.get('credit')=='pc']))
    pc=entities['pc']; sh=pc.get('sheet',{})
    initial=next((row for row in f if events([row],'creation.completed')),f[0])
    cgold=[x for x in events(f,'coin.changed')if x['id']=='pc']
    xp=[x for x in events(f,'xp.changed')if x['id']=='pc']
    spent=Counter()
    for d in events(f,'time.advanced'):spent[d.get('why') or 'none']+=d['minutes']
    encounters=out['fights']; foes=out['foes'];searches=out['searches']
    for what,rows in [('searches',searches),('foes',foes),('fights',encounters),('sites',out['sites']),('pulse',out['pulse'])]:
        summary[what]=len(rows)
    for i,fr in enumerate(f):
        for d in events([fr],'time.advanced'):
            if d.get('why') not in ('rest','sleep','rune coffer'):continue
            u=turn(i)
            # Match booked time to input and end of that activity's chat turn.
            if not u:continue
            endf=span(u)[-1]
            out['activities'].append({**pack(i),'input':chat[u]['mes'],'activity':d['why'],'actualMinutes':d['minutes'],
                'location':fr.get('place'),'hpBefore':f[u-1].get('hp'),'hpAfter':endf.get('hp'),
                'mpBefore':f[u-1].get('mp'),'mpAfter':endf.get('mp'),'staBefore':f[u-1].get('sta'),'staAfter':endf.get('sta'),
                'pulse':pulses(i)['turnPulse']})
    summary.update(
        finalStatus=pc.get('status'),pcClass=sh.get('class'),finalPlace=f[-1].get('place'),finalRealm=f[-1].get('realm'),
        level=sh.get('level'),xp=sh.get('xp'),xpEarned=sum(x['amount']for x in xp),initialGold=initial.get('gold'),gold=sh.get('gold'),
        goldIn=sum(max(0,x['delta']) for x in cgold),goldOut=sum(max(0,-x['delta']) for x in cgold),
        hp=sh.get('hp'),mp=sh.get('mp'),sta=sh.get('sta'),elapsedMinutes=f[-1]['minute']-f[0]['minute'],
        minute=f[-1]['minute'],timeByReason=spent,initialGear=initial.get('equipment'),sheet=sh,objectsHeld={k:o for k,o in objects.items() if (o.get('holder') or {}).get('entity')=='pc'},
        transactions=counts['transaction.completed'],equips=counts['item.equipped'],guildEvents=sum(v for k,v in counts.items() if k.startswith(('quest.','guild.'))),
        completeFights=sum(x['result']!='open'for x in encounters),won=sum(x['fightsWon']for x in encounters),
        escapes=sum(x['result']=='escaped'for x in encounters),groupFights=sum(x['initialEnemies']>1 for x in encounters),
        allyFights=sum(x['allies']>0 for x in encounters),kills=sum(x['deathEvent']for x in foes),defeated=sum(x['defeated']for x in foes),
        pcDefeats=sum(x['pcDefeats']for x in encounters),helperOnly=sum(x['helperOnly']for x in foes),
        siteScouted=sum(x['kind']=='camp'for x in out['sites']),
        siteEntered=sum(x['kind']=='camp' and bool(x['gateVisits'])for x in out['sites']),
        siteGarrisonDead=sum(x['kind']=='camp' and bool(x['occupants']) and len(x['dead'])==x['occupants'] for x in out['sites']),
        ruinGenerated=sum(x['kind']=='ruin'for x in out['sites']),dungeonsEntered=sum(bool(x['sectionMessages'])for x in out['sites']),
        dungeonFloorsCleared=sum(len(x['clearedByPC'])for x in out['sites']),
        byRank=Counter(x['rank']for x in foes),byType=Counter(x['type']for x in foes),byDungeonRole=Counter(x['dungeonRole']for x in foes if x['dungeonRole']),
        totalPcMoves=sum(x['pcMoves']for x in encounters),totalAttacks=sum(x['pcAttacks']for x in encounters),
        featureChecks=sum(bool(d.get('feature')) for d in events(f,'check.recorded')),cofferAttempts=sum(d.get('why')=='rune coffer' for d in events(f,'time.advanced')),
        expedition=Counter(x['expedition']for x in searches if x['expedition']),checks=counts['check.recorded'],
        huntChecks=sum(x['hunt'] for x in searches),searchChecks=sum(x['searchCheck'] for x in searches),
        huntFought=sum(x['hunt'] and bool(x['foughtTargets']) for x in searches),
        pulseOutcomes=Counter(pulse([dict(t='pulse.outcome',d=x)]) for x in events(f,'pulse.outcome')),
        huntQuarry=sum(bool(x['quarry'])for x in searches),searchResults=sum(bool(x['result'])for x in searches),
        huntWithMatchedFoe=sum(x['hunt']and bool(x['contactFoes'])for x in searches),
        pulseWithRoll=sum(bool(x.get('rolled')) for x in out['pulse']),
        pulseOpen=sum(bool(x.get('open')) for x in out['pulse']),
        pulseRolled=counts['pulse.rolled'],foeBirthPulse=Counter(x['bornTurnPulse']for x in foes),
        actorSource=Counter(x['why']or x['source'] or 'other' for x in out['actors']),
        eventsByType=counts)
    return summary,out


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root',type=Path,default=Path.cwd())
    parser.add_argument('--out',type=Path)
    parser.add_argument('--engine',type=Path,action='append')
    parser.add_argument('runs',nargs='*')
    args=parser.parse_args()
    base=args.root
    destination=args.out or base/'metrics'
    dirs=args.engine or [Path('/workspace/dx/live/avereth-engine'),Path('/workspace/dx/candidate/avereth-engine')]
    campaigns=chains(base,args.runs)
    names=list(campaigns)
    if not names:parser.error('No runs found. Specify --root parent of the campaign folders with done flags, or name runs explicitly.')
    rows=defaultdict(list)
    runs={}
    for n in names:
        assert n not in runs
        one,tables=report(campaigns[n],dirs)
        runs[n]=one
        for key,data in tables.items():rows[key].extend(data)
        b=one['roleBudget']
        print(n,one['inputs'],'inputs',one['fights'],'fights',one['kills'],'hostile deaths',b['calls'],'paid requests',b['usd'],'USD +',b['reservedUSD'],'reserved','complete' if one['complete'] else 'PARTIAL')
    ledger=rows['ledger']
    assert len({r['generation']for r in ledger})==len(ledger),'duplicate physical generation'
    costs={n:r['roleBudget'] for n,r in runs.items()}
    bills=bill(ledger)
    bids=total(costs.values(),'recordedBudgetUSD')
    raw_bids=bids
    held=total(costs.values(),'reservedUSD')
    assert D(bills['usd'])+held==total(costs.values(),'upperUSD')
    sums='messages extraMessages events steps inputs uiInputs textInputs guildEvents searches searchChecks huntChecks huntFought fights completeFights won escapes groupFights allyFights foes kills defeated totalPcMoves totalAttacks xpEarned transactions goldIn goldOut equips elapsedMinutes featureChecks cofferAttempts pulseRolled pulse pulseOpen pulseWithRoll huntQuarry searchResults huntWithMatchedFoe pcDefeats helperOnly siteScouted siteEntered siteGarrisonDead ruinGenerated dungeonsEntered dungeonFloorsCleared'.split()
    maps='choices expedition byRank byType byDungeonRole timeByReason pulseOutcomes foeBirthPulse actorSource eventsByType'.split()
    overall={k:sum(r[k] for r in runs.values()) for k in sums}
    overall.update({k:sum((Counter(r[k])for r in runs.values()),Counter())for k in maps})
    overall['budgets']=dict(**bills,reservedUSD=usd(held),upperUSD=usd(held+D(bills['usd'])),assignedUSD=usd(bids),sumOfRunLimitsUSD=usd(raw_bids),byRole=byrole(ledger))
    overall['included']=names
    overall['incomplete']=[n for n in names if not runs[n]['complete']]
    print('Total',len(ledger),'unique generations',bills['usd'],'USD. Upper bound with open requests',overall['budgets']['upperUSD'],'USD.')
    destination.mkdir(parents=True,exist_ok=True)
    for k in ('ledger','actions','inputs','activities','inventory','searches','effects','route','pulse','actors','foes','fights','sites'):
        output(destination,k+'.tsv',rows[k])
    output(destination,'overview.tsv',[{**{k:v for k,v in r.items() if not isinstance(v,dict)},
        **{k:r['roleBudget'][k] for k in ('calls','tokens','usd','reservedUSD','upperUSD')}}for r in runs.values()])
    output(destination,'campaigns.json',runs)
    output(destination,'overall.json',overall)
    output(destination,'costs.json',dict(total=overall['budgets'],runs=costs))
    if bids>D('2'):print('WARNING: assigned budgets above 2 USD, check resumption accounting.',file=sys.stderr)
    assert held+D(bills['usd'])<=D('2'),'aggregate cost plus reserves exceeds cap'

if __name__=='__main__':main()
