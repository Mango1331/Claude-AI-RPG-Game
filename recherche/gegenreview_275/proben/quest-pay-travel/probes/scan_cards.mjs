// The turn card of every archived turn (applied world reading): the "Reise unterbrochen" line against where he really is.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { engine, rootOf, U20, SC } from './lib.mjs';
const E = await engine(rootOf('275'));
const { lineage, placeName, settlementOf } = await E.imp('src/v4/domain.js');
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const parse = (text) => { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; };
const seen = new Set();
const out = { chats: 0, turns: 0, cards: 0, withGo: 0, interrupted: 0, classes: {}, examples: {}, dupItems: 0, dupExamples: [], pendingAnkunftAfterArrival: 0, ankunftLines: 0, intentReachedButInterrupted: 0 };
const sources = [...walk(ROOT)].filter((f) => /\.jsonl(\.gz)?$/.test(f)).map((f) => [path.relative(ROOT, f), () => parse(/\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'))]);
for (const [rel, load] of sources) {
    let chat; try { chat = load(); } catch { continue; }
    if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = chat.length + '|' + String(chat.at(-1).mes).slice(0, 80) + '|' + String(chat[1]?.mes).slice(0, 40);
    if (seen.has(key)) continue; seen.add(key);
    out.chats++;
    let st = null, pre = null, uIdx = -1;
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (m.is_user && !m.avereth_inactive) { pre = st; uIdx = i; }
        let f; try { f = E.foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
        if (f.failures.length) break;
        st = f.state;
        if (m.is_user || m.is_system || uIdx < 0 || !pre || m.avereth_inactive) continue;
        const ur = E.rec(chat[uIdx]), ar = E.rec(m);
        if (!ur?.events?.length || ar?.extraction?.status !== 'applied') { uIdx = -1; continue; }
        out.turns++;
        let model; try { model = E.turnChanges(pre, st, ur, ar, E.content); } catch (e) { uIdx = -1; continue; }
        if (model.items.length) out.cards++;
        const o = ur.events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const gos = (o?.auth?.gos || []).filter((g) => g.to);
        if (gos.length) out.withGo++;
        const texts = model.items.map((x) => x.text);
        const dups = texts.filter((t, k) => texts.indexOf(t) !== k);
        if (dups.length) { out.dupItems++; if (out.dupExamples.length < 6) out.dupExamples.push({ rel, i, dup: dups[0] }); }
        const ank = texts.filter((t) => /die Ankunft steht noch aus/.test(t));
        if (ank.length) { out.ankunftLines++; if (texts.some((t) => /^Ort: /.test(t)) && !texts.some((t) => /^Reise unterbrochen/.test(t))) out.pendingAnkunftAfterArrival++; }
        for (const t of texts.filter((x) => /^Reise unterbrochen: /.test(x))) {
            out.interrupted++;
            // which GO is it about
            const g = gos.find((x) => t.includes(`${st.places[x.to] ? placeName(st, x.to) : x.name} nicht erreicht`)) || gos[0];
            let cls = 'elsewhere';
            try {
                const at = st.scene.at;
                if (at === pre.scene.at) cls = 'did not move';
                else if (lineage(st, at).includes(g.to)) cls = 'INSIDE the destination (arrived in a part of it)';
                else if (lineage(st, g.to).includes(at)) cls = 'at a place the destination lies in (short of it)';
                else if (settlementOf(st, at) && settlementOf(st, at) === settlementOf(st, g.to)) cls = 'another place of the destination\'s town';
                else if (g.stop && at === g.stop) cls = 'at the engine\'s stop';
            } catch { /* */ }
            out.classes[cls] = (out.classes[cls] || 0) + 1;
            (out.examples[cls] ||= []).length < (cls.startsWith('INSIDE') ? 40 : 4) && out.examples[cls].push({ rel, i, input: String(chat[uIdx].mes).slice(0, 100), card: t, to: g?.to, at: st.scene.at, build: ur.build || null, toKind: st.places[g?.to]?.kind, atKind: st.places[st.scene.at]?.kind, goalDone: Object.values(st.intents || {}).some((x) => x.place === g?.to && x.status === 'done') });
            if (cls.startsWith('INSIDE') && Object.values(st.intents || {}).some((x) => x.place === g?.to && x.status === 'done')) out.intentReachedButInterrupted++;
        }
        uIdx = -1;
    }
}
console.log(JSON.stringify({ ...out, examples: undefined }, null, 1));
console.log(JSON.stringify(out.examples['INSIDE the destination (arrived in a part of it)'].map(x=>[x.build,x.toKind+'→'+x.atKind,x.goalDone,x.input.slice(0,70),x.card.slice(0,150)]), null, 0).replace(/\],\[/g,'],\n['));
