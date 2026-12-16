# Abgelehnte Einstellungsnotizen (memory.regard) in persönlichen Läufen .283-.290 anzeigen
import json
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
for p in runs:
    for l in list(open(p,encoding='utf-8',errors='replace'))[1:]:
        m=json.loads(l); r=(m.get('extra') or {}).get('avereth') or {}
        for x in r.get('rejected') or []:
            if x.get('rule','').startswith('regard') or x.get('rule') in ('plan_evidence','standpoint_evidence'):
                d=x.get('delta') or x.get('d') or {k:v for k,v in x.items() if k not in('rule','why')}
                ev=str(d.get('evidence') or d.get('said') or '')[:110]
                found = ev[:40].lower() in (m.get('mes') or '').lower()
                print(p.split('testrun_10b/')[1][:28], x.get('rule'), '|', str(d.get('holder') or d.get('who'))[:30], '|', str(d.get('note') or d.get('text'))[:60], '| ev:', ev, '| in_prose:',found, '|', str(x.get('why'))[:120])
