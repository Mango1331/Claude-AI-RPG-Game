"""Cross-check distinct engagements. Only the TSV exports are used, no models."""
from pathlib import Path
import csv, json, statistics, sys
from collections import Counter
from decimal import Decimal as D
root=Path(sys.argv[1])
def rows(k,names):
    with (root/(k+'.tsv')).open() as f:
        return [r for r in csv.DictReader(f,delimiter='\t') if r['run'] in names]
def collect(names):
    turns=rows('inputs',names)
    costs=rows('ledger',names)
    battles=rows('fights',names)
    foes=rows('foes',names)
    searches=rows('searches',names)
    acts=rows('actions',names)
    looks=[x for x in searches if x['expedition']]
    hunts=[x for x in looks if x['expedition'] in ('hunt','pack')]
    total=lambda col:sum(int(r[col]) for r in turns)
    units=lambda xs:len(set((x['run'],x['fight']) for x in xs))
    foesOf=lambda x:[z for z in foes if (x['run'],x['fight'])==(z['run'],z['fight'])]
    def describe(x):
        participants=foesOf(x)
        assert len(participants)==int(x['enemies'])
        kinds={z['why'] or ('dungeon' if z['dungeonRole'] else z['source'] or 'other') for z in participants}
        pulses={z['bornTurnPulse'] or 'unknown' for z in participants}
        return dict(run=x['run'],M=int(x['M']),place=x['place'],foes=x['hostiles'],origin='+'.join(sorted(kinds)),origins=sorted(pulses),
                    anyOpen=any(p.startswith('open.') for p in pulses),group=int(x['enemies'])>1,
                    levels=json.loads(x['levels']),ranks=json.loads(x['ranks']),result=x['result'],killed=int(x['foesKilled']),
                    xp=x['xpAwarded'],moves=int(x['pcMoves']),lostHP=int(x['pcHPBefore'])-int(x['pcHPAfter']))
    engagements=[describe(x) for x in battles]
    completed=[x for x in engagements if x['result']!='open']
    groups=[x for x in engagements if x['group']]
    med=lambda values:statistics.median(values) if values else None
    ids=lambda x:json.loads(x or '[]')
    links={(x['run'],z) for x in hunts for z in ids(x['contactIds'])}
    linked=[x for x in foes if (x['run'],x['foe']) in links]
    confirmed={(x['run'],x['foe']) for x in linked}
    mix=Counter(x['kind'] for x in turns)
    return dict(runs=names,inputs=len(turns),inputKind=mix,typedWithProse=sum(bool(x['typed']) and x['kind']=='text' for x in turns),
        steps=len(acts),calls=len(costs),tokens=sum(int(x['tokens']) for x in costs),usd=str(sum(D(x['usd']) for x in costs)),
        stepsWithProvider=sum(x['roles']!='[]' for x in acts),waitMedianMs={s:med([int(x['wait_ms']) for x in acts if (x['roles']!='[]')==b]) for s,b in [('withCalls',True),('local',False)]},
        fights=len(battles),byResult=Counter(x['result'] for x in battles),groups=len(groups),origins=Counter(x['origin'] for x in engagements),
        groupsWithoutOpen=sum(not x['anyOpen'] for x in groups),groupsOpen=sum(x['anyOpen'] for x in groups),movesMedian=med([x['moves'] for x in completed]),
        movesHistogram=Counter(x['moves'] for x in completed),foes=len(foes),kills=sum(x['deathEvent']=='True' for x in foes),
        foesByRank=Counter(x['rank'] for x in foes),foesByType=Counter(x['type'] for x in foes),
        dedicated=Counter(x['expedition'] for x in looks),huntSearches=len(hunts),huntPulse=Counter(x['pulse'] for x in hunts),
        huntWithIds=sum(bool(ids(x['contactIds'])) for x in hunts),huntWithBattle=sum(bool(ids(x['contactFoes'])) for x in hunts),
        uniqueHuntTargets=len(links),uniqueTargetsFought=len(confirmed),battlesWithHuntTargets=units(linked),
        totalXPGained=total('xpGain'),moneyIn=sum(max(0,int(t['deltaGold'])) for t in turns),moneyOut=sum(max(0,-int(t['deltaGold'])) for t in turns),
        elapsedMinutes=total('minutes'),engagements=engagements)
variants={'A0':['Basalt'],'P':['Lore'],'W1':['Scout'],'W2':['Ember','Flint','Kite','Reed'],'W3':['Ash','Briar']}
print(json.dumps({v:collect(ns) for v,ns in variants.items() if rows('inputs',ns)},ensure_ascii=False,indent=2))
