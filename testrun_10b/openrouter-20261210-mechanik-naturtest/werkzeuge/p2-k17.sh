#!/usr/bin/env bash
# Mechanik-Naturtest: the targeted natural checks on K17 (see p2-plan-k17.txt).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K17 x "$lab/harness/p2-plan-k17.txt"
echo "$(date -u +%T) queues ended (K17)"
