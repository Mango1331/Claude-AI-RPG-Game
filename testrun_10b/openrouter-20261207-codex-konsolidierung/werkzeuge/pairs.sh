#!/usr/bin/env bash
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab" || exit 1
[[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || exit 75
test -s acceptance.sha || exit 2
test "$(git -C K0 rev-parse HEAD)" = "$(cat acceptance.sha)" || exit 3
pair() {
    local seed=$1 port=$2 first=$3 second=$4
    for arm in "$first" "$second"; do
        [[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || return 75
        local rid=$arm-$seed
        bash harness/run-one.sh "$arm" "$seed" "$port"
        if ! compgen -G "runs/$rid/20*/run.json" > /dev/null; then
            # A provider refusal before opening a chat has no player story. Keep every
            # first-attempt log and retry the same arm under its original cumulative share.
            if rg -q 'fixed-route preflight failed \(HTTP 429' "logs/$rid.log" && ! rg -q 'isolated instance ' "logs/$rid.log"; then
                local early="analysis/vorstart/$rid"
                mkdir -p "$early"
                mv "logs/$rid.exit" "$early/attempt1.exit"
                mv "logs/$rid.log" "$early/attempt1.log"
                find "runs/$rid" -mindepth 1 -maxdepth 1 -type d -empty -exec mv -t "$early" -- {} + 2>/dev/null || true
                sleep 5
                bash harness/run-one.sh "$arm" "$seed" "$port"
            fi
        fi
        if ! compgen -G "runs/$rid/20*/run.json" > /dev/null; then return 1; fi
        bash harness/process-run.sh "$rid" > "logs/$rid.analysis" 2>&1 || return 1
    done
}
pair 24041 8901 A0 K0 &
p1=$!
pair 24042 8902 K0 A0 &
p2=$!
pair 24046 8903 A0 K0 &
p3=$!
pair 24049 8904 K0 A0 &
p4=$!
failed=0
for job in "$p1" "$p2" "$p3" "$p4"; do wait "$job" || failed=1; done
exit "$failed"
