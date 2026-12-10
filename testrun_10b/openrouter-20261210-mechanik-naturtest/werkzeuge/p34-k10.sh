#!/usr/bin/env bash
# Mechanik-Naturtest: the K10 queue (replaces p34-k9.sh, stopped at 19:31 while M3-W-32057 ran on K9; that run continues).
# The Mage long run, then the twelve remaining Phase-4 counter-probes, all on K10 (d9ac3408 = K9 + LOC-01), one after the
# other (meter/maxruns 1; plan-queue.sh waits until M3-W-32057 has ended).
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
bash "$lab/harness/plan-queue.sh" K10 p3 "$lab/harness/p3-plan-k10.txt"
bash "$lab/harness/plan-queue.sh" K10 p4 "$lab/harness/p4-plan-k10.txt"
echo "$(date -u +%T) queues ended (K10)"
