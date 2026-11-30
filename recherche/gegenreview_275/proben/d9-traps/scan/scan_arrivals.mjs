// Read-only scan of the archived real chats (testrun_10b): how do real extractor reports shape arrivals on GO turns?
// Only records are read (no fold): player record → outcome.auth.gos / auth.pulse; reply record → extraction.raw.deltas, events.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const root = process.argv[2];
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const files = [...walk(root)].filter((f) => /(^|\/)(chat(-\d+)?|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f));
const seenTurn = new Set();
const T = { files: 0, chats: 0, goTurns: 0, withRaw: 0, arrives0: 0, arrives1: 0, arrives2plus: 0,
    travelTime: 0, timeAfterLastArrive: 0, timeAfterLastArrive_single: 0, singleArriveWithTime: 0,
    multiGo: 0, multiGoFewerArrives: 0, multiGoAllArrivedOneArrive: 0,
    singleGoKnown: 0, endAtTarget: 0, endAncestor: 0, endRealm: 0, endOther: 0, endNoMove: 0,
    dungeonLeg: 0, dl_endTarget: 0, dl_endAncestor: 0, dl_endRealm: 0, dl_endOther: 0, dl_noMove: 0, dl_multiArrive: 0, dl_firstArriveOffPath: 0, dl_stop: 0 };
const examples = { timeAfter: [], dl: [], multiGoOne: [], endAncestor: [] };
for (const f of files) {
    let text; try { text = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
    const msgs = []; let bad = false;
    for (const line of text.split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } catch { bad = true; break; } }
    if (bad || !msgs.length) continue;
    T.files++;
    let any = false;
    for (let i = 0; i < msgs.length - 1; i++) {
        const p = msgs[i], a = msgs[i + 1];
        if (!p.is_user || a.is_user) continue;
        const pr = p.extra?.avereth, ar = a.extra?.avereth;
        const o = pr?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const gos = o?.auth?.gos || [];
        if (!gos.length || !ar?.events) continue;
        // dedup identical turns across exported copies of the same chat
        const key = crypto.createHash('md5').update(String(p.mes) + '|' + String(a.mes).slice(0, 400)).digest('hex');
        if (seenTurn.has(key)) continue; seenTurn.add(key);
        any = true; T.goTurns++;
        const raw = ar.extraction?.raw;
        const moved = ar.events.filter((e) => e.t === 'scene.moved' && e.d?.at).map((e) => e.d.at);
        const end = moved.at(-1) || null;
        if (raw && Array.isArray(raw.deltas)) {
            T.withRaw++;
            const arr = raw.deltas.map((d, idx) => ({ d, idx })).filter((x) => x.d?.type === 'arrive' && !x.d.forced_by);
            if (!arr.length) T.arrives0++; else if (arr.length === 1) T.arrives1++; else T.arrives2plus++;
            const times = raw.deltas.map((d, idx) => ({ d, idx })).filter((x) => x.d?.type === 'time' && (x.d.during === 'travel' || x.d.during == null));
            if (times.length && arr.length) {
                T.travelTime++;
                const after = times.some((t) => t.idx > arr.at(-1).idx && t.d.during === 'travel');
                if (after) { T.timeAfterLastArrive++; if (examples.timeAfter.length < 6) examples.timeAfter.push({ f: path.relative(root, f), i, deltas: raw.deltas.map((d) => d.type + (d.type === 'time' ? `:${d.during}:${d.minutes}` : d.type === 'arrive' ? `:${JSON.stringify(d.at).slice(0, 50)}` : '')).join(' | ').slice(0, 400) }); }
                if (arr.length === 1) { T.singleArriveWithTime++; if (after) T.timeAfterLastArrive_single++; }
            }
            if (gos.length > 1) {
                T.multiGo++;
                const reached = gos.filter((g) => raw.expected?.[g.seq]?.arrived === true).length;
                if (arr.length < reached) { T.multiGoFewerArrives++; if (reached === gos.length && arr.length === 1) { T.multiGoAllArrivedOneArrive++; if (examples.multiGoOne.length < 6) examples.multiGoOne.push({ f: path.relative(root, f), i, gos: gos.map((g) => g.to || g.newName), arrive: arr.map((x) => x.d.at), end }); } }
            }
        }
        if (gos.length === 1 && gos[0].to) {
            T.singleGoKnown++;
            const to = gos[0].to;
            if (!end) T.endNoMove++;
            else if (end === to) T.endAtTarget++;
            else if (to.startsWith(end + '.')) { T.endAncestor++; if (examples.endAncestor.length < 6) examples.endAncestor.push({ f: path.relative(root, f), i, to, end }); }
            else if (end.startsWith('realm.')) T.endRealm++;
            else T.endOther++;
        }
        if (o.auth.pulse?.reason === 'dungeon_leg') {
            T.dungeonLeg++;
            const to = gos.at(-1).to;
            if (gos.some((g) => g.stop)) T.dl_stop++;
            if (moved.length > 1) T.dl_multiArrive++;
            if (!end) T.dl_noMove++;
            else if (end === to) T.dl_endTarget++;
            else if (to && to.startsWith(end + '.')) T.dl_endAncestor++;
            else if (end.startsWith('realm.')) T.dl_endRealm++;
            else T.dl_endOther++;
            if (examples.dl.length < 40) examples.dl.push({ f: path.relative(root, f).slice(0, 60), i, gos: gos.map((g) => `${g.to || g.newName}${g.stop ? ' stop=' + g.stop : ''}`), moved, rawArr: raw?.deltas?.filter((d) => d.type === 'arrive').map((d) => typeof d.at === 'string' ? d.at : JSON.stringify(d.at).slice(0, 60)) });
        }
    }
    if (any) T.chats++;
}
console.log(JSON.stringify(T, null, 1));
console.log(JSON.stringify(examples, null, 1));
