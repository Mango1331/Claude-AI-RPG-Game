#!/bin/bash
# Forschung .283 (Claude), Matrix 2: Variante (heute | Prototyp K1+K2 ohne A2c) × Route × Chat. Nur Sandbox.
set -u
SP=$1; E=$SP/product/avereth-engine; X=/tmp/avereth-st-sandbox/SillyTavern/data/default-user/extensions/avereth-engine
H=$SP/hz; OUT=$SP/hz2
CHATS=${CHATS:-"user23=$H/user23.jsonl,m1000=$H/m1000.jsonl,m1000_f121t=$H/m1000_f121t.jsonl,m2500=$H/m2500.jsonl,m2500_f121t=$H/m2500_f121t.jsonl,m5000=$H/m5000.jsonl,m5000_f121t=$H/m5000_f121t.jsonl"}
ROUTES=${ROUTES:-"langsam schnell"}; VARIANTS=${VARIANTS:-"paket12 orig"}; TAG=${TAG:-m2}
declare -A D=([langsam]="plan=2000,narrator=6000,extract=10000" [schnell]="plan=600,narrator=3000,extract=3500")
trap 'rm -rf $X && cp -a $SP/proto/orig $X && echo "restored original extension"' EXIT
for V in $VARIANTS; do
  rm -rf $X && cp -a $SP/proto/$V $X
  for R in $ROUTES; do
    echo "=== $V $R $(date +%T)"
    (cd $SP/tools && node st_hostzeit.mjs --engine $E --sandbox /tmp/avereth-st-sandbox --chats "$CHATS" --turns 2 --saves 1 \
       --delays ${D[$R]} --turnTimeout 240000 --out $OUT/${TAG}_${V}_${R}.json) > $OUT/${TAG}_${V}_${R}.log 2>&1
    echo "exit $? $(date +%T)"; grep " turn " $OUT/${TAG}_${V}_${R}.log
  done
done
