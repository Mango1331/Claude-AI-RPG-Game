#!/usr/bin/env bash
# Mechanik-Naturtest: the K5 queue (replaces p34-k4.sh after its first three long runs had started): the last Phase-3 long
# run, then the fourteen Phase-4 counter-probes, all on candidate K5. Each plan-queue.sh waits for free slots
# (meter/maxruns) and the wafer gate.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K5 p3 "$lab/harness/p3-plan-k5.txt"
echo "$(date -u +%T) p3 K5 plan started in full, starting p4"
bash "$lab/harness/plan-queue.sh" K5 p4 "$lab/harness/p4-plan-k5.txt"
echo "$(date -u +%T) queues ended (K5)"
