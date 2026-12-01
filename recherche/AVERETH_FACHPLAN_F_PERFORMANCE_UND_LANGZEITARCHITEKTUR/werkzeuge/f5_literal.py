import sys,re
#   python3 -I f5_literal.py <quelldatei.js> <zeile>[-<zeile>] …   (Zeichen und ≈ Tokens fester Texte auf diesen Zeilen)
# Count literal characters of template/string literals on given source lines, removing ${...} (balanced) interpolations.
def strip_interp(s):
    out=[];i=0
    while i<len(s):
        if s.startswith('${',i):
            depth=0
            while i<len(s):
                if s[i]=='{': depth+=1
                elif s[i]=='}':
                    depth-=1
                    if depth==0: i+=1;break
                i+=1
            continue
        out.append(s[i]);i+=1
    return ''.join(out)
def literals(line):
    # collect '...', "...", `...` literals (naive, single line)
    res=[];i=0
    while i<len(line):
        c=line[i]
        if c in '\'"`':
            j=i+1;buf=[]
            depth=0
            while j<len(line):
                if c=='`' and line.startswith('${',j):
                    # skip interpolation balanced
                    d=0
                    while j<len(line):
                        if line[j]=='{': d+=1
                        elif line[j]=='}':
                            d-=1
                            if d==0: j+=1;break
                        j+=1
                    continue
                if line[j]=='\\': buf.append(line[j:j+2]); j+=2; continue
                if line[j]==c: break
                buf.append(line[j]); j+=1
            res.append(''.join(buf)); i=j+1
        else: i+=1
    return res
path=sys.argv[1]
src=open(path,encoding='utf8').read().split('\n')
for spec in sys.argv[2:]:
    a,b=(spec.split('-')+[None])[:2]; a=int(a); b=int(b) if b else a
    text=' '.join(' '.join(literals(src[k-1])) for k in range(a,b+1))
    print(f"{spec}\t{len(text)} chars\t~{round(len(text)/4)} tok\t{text[:110]!r}")
