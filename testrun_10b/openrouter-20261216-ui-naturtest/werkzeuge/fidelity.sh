set -eu
dir=$(mktemp -d)
for n in "$@"; do
 mkdir -p "$dir/$n/trace"
 python3 - "$n" "$dir/$n/trace" <<'PY'
import json,sys,gzip
n,path=sys.argv[1:]
with open(path+'/chat.jsonl','w') as f:
 for m in json.load(gzip.open(n+'.chat.json.gz'))[4:]:print(json.dumps(m),file=f)
json.dump({'turns':json.load(open(n+'.inputs.json'))[2:]},open(path+'/run.json','w'))
PY
done
python3 -I -B "$R/../openrouter-20261211-nutzertest/profil/scripts/fidelity.py" "$dir" "$@"
