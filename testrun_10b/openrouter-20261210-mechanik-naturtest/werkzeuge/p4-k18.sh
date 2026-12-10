#!/usr/bin/env bash
# Mechanik-Naturtest: the technical repeat on K18 (see p4-plan-k18.txt).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K18 p4 "$lab/harness/p4-plan-k18.txt"
echo "$(date -u +%T) queues ended (K18 p4)"
