#!/bin/bash
# Forschung .283 (Claude): Matrix Variante (heute | Prototyp K1+K2+A2c) × Route (langsam | schnell) × Chat (Länge, Speicherform)
# Nur gegen die markierte Sandbox. Die installierte Erweiterung wird je Variante aus einer Kopie ersetzt und am Ende
# auf das Original zurückgesetzt.
set -u
SP=$1; E=$SP/product/avereth-engine; X=/tmp/avereth-st-sandbox/SillyTavern/data/default-user/extensions/avereth-engine
H=$SP/hz; OUT=$SP/hz2
CHATS="user23=$H/user23.jsonl,m1000=$H/m1000.jsonl,m1000_f121t=$H/m1000_f121t.jsonl,m2500=$H/m2500.jsonl,m2500_f121t=$H/m2500_f121t.jsonl,m5000=$H/m5000.jsonl,m5000_f121t=$H/m5000_f121t.jsonl"
declare -A D=([langsam]="plan=2000,narrator=6000,extract=10000" [schnell]="plan=600,narrator=3000,extract=3500")
for V in paket orig; do
  rm -rf $X && cp -a $SP/proto/$V $X
  for R in langsam schnell; do
    echo "=== $V $R $(date +%T)"
    (cd $SP/tools && node st_hostzeit.mjs --engine $E --sandbox /tmp/avereth-st-sandbox --chats "$CHATS" --turns 2 --saves 1 \
       --delays ${D[$R]} --turnTimeout 480000 --out $OUT/matrix_${V}_${R}.json) > $OUT/matrix_${V}_${R}.log 2>&1
    echo "exit $? $(date +%T)"; grep " turn " $OUT/matrix_${V}_${R}.log
  done
done
rm -rf $X && cp -a $SP/proto/orig $X && echo "restored original extension"
