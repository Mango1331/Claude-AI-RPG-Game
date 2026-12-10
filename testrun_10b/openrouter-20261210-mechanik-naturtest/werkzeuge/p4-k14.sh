#!/usr/bin/env bash
# Mechanik-Naturtest: the Phase-4 lane on the final candidate K14 (K13 + PRICE-01 + PARTY-02). The K13 long runs (M3-M-32059-T1,
# M3-R-32061-T1) keep running on K13 and count against meter/maxruns.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K14 p4 "$lab/harness/p4-plan-k14.txt"
echo "$(date -u +%T) queues ended (K14)"
