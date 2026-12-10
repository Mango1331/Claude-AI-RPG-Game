#!/usr/bin/env bash
# Mechanik-Naturtest: the K4 queue, one after the other (no two queues race for the same slot): the two Phase-3 long runs,
# then the fourteen Phase-4 counter-probes. Each plan-queue.sh waits for free slots (meter/maxruns) and the wafer gate.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K4 p3 "$lab/harness/p3-plan-k4.txt"
echo "$(date -u +%T) p3 K4 plan started in full, starting p4"
bash "$lab/harness/plan-queue.sh" K4 p4 "$lab/harness/p4-plan-k4.txt"
echo "$(date -u +%T) queues ended (K4)"
