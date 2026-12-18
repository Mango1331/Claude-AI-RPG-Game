#!/bin/bash
# kostenloser Probelauf: Demo-Kampagne gegen den lokalen Stub, Spieler = Claude über die Mailbox
export PATH=/opt/node24/bin:$PATH
export AVERETH_ST_DIR=/tmp/avereth-st-sandbox-2/SillyTavern AVERETH_VERBOSE=1 MAIL=/home/user/run307/mail/probe
unset OPENROUTER_API_KEY
cd /home/user/a2/avereth-engine
node --import /home/user/run307/tools/timeout.mjs tools/st_live/live/campaign.mjs demo /home/user/run307/rec/probe.gz > /home/user/run307/logs/probe.log 2>&1
echo "exit $?" >> /home/user/run307/logs/probe.log
