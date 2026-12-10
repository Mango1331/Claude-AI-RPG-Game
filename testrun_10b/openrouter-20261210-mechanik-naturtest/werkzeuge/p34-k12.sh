#!/usr/bin/env bash
# Mechanik-Naturtest: the K12 queues (replace p34-k10.sh, stopped at 19:43 before its first run). The Phase-3 lane (Mage,
# then Rogue) and the Phase-4 lane (twelve paired counter-probes) run side by side on K12, at most meter/maxruns runs at a
# time (2 from the start of this queue; lowered to 1 on 429/503).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K12 p3 "$lab/harness/p3-plan-k12.txt" &
sleep 45
bash "$lab/harness/plan-queue.sh" K12 p4 "$lab/harness/p4-plan-k12.txt" &
wait
echo "$(date -u +%T) queues ended (K12)"
