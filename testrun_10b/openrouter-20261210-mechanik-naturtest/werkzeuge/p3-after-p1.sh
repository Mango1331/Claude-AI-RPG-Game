#!/usr/bin/env bash
# Start the Phase-3 queue (K1) only once the Phase-1 queues have ended, so that two queues never race for one free slot.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
while pgrep -f "plan-queue.sh M0 p1" > /dev/null; do sleep 20; done
echo "$(date -u +%T) phase-1 queues ended; starting the phase-3 queue (K1)"
exec bash "$lab/harness/plan-queue.sh" K1 p3 "$lab/harness/p3-plan.txt"
