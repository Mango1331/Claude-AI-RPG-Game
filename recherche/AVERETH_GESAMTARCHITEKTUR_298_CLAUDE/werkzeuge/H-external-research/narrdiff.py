import json, lzma, sys
f=sys.argv[1]; want=sys.argv[2] if len(sys.argv)>2 else 'narrator'
prev=None; shown=0
with lzma.open(f,'rt',encoding='utf-8') as fh:
    for line in fh:
        o=json.loads(line)
        if o.get('role')!=want: continue
        msgs=o['request']['messages']
        if prev is not None and shown<3:
            # find first differing message index
            for i,(a,b) in enumerate(zip(prev,msgs)):
                if a!=b:
                    ca,cb=a.get('content',''),b.get('content','')
                    n=0
                    while n<min(len(ca),len(cb)) and ca[n]==cb[n]: n+=1
                    print('turn',o.get('turn'),'msgs',len(prev),'->',len(msgs),'first diff msg',i,'role',b.get('role'),'at char',n)
                    print('  PREV:',repr(ca[max(0,n-150):n+200]))
                    print('  CURR:',repr(cb[max(0,n-150):n+200]))
                    break
            shown+=1
        prev=msgs
