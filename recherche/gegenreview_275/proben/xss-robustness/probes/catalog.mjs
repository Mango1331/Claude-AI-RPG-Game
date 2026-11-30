// The archived chats of testrun_10b with what they hold: messages, start build, support of the composer, fold failures,
// fights, a dead hero, character creation. Read-only.
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
import { load, loadJsonl, REPO } from './lib.mjs';
const L = await load();
const files = execSync(`cd ${REPO} && find testrun_10b -name "chat.jsonl" -o -name "chat.jsonl.gz" -o -name "*.chat.jsonl.gz" -o -name "*.chat.jsonl"`, { encoding: 'utf8' }).split('\n').filter(Boolean).sort();
const rows = [];
for (const f of files) {
    let chat;
    try { chat = loadJsonl(f); } catch (e) { rows.push({ f, error: String(e.message).slice(0, 80) }); continue; }
    const t0 = performance.now();
    let fold; try { fold = L.host.foldChat(chat); } catch (e) { rows.push({ f, n: chat.length, error: `fold threw ${String(e.message).slice(0, 80)}` }); continue; }
    const ms = performance.now() - t0;
    const s = fold.state;
    const start = L.runtime.campaignStart?.(chat);
    const support = L.runtime.campaignSupport(chat);
    const events = chat.flatMap((m) => L.host.messageEvents(m));
    rows.push({ f, n: chat.length, build: start?.engine_version || null, runtime: L.runtime.campaignRuntime(chat), path: L.runtime.campaignPath(chat, true), supported: !support, why: support?.reason?.slice(0, 50) || '',
        failures: fold.failures.length, foldMs: Math.round(ms), fights: events.filter((e) => e.t === 'encounter.started' || e.t === 'combat.started').length, dead: s.entities?.pc?.status === 'dead', mode: s.mode,
        places: Object.keys(s.places || {}).length, entities: Object.keys(s.entities || {}).length, objects: Object.keys(s.objects || {}).length, party: Object.keys(s.party?.members || {}).length });
}
fs.writeFileSync('catalog.json', JSON.stringify(rows, null, 1));
const sup = rows.filter((r) => r.supported);
console.log(`chats ${rows.length}; composer supported ${sup.length}; with fold failures ${rows.filter((r) => r.failures).length}; dead hero ${rows.filter((r) => r.dead).length}; errors ${rows.filter((r) => r.error).length}`);
for (const r of rows.sort((a, b) => (b.n || 0) - (a.n || 0)).slice(0, 70)) console.log(`${String(r.n ?? '-').padStart(4)} ${String(r.build || '').padEnd(18)} ${r.supported ? 'SUP' : '   '} fail ${r.failures ?? '-'} fold ${String(r.foldMs ?? '-').padStart(4)}ms dead ${r.dead ? 'Y' : '-'} ${String(r.mode || '').padEnd(8)} pl ${String(r.places ?? '').padStart(3)} ent ${String(r.entities ?? '').padStart(3)} obj ${String(r.objects ?? '').padStart(3)} pty ${r.party ?? ''} ${r.f.replace('testrun_10b/', '')} ${r.error || ''} ${r.why || ''}`);
