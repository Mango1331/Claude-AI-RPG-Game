"""From tools/sim: python3 fe/confirmation.py > /tmp/confirmation.md"""
from evaluate import read
from collections import Counter, defaultdict
from statistics import median as med

def freq(g,fn):
    return sum(bool(fn(r)) for r in g)
def summary(g,phase):
    return round(med(sum(r['fe']['phases'].get(p,{}).get('minutes',0)-r['fe']['phases'].get(p,{}).get('idle_minutes',0) for p in phase)/1440 for r in g),2)
def out(g):
    return '/'.join(str(sum(x==v for x in g)) for v in ['win','fled','death'])
def tbl(*args):
    print('|',' | '.join(map(str,args)),'|')
def head(cols):
    columns=cols.split('|')
    print()
    tbl(*columns)
    tbl(*(['---']*len(columns)))
def group(rows,fn):
    d=defaultdict(list)
    for r in rows:d[fn(r)].append(r)
    return d

print('# Endstände und Begegnungen')
print('\nS/F/T zählt Sieg, Flucht und Tod. Nachkämpfe stehen außerhalb des Laufbahnergebnisses.')
print('F und E messen aktive Weltzeit in Tagen nach Buchungslevel, einschließlich eines möglichen Übertritts beim letzten Auftrag.')
print('Zeit und Gold als Mediane. Passiv zählt Figuren mit Angebot, dann Figuren mit späterer Wirkung, davon getrennt die Zahl der einzelnen Angebote und Qualitäten.')
for name in ['V_path','V_styles','V_earned','R4_board']:
    print('\n##',end=' ')
    rr=read(name)
    groups=group(rr,lambda r:r['variant']+' · '+(r['label'] if name in ('V_earned','R4_board') else r['case'].split('|')[0]))
    head('Arm|n|Ziel|Läufe mit Tod¹|Tode|Aktiv F / E|Endgold|Passiv|Ord / Rare / Leg|Angebote / aktiv|Folge S/F/T')
    for key,g in groups.items():
        p=[x for r in g for x in r['fe']['passives']]
        fu=[r['follow_up']['outcome'] for r in g if r.get('follow_up',{}).get('outcome')]
        tbl(key,len(g),freq(g,lambda r:r['level']>=r['spec']['stop_level']),freq(g,lambda r:r['deaths']),sum(r['deaths'] for r in g),
            f"{summary(g,['F1','F2'])} / {summary(g,['E1','E2'])}",med(r['gold'] for r in g),
            f"{freq(g,lambda r:r['fe']['passives'])} / {freq(g,lambda r:any(o['uses'] for o in r['fe']['passives']))}",
            '/'.join(str(sum(o['quality']==q for o in p)) for q in ['ordinary','rare','legendary']),f"{len(p)} / {freq(p,lambda x:x['uses'])}",out(fu) if fu else '–')
    print('\n¹ Läufe mit mindestens einem Todesereignis, einschließlich Neuladen. Auf den Stufen 22 und höher zählen alle angetretenen Kämpfe am Einsatzort inklusive verworfener Versuche. Aufträge beider Arten nur bei tatsächlichem bezahltem Abschluss.')
    head('Arm|Einsatz S/F/T|≥ eigene Stufe|Bär / Greif erledigt|Gilde / Ersatz bezahlt|Wege behalten S/F/T|Erste Gabe vor E|E-Waffe getragen|L30+')
    for key,g in groups.items():
        ee=[e for r in g for e in r['encounters'] if e[4]>=22 and e[1]=='site']
        roads=[e[3] for r in g for e in r['encounters'] if e[1]=='road' and not e[5]]
        jobs=[j for r in g for j in r['contract_log'] if not j.get('reverted') and j['outcome']=='done' and j['pay']>0]
        tbl(key,out([x[3] for x in ee]),sum(x[6]>=0 for x in ee),
            '/'.join(str(sum(j.get('species')==sp for j in jobs)) for sp in ['white bear','storm griffin']),
            '/'.join(str(sum(j['source']==k for j in jobs)) for k in ['guild','lab']),out(roads),
            freq(g,lambda r:any(p['level']<15 for p in r['fe']['passives'])),freq(g,lambda r:r['gear_ranks'][0]=='E'),freq(g,lambda r:r['level']>29))
