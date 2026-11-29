// Prints the table of measure_*.json of a run folder. Usage: node summary.mjs <run dir>
import fs from 'node:fs'; import path from 'node:path';
const dir = path.resolve(process.argv[2] || path.dirname(new URL(import.meta.url).pathname));
const files = fs.readdirSync(dir).filter((f) => /^measure_\d+\.json$/.test(f)).sort((a, b) => parseInt(a.slice(8)) - parseInt(b.slice(8)));
for (const f of files) {
    const o = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const r of o.rows) {
        console.log(`${r.src}  [${o.node}, engine ${o.engine}]`);
        console.log(`  msgs ${r.messages} | records ${r.records} | events active/stored ${r.events_active}/${r.events_stored} | inactive ${r.inactive} | start ${r.start_build} | ${r.support} | fold failures ${r.fold_failures} | turn ${r.turn}`);
        console.log(`  full fold ${r.full_fold_ms.median} ms (min ${r.full_fold_ms.min}, max ${r.full_fold_ms.max}) | gates only ${r.gates_only_ms.median} | replica pass ${r.pass_no_snapshot_ms.median}`);
        console.log(`  12 prefix folds (after) ${r.after_only_12_ms.median} ms | 24 prefix folds (before+after) ${r.before_after_24_ms.median} ms | replies ${r.reply_range}`);
        console.log(`  one pass + ${r.boundaries_24} snapshots ${r.pass_snap24_structured_ms.median} ms | + 12 snapshots ${r.pass_snap12_structured_ms.median} | + all ${r.all_replies} reply snapshots structuredClone ${r.pass_snapAll_structured_ms.median} / JSON ${r.pass_snapAll_json_ms.median}`);
        console.log(`  state ${r.state_json_utf8_bytes} B (first/mid/last ${r.state_size_first_mid_last}) | structuredClone ${r.clone_structured_ms.median} ms | JSON clone ${r.clone_json_ms.median} | stringify ${r.stringify_ms.median}`);
        console.log(`  +1 turn via state.fold(events, snapshot): ${JSON.stringify(r.incremental_turn_ms)}`);
        console.log(`  actionPrefix(chat) ${r.actionPrefix_ms.median} ms | chat JSON ${r.chat_json_chars} chars | replica == foldChat: final ${r.replica_equal_final}, boundaries ${r.replica_equal_boundaries}`);
        console.log(`  recorded rec.perf: ${JSON.stringify(r.recorded_perf)}`);
        console.log(`  largest state keys: ${r.top_keys.join(' ')}`);
    }
}
