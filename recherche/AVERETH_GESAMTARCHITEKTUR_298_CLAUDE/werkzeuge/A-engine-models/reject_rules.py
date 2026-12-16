import json, collections
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
rules=collections.Counter(); types=collections.Counter(); replies=0; acc=collections.Counter()
for p in runs:
    for l in open(p,encoding='utf-8',errors='replace'):
        m=json.loads(l)
        if m.get('is_user'): continue
        r=(m.get('extra') or {}).get('avereth')
        if not r or not isinstance(r.get('rejected'),list): continue
        replies+=1
        for x in r['rejected']:
            rules[x.get('rule')]+=1
            types[(x.get('rule'),(x.get('delta') or {}).get('type') if isinstance(x.get('delta'),dict) else x.get('type'))]+=1
print('replies',replies,'rejections',sum(rules.values()))
print(rules.most_common(30))
print(types.most_common(15))
