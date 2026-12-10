#!/usr/bin/env bash
# Start the technical repeat queue once the K2 queue has dispatched its last run (M3-M-32051), so the queues never race.
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
until grep -q "start M3-M-32051" "$lab/logs/p3-queue.log"; do sleep 30; done
sleep 40
echo "$(date -u +%T) K2 queue dispatched its last run; starting the technical repeat queue (K2)"
exec bash "$lab/harness/plan-queue.sh" K2 p3 "$lab/harness/p3-plan-k2b.txt"
