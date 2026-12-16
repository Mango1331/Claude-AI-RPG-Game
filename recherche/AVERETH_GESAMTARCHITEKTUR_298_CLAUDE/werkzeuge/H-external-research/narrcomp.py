import json, lzma, sys, statistics as st
rows=[]
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if o.get('role')!='narrator': continue
            msgs=o['request']['messages']
            sysch=sum(len(m.get('content') or '') for m in msgs if m.get('role')=='system')
            ua=[m for m in msgs if m.get('role') in('user','assistant')]
            uach=sum(len(m.get('content') or '') for m in ua)
            eng=[m for m in msgs if m.get('role')=='system' and ('ENGINE' in (m.get('content') or '')[:400] or 'avereth' in (m.get('content') or '')[:200].lower())]
            rows.append((o.get('turn') or 0, len(ua), sysch, uach, sum(len(m['content']) for m in eng)))
late=[r for r in rows if r[0]>=40]
for name,rs in (('all',rows),('turn>=40',late)):
    if not rs: continue
    print(name,'n',len(rs),'chat_msgs_med',st.median(r[1] for r in rs),'system_chars_med',st.median(r[2] for r in rs),'chat_chars_med',st.median(r[3] for r in rs),'engine_block_chars_med',st.median(r[4] for r in rs))
