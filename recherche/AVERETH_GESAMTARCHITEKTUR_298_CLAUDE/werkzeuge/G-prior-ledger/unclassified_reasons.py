import json,re,subprocess,sys
root='/home/user/a0/avereth-engine'
cls=json.load(open(root+'/tests/corpus/target/klassifikation.json'))['ablehnungsregeln']
src=open(root+'/src/v4/world.js').read()+open(root+'/src/v4/firewall.js').read()
used=set(re.findall(r"(?:reject|snap|openP)\([^,()]*(?:\([^)]*\))?[^,()]*,\s*'([a-z_]+)'",src))
used|=set(re.findall(r"rule:\s*'([a-z_]+)'",src))
uncl=sorted(u for u in used if u not in cls)
print('used reasons',len(used),'classified',len([u for u in used if u in cls]),'unclassified',len(uncl))
print(uncl)
print('classified but not used anymore:',sorted(k for k in cls if k not in used))
