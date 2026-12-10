#!/usr/bin/env bash
# Mechanik-Naturtest: the K6 queue (replaces p34-k5.sh after M3-W-32047-T1 had started on K5): the new Rogue long run, then
# the fourteen Phase-4 counter-probes, all on candidate K6 (product code = K5; runner HUD-08). Each plan-queue.sh waits for
# free slots (meter/maxruns) and the wafer gate.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K6 p3 "$lab/harness/p3-plan-k6.txt"
echo "$(date -u +%T) p3 K6 plan started in full, starting p4"
bash "$lab/harness/plan-queue.sh" K6 p4 "$lab/harness/p4-plan-k6.txt"
echo "$(date -u +%T) queues ended (K6)"
