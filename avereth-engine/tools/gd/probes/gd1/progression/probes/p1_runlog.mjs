// Probe P1: progression timeline of a personal playtest export (read-only).
import fs from 'node:fs';
import zlib from 'node:zlib';
const file = process.argv[2];
const raw = fs.readFileSync(file); const blocks = JSON.parse((file.endsWith('.gz') ? zlib.gunzipSync(raw) : raw).toString('utf8'));
let turn = 0, userInputs = 0;
const rows = [];
let lastLevelAt = null, level = 1, xpTotal = 0;
const src = {};
let pendingFree = 0, freeSince = null;
const freeWait = [];
const kinds = {};
for (const b of blocks) {
  if (b.user) userInputs++;
  for (const e of b.events || []) {
    kinds[e.t] = (kinds[e.t] || 0) + 1;
    const d = e.d || {};
    if (d.id && d.id !== 'pc' && ['xp.changed','level.up','stat.assigned','skill.progress'].includes(e.t)) continue;
    if (e.t === 'xp.changed') { xpTotal += d.amount; const r = String(d.reason||'').split(/[ :(]/)[0]; src[r] = (src[r]||0) + d.amount; rows.push(`i${b.i} XP +${d.amount} (${String(d.reason).slice(0,60)}) -> ${d.xp}`); }
    else if (e.t === 'level.up') { rows.push(`i${b.i} LEVEL ${d.level} rank ${d.rank} need ${d.need} free+${d.free_points}`); level = d.level; if (!pendingFree) freeSince = b.i; pendingFree += d.free_points; }
    else if (e.t === 'stat.assigned') { rows.push(`i${b.i} ASSIGN ${d.stat}+${d.amount}`); pendingFree -= d.amount; if (pendingFree <= 0 && freeSince !== null) { freeWait.push(b.i - freeSince); freeSince = null; } }
    else if (e.t === 'skill.progress') rows.push(`i${b.i} PP ${d.name} +${d.gained} -> P${d.to.prof} ${d.to.pp}/${d.need}`);
    else if (['decision.opened','decision.closed','class.evolved','passive.gained','skill.learned','skill.evolved','growth.evidence','growth.offered','growth.decided','growth.opened','growth.closed','career.recorded'].includes(e.t)) {
      const brief = e.t === 'decision.opened' ? `${d.decision.kind} ${d.decision.what || d.decision.id} ${(d.decision.options||[]).map(o=>o.name).join('/')}`
        : e.t === 'growth.evidence' ? `${d.evidence.kind} ${d.evidence.quality||''} ${d.evidence.why||''}`.slice(0,140)
        : e.t === 'career.recorded' ? `${Object.keys(d.style||{}).join(',')} feats:${(d.feats||[]).map(f=>f.kind).join(',')}`
        : JSON.stringify(d).slice(0,140);
      rows.push(`i${b.i} ${e.t} ${brief}`);
    }
  }
}
console.log(rows.join('\n'));
console.log('\nXP by reason head:', src, 'total', xpTotal);
console.log('user inputs', userInputs, 'final level', level, 'free point waits (messages):', freeWait);
console.log('event kinds (selected):', Object.fromEntries(Object.entries(kinds).filter(([k])=>/xp|level|stat|skill|growth|passive|class|decision|career/.test(k))));
