#!/usr/bin/env bash
# Mechanik-Naturtest: the K13 queues (the waiting lanes of p34-k12.sh and p3-plan-k12b.txt were stopped at 20:18 before
# their next start). The Phase-3 technical repeat and the eleven Phase-4 counter-probes left run on the final candidate
# K13, at most meter/maxruns runs of the whole lab at a time (the K12 runs still running count).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K13 p3 "$lab/harness/p3-plan-k13.txt" &
sleep 45
bash "$lab/harness/plan-queue.sh" K13 p4 "$lab/harness/p4-plan-k13.txt" &
wait
echo "$(date -u +%T) queues ended (K13)"
