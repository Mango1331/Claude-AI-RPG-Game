#!/usr/bin/env bash
# Mechanik-Naturtest: the counter-probes on the final state K17 (see p4-plan-k17.txt).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K17 p4 "$lab/harness/p4-plan-k17.txt"
echo "$(date -u +%T) queues ended (K17 p4)"
