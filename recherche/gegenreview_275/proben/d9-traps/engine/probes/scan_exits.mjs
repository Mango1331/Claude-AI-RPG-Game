// Real chats (testrun_10b), read-only: every GO turn that starts INSIDE a dungeon (a room, not the gate) and has a GO to a
// place outside that dungeon. With the legs as .275 authorizes them (each path from the place he stands at) and the
// arrivals the engine accepted, would a hypothetical AVOIDED hidden trap in the first room on the way out have been booked
// by .275's rule (world.js passedOn / at === id)?  Folds with this private copy's foldChat (incremental start).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
import { foldChat } from '../src/host.js';
import { dungeonOf, wayBetween } from '../src/v4/dungeon.js';
const root = process.argv[2];
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const files = [...walk(root)].filter((f) => /(^|\/)(chat(-\d+)?|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f));
const seen = new Set(); const rows = []; let chats = 0, foldFail = 0;
const t0 = Date.now();
for (const f of files) {
    let text; try { text = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
    const msgs = []; let bad = false;
    for (const line of text.split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } catch { bad = true; break; } }
    if (bad || msgs.length < 4) continue;
    // candidates by records only: a GO turn whose reply moved the scene, after a scene inside something with a 3-part id
    const cand = [];
    for (let i = 0; i < msgs.length - 1; i++) {
        const o = msgs[i].extra?.avereth?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
        if (!msgs[i].is_user || msgs[i + 1].is_user || !(o?.auth?.gos || []).some((g) => g.to)) continue;
        const key = crypto.createHash('md5').update(String(msgs[i].mes) + '|' + String(msgs[i + 1].mes).slice(0, 400)).digest('hex');
        if (seen.has(key)) continue; seen.add(key);
        cand.push(i);
    }
    if (!cand.length) continue;
    chats++;
    let st = null;
    for (const i of cand) {
        let before;
        try { const r = foldChat(msgs, i, st && st.index <= i ? st : null); before = r.state; st = { state: before, index: i }; } catch { foldFail++; st = null; continue; }
        const at = before?.scene?.at; if (!at) continue;
        const d = dungeonOf(before, at);
        if (!d || d === at) continue; // not inside a room
        const o = msgs[i].extra.avereth.events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
        const gos = o.auth.gos.filter((g) => g.to && before.places[g.to]);
        if (!gos.some((g) => dungeonOf(before, g.to) !== d)) continue; // no leg out of this dungeon
        const out = wayBetween(before, at, d);
        if (!out.path || out.path.length < 3) continue; // next to the gate: no room between
        const T = out.path[1];
        // the leg that would roll the trap in T (first leg whose path from `at` contains T), as the GO handler builds it
        let cond = null;
        for (const g of gos) { const w = wayBetween(before, at, g.to); const idx = w.path ? w.path.indexOf(T) : -1; if (idx > 0) { cond = { path: w.path, index: idx, passed: idx < w.path.length - 1, at: T, seq: g.seq }; break; } }
        if (!cond) continue;
        const moved = (msgs[i + 1].extra?.avereth?.events || []).filter((e) => e.t === 'scene.moved' && e.d?.at).map((e) => e.d.at);
        let from = at, booked = false;
        for (const id of moved) { const a = cond.path.indexOf(from), b = cond.path.indexOf(id); if (id === T || (cond.passed && a >= 0 && b >= 0 && a < cond.index && b >= cond.index)) booked = true; from = id; }
        const end = moved.at(-1) || at;
        const beyond = end !== at && (dungeonOf(before, end) !== d || end === d || (wayBetween(before, at, end).path || []).includes(T)) && end !== T ? true : end === T;
        rows.push({ f: path.relative(root, f).slice(0, 70), i, at: at.split('.').slice(-1)[0], gos: o.auth.gos.map((g) => (g.to || g.newName || '?').split('.').slice(-1)[0]), moved: moved.map((m) => m.split('.').slice(-1)[0]), rolledBy: cond.seq, beyond, booked, miss: beyond && !booked, build: msgs[i].extra.avereth.build });
    }
}
const n = rows.length, beyond = rows.filter((r) => r.beyond).length, miss = rows.filter((r) => r.miss).length;
console.log(JSON.stringify({ chatsWithGo: chats, foldFail, exitTurnsFromInside: n, endedBeyondFirstRoom: beyond, wouldMissBooking: miss, seconds: Math.round((Date.now() - t0) / 1000) }));
for (const r of rows) console.log(`${r.miss ? 'MISS ' : r.beyond ? 'ok   ' : 'short'} ${r.f} #${r.i} at=${r.at} gos=[${r.gos}] moved=[${r.moved}] rolledByLeg=${r.rolledBy} ${r.build || ''}`);
