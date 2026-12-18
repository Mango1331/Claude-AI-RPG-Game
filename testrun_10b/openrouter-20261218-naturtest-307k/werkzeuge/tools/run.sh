#!/bin/bash
# usage: run.sh live|resume NAME CONFIG SANDBOX_DIR
set -u
mode=$1; name=$2; cfg=$3; sb=$4
export PATH=/opt/node24/bin:$PATH NODE_USE_ENV_PROXY=1
export ACCOUNT=/home/user/run307/account.jsonl AVERETH_GLOBAL_CAP=2.95
export AVERETH_ST_DIR=$sb/SillyTavern AVERETH_VERBOSE=1 MAIL=/home/user/run307/mail/$name
export OPENROUTER_API_KEY=proxy-dummy-7f3c9a1e5b2d4c6e8a0b
cd /home/user/a2/avereth-engine
echo "start $(date -u +%FT%TZ) $mode $name $cfg $sb" >> /home/user/run307/logs/$name.log
node --import /home/user/run307/tools/timeout.mjs --import /home/user/run307/tools/rawchat.mjs --import /home/user/run307/tools/diag.mjs tools/st_live/live/campaign.mjs $mode /home/user/run307/rec/$name.gz /home/user/run307/cfg/$cfg.json >> /home/user/run307/logs/$name.log 2>&1
echo "exit $? $(date -u +%FT%TZ)" >> /home/user/run307/logs/$name.log
