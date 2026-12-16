import os,re
root='/home/user/a0/avereth-engine/src'
tot=0;com=0;hist=0;blocks=0;hblocks=0
marker=re.compile(r'^\s*(?:\*|//|/\*\*?)?\s*(?:\.\d{3}\b|User\d+|U\d{2}-|ENT-\d+|GPT-|K\d+\b|KR\d|AP\d|Arch-?P|Paket|P\d{2}\b|E\d+\b|D\d\b|M\d+\b|N\d+\b|Fable|review|Review|Fachplan|UI-\d|Gen ?\d|S\d\b|F\d\b|patch|Patch|prototype|decision)',re.I)
for dp,dn,fn in os.walk(root):
    if '/assets' in dp: continue
    for f in fn:
        if not f.endswith('.js'): continue
        s=open(os.path.join(dp,f),encoding='utf-8',errors='ignore').read()
        tot+=len(s.encode())
        # line comments grouped into blocks
        lines=s.split('\n'); i=0
        while i<len(lines):
            l=lines[i]; st=l.strip()
            if st.startswith('//') or st.startswith('/*') or st.startswith('*'):
                j=i; blk=[]
                while j<len(lines) and (lines[j].strip().startswith('//') or lines[j].strip().startswith('/*') or lines[j].strip().startswith('*')):
                    blk.append(lines[j].strip()); j+=1
                b='\n'.join(blk); n=len(b.encode()); com+=n; blocks+=1
                if marker.search(blk[0].lstrip('/*').strip() and blk[0] or ''): hist+=n; hblocks+=1
                i=j
            else:
                m=l.find(' // ')
                if m>=0 and "'" not in l[m:] and '"' not in l[m:]:
                    c=l[m:].strip(); com+=len(c.encode()); blocks+=1
                    if marker.search(c[2:]): hist+=len(c.encode()); hblocks+=1
                i+=1
print('src js bytes',tot,'comment bytes',com,round(100*com/tot,1),'%')
print('blocks',blocks,'history-led',hblocks,'bytes',hist,round(100*hist/com,1),'% of comments')
