import re,json,sys
from collections import Counter
def derive(log):
    last={}
    for l in open(log):
        m=re.match(r'\[\d\d:\d\d:\d\d\] turn (\d+)(?: \(look \d+\))?: (.*)',l.rstrip('\n'))
        if m: last[int(m.group(1))]=m.group(2)
    via={}
    for t,s in last.items():
        m=re.match(r'\[HUD[^\]]*\]\s*(.*)',s)
        via[t]=('mixed' if m.group(1).strip() else 'hud') if m else 'text'
    return via
if __name__=='__main__':
    v=derive(sys.argv[1]); print(Counter(v.values()), sorted(t for t,x in v.items() if x!='text'))
    if len(sys.argv)>2:
        json.dump({'note':'aus runner.log abgeleitet (kein run.json nach dem Containerneustart): letzte Zeile des Zugs (nach allen Blicken) wie run_live.mjs: HUD und Text = mixed, nur HUD = hud, sonst text; Kontrolle an M3-R-32043: 8 mixed / 74 text wie run.json','via':v},open(sys.argv[2],'w'),indent=1)
