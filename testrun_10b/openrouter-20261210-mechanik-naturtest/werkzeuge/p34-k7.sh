#!/usr/bin/env bash
# Mechanik-Naturtest: the K7 queue (replaces p34-k6.sh's Phase-4 part and p3b-k6.sh; M3-R-32053 had started on K6 at 18:34):
# the second Warrior long run, then the fourteen Phase-4 counter-probes, all on candidate K7 (bb07cb34). The Phase-4 queue
# starts only once M3-W-32055 has started (no race for a free slot); each plan-queue.sh waits for free slots
# (meter/maxruns, re-read before every start) and the wafer gate.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
log=$lab/logs/p34-k7-queue.log
bash "$lab/harness/plan-queue.sh" K7 p3 "$lab/harness/p3-plan-k7.txt" &
until grep -q "start M3-W-32055" "$log" 2>/dev/null; do sleep 15; done
sleep 40
bash "$lab/harness/plan-queue.sh" K7 p4 "$lab/harness/p4-plan-k7.txt"
wait
echo "$(date -u +%T) queues ended (K7)"
