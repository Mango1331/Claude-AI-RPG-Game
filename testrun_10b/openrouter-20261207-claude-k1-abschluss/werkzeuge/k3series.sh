#!/usr/bin/env bash
# K3 series (Claude): the final candidate (K1+K2+K3) on the same four seeds, after the K2 series.
# Each starts side by side and ends on its own. No product change while a run is going; K3 = k3.sha.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab" || exit 1
[[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || exit 75
test -s k3.sha || exit 2
test "$(git -C K3 rev-parse HEAD)" = "$(cat k3.sha)" || exit 3
one() {
    local arm=$1 seed=$2 port=$3 id=$4
    [[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || return 75
    bash harness/run-one.sh "$arm" "$seed" "$port" "$id"
    compgen -G "runs/$id/20*/run.json" > /dev/null
}
one K3 24041 8921 K3-24041 & p1=$!
one K3 24042 8922 K3-24042 & p2=$!
one K3 24046 8923 K3-24046 & p3=$!
one K3 24049 8924 K3-24049 & p4=$!
failed=0
for job in "$p1" "$p2" "$p3" "$p4"; do wait "$job" || failed=1; done
exit "$failed"
