"""Abgleich des .295-Pakets mit den lokalen Requests eines ST-Mocklaufs.
Aufruf mit dem campaign_current-Ordner aus AVERETH_LOREBOOK_DUMP=1.
Optional folgen der alte Lauf und der Versuch während des Presetwechsels.
Keine Anfragen oder Chattexte in die Ergebnisdatei kopieren.
"""
from pathlib import Path
from collections import Counter
import json,sys,zipfile
folder=Path(__file__).resolve().parents[1]
with zipfile.ZipFile(folder/'Avereth-295-ST.zip') as z:
    card=json.loads(z.read('Import/Avereth V4.json'))
    contract=card['data']['description'].replace('{{user}}','Alaric').strip()
    preset=json.loads(z.read('Import/Avereth Narrator V4.json'))
    style=next(o['content'] for o in preset['prompts'] if o['identifier']=='main').strip()
    lore=[e['content'] for e in json.loads(z.read('Import/Avereth World Lore v0.15.json'))['entries'].values()]
def inspect(path):
    data=json.loads((path/'result.json').read_text())
    assert not data['keyInBrowser']
    assert '4.3.0-c.6.6.295' in data['status']
    prompts=json.loads((path/'narrator_prompts.json').read_text())
    # run_c exports the normalCalls sample, excluding the revision probes.
    assert len(prompts)==6 and len(prompts)<=sum(x['purpose']=='narrator' for x in data['calls'])
    metrics=Counter()
    for r in prompts:
        messages=[m['content'].strip() for m in r['messages']]
        assert messages.count(contract)==1
        metrics['description']+=1
        metrics['style']+=int(style in messages)
        metrics['local']+=int(any('LOCAL SETTING (private guidance' in m for m in messages))
        wi=messages[messages.index(contract)-1]
        entries=sorted((e for e in lore if e in wi),key=wi.index)
        assert entries and '\n'.join(entries)==wi
        metrics['world_info']+=1
    failed=[k for k,v in data['checks'].items() if not v]
    return dict(requests=len(prompts),matched=dict(metrics),mock=Counter(q['purpose'] for q in data['calls']),
                passed=sum(data['checks'].values()),failed=failed,errors=data['pageErrors'],checks=data['checks'])
def verify(path,active):
    result=inspect(path)
    assert not result['failed'] and not result['errors']
    if active:assert result['matched']['style']==result['requests']
    else:del result['checks']
    return result
summary=dict(version=card['data']['character_version'],fresh_selection=verify(Path(sys.argv[1]),True))
if len(sys.argv)>2:summary['existing_selection']=verify(Path(sys.argv[2]),False)
if len(sys.argv)>3:
    attempt=inspect(Path(sys.argv[3]))
    del attempt['checks']
    summary['during_change']=attempt
print(json.dumps(summary,indent=2,ensure_ascii=False))
