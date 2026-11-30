// Forschung B (.276), research prototype only: for every open PULSE window of archived chats, fold the chat with the
// .276 engine to the state before that turn and ask what an "open matter / known person" seed for the narrator could
// draw on, from data the campaign already holds (threads, people, memories). No new state, no model call.
// ENG=<worktree>/avereth-engine node proto_seeds.mjs <chat.jsonl[.gz]>...
import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib';
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { foldChat, rec } = await imp('src/host.js');
const { hash32, estimateTokens } = await imp('src/util.js');
const { lineage, settlementOf } = await imp('src/v4/domain.js');
const { threadCurrent, areaOf } = await imp('src/threads.js');
const LASTING = new Set(['mystery', 'threat', 'rumor', 'request', 'promise', 'debt', 'deadline']);
const SOCIAL = new Set(['meeting', 'life', 'trouble']);
// which open matter a window's kind can plausibly carry on (research assumption, see report §8)
const FITS = { meeting: ['request', 'rumor', 'mystery', 'threat', 'promise', 'debt'], life: ['rumor', 'request', 'mystery', 'deadline'], trouble: ['threat', 'debt', 'request'],
    trace: ['sign', 'mystery', 'threat'], strange: ['sign', 'mystery'], obstacle: ['threat', 'sign'], danger: ['threat', 'sign'] };
function seeds(s, d, dest) {
    const here = s.scene.at, hereArea = areaOf(s, here), destArea = dest ? areaOf(s, dest) : null;
    const realmOf = (id) => lineage(s, id).find((x) => s.places[x]?.kind === 'realm');
    const near = (id) => { if (!id || !s.places[id]) return 0; const a = areaOf(s, id); if (id === here || (dest && id === dest)) return 3; if (a === hereArea || (destArea && a === destArea)) return 2; return realmOf(id) && realmOf(id) === realmOf(here) ? 1 : 0; };
    const threads = Object.values(s.threads || {}).filter((t) => t.status === 'open' && (LASTING.has(t.kind) || threadCurrent(s, t)) && (FITS[d.kind] || []).includes(t.kind) && (!['promise', 'debt'].includes(t.kind) || (t.who || []).some((x) => x !== 'pc' && s.places[s.entities[x]?.at] && areaOf(s, s.entities[x].at) === hereArea)))
        .map((t) => ({ t, score: near(t.at) * 2 + (LASTING.has(t.kind) ? 1 : 0) + ((t.who || []).some((x) => x !== 'pc') ? 0.5 : 0) }))
        .filter((x) => x.score >= 3).sort((a, b) => b.score - a.score);
    const shared = (id) => (s.memories || []).filter((m) => [...(m.who || []), ...(m.witnesses || [])].includes(id) && [...(m.who || []), ...(m.witnesses || [])].includes('pc'));
    const people = SOCIAL.has(d.kind) || d.kind === 'meeting' ? Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && !s.scene.present.includes(e.id) && e.at)
        .map((e) => ({ e, score: near(e.at), mem: shared(e.id).length })).filter((x) => x.score >= 2 && x.mem > 0).sort((a, b) => b.score - a.score || b.mem - a.mem) : [];
    const pick = (arr, tag) => (arr.length ? arr[parseInt(hash32(`${s.meta?.seed}|${s.turn + 1}|${tag}`), 16) % Math.min(arr.length, 3)] : null);
    const th = pick(threads, 'pulse.seed'), pe = pick(people, 'pulse.who');
    const lines = [];
    if (th) lines.push(`If it fits, this can grow from an open matter he knows of (${th.t.kind}): ${String(th.t.text).slice(0, 140)}; else something new.`);
    if (pe) lines.push(`If a person fits, it may be someone he has met: ${pe.e.known_name || pe.e.name || pe.e.descriptors?.[0]} (last known at ${s.places[pe.e.at]?.name || pe.e.at}); only if the story shows them here.`);
    return { threads: threads.length, people: people.length, line: lines.join(' '), tokens: lines.length ? estimateTokens(lines.join(' ')) : 0 };
}
const all = [];
for (const f of process.argv.slice(2)) {
    let raw = readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw);
    const chat = raw.toString('utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && 'mes' in m);
    for (let i = 0; i < chat.length; i++) {
        const r = rec(chat[i]); const d = r?.events?.find((e) => e.t === 'pulse.rolled' && e.d.open)?.d;
        if (!d || !chat[i].is_user) continue;
        const before = foldChat(chat, i).state;
        const out = r.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const dest = out?.auth?.gos?.[0]?.to && typeof out.auth.gos[0].to === 'string' ? out.auth.gos[0].to : null;
        const x = seeds(before, d, dest);
        all.push({ run: f.split('/').slice(-3, -1).join('/'), turn: d.turn, frame: d.frame, kind: d.kind, ...x });
    }
}
const n = all.length, withT = all.filter((x) => x.threads).length, withP = all.filter((x) => x.people).length, any = all.filter((x) => x.line).length;
console.log(JSON.stringify({ windows: n, withOpenMatter: withT, withKnownPerson: withP, withAnySeed: any, meanTokensWhenSeeded: any ? Math.round(all.filter((x) => x.line).reduce((a, x) => a + x.tokens, 0) / any) : 0, cases: all }, null, 1));
