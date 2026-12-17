#!/bin/bash
# Ends a running campaign gracefully (SIGTERM = stop at next checkpoint) once its class quota is reached.
# usage: cap.sh name:target ...
export PATH=/opt/node24/bin:$PATH
S=/tmp/claude-0/s/929590787664/scratchpad
cd /home/user/run305
declare -A T; for a in "$@"; do T[${a%%:*}]=${a##*:}; done
while [ ${#T[@]} -gt 0 ]; do
  for n in "${!T[@]}"; do
    pid=$(pgrep -f "campaign.mjs live /home/user/run305/rec/$n.gz")
    if [ -z "$pid" ]; then echo "$(date -u +%T) $n not running"; unset T[$n]; continue; fi
    cp rec/$n.gz $S/cap-$n.gz; c=$(node tools/count.mjs $S/cap-$n.gz 2>/dev/null)
    if [ -n "$c" ] && [ "$c" -ge "${T[$n]}" ]; then kill -TERM $pid; echo "$(date -u +%T) $n quota $c>=${T[$n]} SIGTERM $pid" | tee -a logs/cap.log; unset T[$n]; fi
  done; sleep 120
done
