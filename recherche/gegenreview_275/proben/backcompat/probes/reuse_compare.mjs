import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
let n = 0, same = 0, ctx = 0, bytes = 0, untouched = 0; const acts = {}, diff = [];
for (const k of Object.keys(a)) { n++; const x = a[k], y = b[k]; acts[y.action] = (acts[y.action] || 0) + 1; if (y.context) { ctx++; bytes += y.bytes; } if (y.record_untouched) untouched++; if (JSON.stringify(x) === JSON.stringify(y)) same++; else diff.push([k, x, y]); }
console.log(JSON.stringify({ chats: new Set(Object.keys(a).map((k) => k.split('#')[0])).size, stored_player_records_reused: n, identical_on_both_builds: same, differing: diff.length, narrator_blocks: ctx, narrator_block_bytes: bytes, actions: acts, record_left_untouched_on_B: untouched }));
for (const d of diff.slice(0, 10)) console.log('DIFF', JSON.stringify(d).slice(0, 500));
for (const [k, v] of Object.entries(b)) if (!v.record_untouched) console.log('touched:', k, String(v.notice).slice(0, 90));
