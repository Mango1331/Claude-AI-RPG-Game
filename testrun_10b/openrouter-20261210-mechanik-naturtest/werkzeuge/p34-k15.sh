#!/usr/bin/env bash
# Mechanik-Naturtest: the last natural runs on the final candidate K15 (K14 c023680d + BOARD-01); see p34-plan-k15.txt.
# The p3 lane starts first; the p4 lane follows 45 s later, so that both read the run limit after the first start.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K15 p3 "$lab/harness/p3-plan-k15.txt" &
sleep 45
bash "$lab/harness/plan-queue.sh" K15 p4 "$lab/harness/p4-plan-k15.txt" &
wait
echo "$(date -u +%T) queues ended (K15)"
