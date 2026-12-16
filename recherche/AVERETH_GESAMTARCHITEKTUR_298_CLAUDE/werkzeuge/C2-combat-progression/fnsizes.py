import re,sys
for f in sys.argv[1:]:
    lines=open(f).read().split('\n')
    starts=[]
    for i,l in enumerate(lines):
        m=re.match(r'^(export )?(async )?function\s+(\w+)|^(export )?const (\w+)\s*=\s*\(?[^=]*=>',l)
        if m: starts.append((i,m.group(3) or m.group(5)))
    starts.append((len(lines),'END'))
    sizes=sorted(((starts[k+1][0]-starts[k][0],starts[k][1],starts[k][0]+1) for k in range(len(starts)-1)),reverse=True)
    print(f, 'total', len(lines))
    for s,n,l in sizes[:8]: print(f'  {s:4d} {n} @{l}')
