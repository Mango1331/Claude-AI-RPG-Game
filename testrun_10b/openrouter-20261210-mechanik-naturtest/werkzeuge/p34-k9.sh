#!/usr/bin/env bash
# Mechanik-Naturtest: the K9 queue (replaces the Phase-4 part of p34-k8.sh, stopped at 19:13 after M4-A-31001 and with M4-A-31002
# running on K8). First the two Phase-3 long runs on K9, then the twelve remaining Phase-4 counter-probes on K9, one after the
# other (meter/maxruns 1 after 429 at 18:48-18:51 and 19:09; plan-queue.sh re-reads it before every start).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K9 p3 "$lab/harness/p3-plan-k9.txt"
bash "$lab/harness/plan-queue.sh" K9 p4 "$lab/harness/p4-plan-k9.txt"
echo "$(date -u +%T) queues ended (K9)"
