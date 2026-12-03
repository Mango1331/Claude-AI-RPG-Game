#!/bin/bash
# Forschung .283 (Claude): Wirkung der ST-Chat-Backups (backups.chat.enabled) auf Zug- und Speicherzeit. Nur Sandbox.
# Setzt enabled:false, misst Variante × Chat auf der schnellen Route, stellt Konfiguration und Erweiterung danach wieder her.
set -u
SP=$1; C=/tmp/avereth-st-sandbox/SillyTavern/config.yaml; X=/tmp/avereth-st-sandbox/SillyTavern/data/default-user/extensions/avereth-engine
cp $C $SP/hz2/config.yaml.orig
trap 'cp $SP/hz2/config.yaml.orig $C; rm -rf $X && cp -a $SP/proto/orig $X; echo "restored config and original extension"' EXIT
python3 -I - "$C" <<'PY'
import sys,re; p=sys.argv[1]; s=open(p).read()
new=re.sub(r'(\n  chat:\n    enabled: )true', r'\1false', s, count=1); assert new!=s; open(p,'w').write(new)
PY
grep -n -A2 "^  chat:" $C
CHATS="m1000=$SP/hz/m1000.jsonl,m5000_f121t=$SP/hz/m5000_f121t.jsonl" ROUTES=schnell VARIANTS="orig paket12" TAG=bk $SP/proto/tools/matrix2.sh $SP
