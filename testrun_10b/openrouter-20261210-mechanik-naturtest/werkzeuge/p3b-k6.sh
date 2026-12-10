#!/usr/bin/env bash
# Mechanik-Naturtest: starts the second Warrior long run (p3b-plan-k6.txt) on K6 once M3-R-32053 has started from the K6
# queue (p34-k6.sh), so the Rogue run keeps its place; the slot limit (meter/maxruns) and the wafer gate apply as always.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
until grep -q "start M3-R-32053" "$lab/logs/p34-k6-queue.log" 2>/dev/null; do sleep 20; done
sleep 40
bash "$lab/harness/plan-queue.sh" K6 p3 "$lab/harness/p3b-plan-k6.txt"
echo "$(date -u +%T) queues ended (K6 p3b)"
