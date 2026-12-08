// A / C-offen / C-modified comparison: a per-turn digest of one live run folder, from its original files only (chat.jsonl
// with the engine's records, chat-completions.jsonl, calls.json, player.jsonl). The world before/after each turn is folded
// with the run's OWN engine checkout (the variant's src/host.js), never another build's.
// v2 (fix of the pilot's attribution error): the reply of a player turn is the message right after it – a system answer
// (creation, CLARIFY, payment, #commands) is that turn's reply and is marked as such, never the next narrator reply of a
// later turn; the SillyTavern header line of chat.jsonl is no message. New: each arrive's evidence checked against the
// narration (narratedEvent), engine lines the narrator wrote himself, the player's route of the turn.
//   node digest2.mjs <run folder> <engine root of that variant> > digest.md   (also writes <run folder>/digest.json)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [runDir, engineRoot] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engineRoot, p)).href);
const { foldChat } = await imp('src/host.js');
const { narratedEvent } = await imp('src/v4/narration_evidence.js');
const jsonl = (f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const chat = jsonl(path.join(runDir, 'chat.jsonl')).filter((m) => !m.chat_metadata);
const calls = JSON.parse(fs.readFileSync(path.join(runDir, 'calls.json'), 'utf8'));
const completions = jsonl(path.join(runDir, 'chat-completions.jsonl'));
const player = jsonl(path.join(runDir, 'player.jsonl'));
const rec = (m) => m?.extra?.avereth || null;
const clip = (t, n) => { const s = String(t ?? ''); return s.length > n ? `${s.slice(0, n)}…` : s; };
const ENGINE_LINE = /\[(?:AVERETH\s+)?ENGINE\b[^\]]*\]?|\[SYSTEM\s*\/\//i;

const placeLine = (st, id) => {
    if (!id) return null;
    const chain = [];
    for (let p = st.places?.[id], k = 0; p && k < 6; p = st.places?.[p.parent], k++) chain.push(p.name || p.id);
    return `${id} = ${chain.join(' < ')}`;
};
const people = (st) => (st.scene?.present || []).filter((id) => id !== 'pc').map((id) => {
    const e = st.entities?.[id];
    return `${e?.name || (e?.descriptors || [])[0] || id}${e?.kind === 'creature' ? ' (creature)' : ''} [${id}]`;
});

// the narrator requests by player turn (both exports carry n, which can have gaps after a parse error)
const narratorOf = new Map();
const completionByNumber = new Map(completions.map(c => [c.n, c]));
for (const c of calls) {
    if (c.role !== 'narrator' || c.repair) continue;
    const req = completionByNumber.get(c.n)?.request;
    const texts = (req?.messages || []).map((m) => (typeof m.content === 'string' ? m.content : ''));
    const last = texts.filter((t) => t.startsWith('[AVERETH ENGINE')).at(-1) || texts.join('\n');
    if (!/FACT REPORT REQUEST/.test(last) && !narratorOf.has(c.turn)) narratorOf.set(c.turn, last);
}
const whereLines = (block) => String(block || '').split('\n').filter((l) => /^(WHERE|TRAVEL THIS TURN|Standpoint|NOT ARRIVED|HERE NOW|CORRECTIONS|- Alaric)/.test(l.trim())).map((l) => clip(l.trim(), 400));
const playerNotes = new Map();
for (const p of player) if (p.decision) playerNotes.set(p.turn, p.decision);

const turns = [];
let n = 0;
for (let u = 0; u < chat.length; u++) {
    const m = chat[u];
    if (!m.is_user) continue;
    n += 1;
    const x = u + 1 < chat.length && !chat[u + 1].is_user ? u + 1 : -1;
    const ru = rec(m) || {}, rx = x >= 0 ? rec(chat[x]) || {} : {};
    const reply = x < 0 ? 'none' : chat[x].is_system ? 'system' : 'narrator';
    const before = foldChat(chat.slice(0, u)).state;
    const after = foldChat(chat.slice(0, (x >= 0 ? x : u) + 1)).state;
    const outcome = (ru.events || []).find((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
    const raw = rx.extraction?.raw || null;
    const ev = rx.events || [];
    const plan = (ru.plan?.raw || []).map((r) => { try { return JSON.parse(r); } catch { return r; } });
    const prose = x >= 0 ? String(chat[x].mes || '') : '';
    const xMoves = (raw?.deltas || []).filter((d) => ['arrive', 'passage', 'person.new', 'creature.new', 'enter', 'leave'].includes(d.type))
        .map((d) => (d.type === 'arrive' ? { ...d, narrated: typeof d.evidence === 'string' && reply === 'narrator' ? narratedEvent(prose, d.evidence).ok : false } : d));
    turns.push({
        turn: n, u, x, reply,
        player: m.mes,
        panels: (ru.command?.panels || []).map((p) => clip(p, 300)),
        plan_commands: plan.map((p) => p?.commands || p),
        actions: outcome?.actions || [],
        auth: outcome ? { gos: (outcome.auth?.gos || []).map((g) => ({ seq: g.seq, to: g.to, name: g.name, relation: g.relation || null, mode: g.mode || null })), local: (outcome.auth?.local || []).map((g) => ({ seq: g.seq, relation: g.relation, focus: g.focus })), approach: outcome.auth?.approach?.focus || null, roam: !!outcome.auth?.roam } : null,
        prose,
        engine_lines_in_prose: reply === 'narrator' ? (prose.match(new RegExp(ENGINE_LINE.source, 'gi')) || []).map((s) => clip(s, 160)) : [],
        x_expected: raw?.expected || null,
        x_moves: xMoves,
        extraction: rx.extraction ? { status: rx.extraction.status, repaired: rx.extraction.repaired, calls: (rx.extraction.llm || []).map((c) => c.purpose) } : null,
        engine: {
            moved: ev.filter((e) => e.t === 'scene.moved').map((e) => e.d.at),
            created: ev.filter((e) => e.t === 'place.created').map((e) => `${e.d.place.id} (${e.d.place.kind}, parent ${e.d.place.parent})`),
            rejected: ev.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type || '?'}:${e.d.rule}${e.d.cls ? `/${e.d.cls}` : ''} ${clip(e.d.why, 160)}`),
            entered: ev.filter((e) => e.t === 'scene.entered').map((e) => e.d.id),
            applied: ev.find((e) => e.t === 'extract.applied')?.d || null,
            corrections: rx.corrections || [],
            end: rx.end || null,
        },
        where_before: placeLine(before, before.scene?.at),
        where_after: placeLine(after, after.scene?.at),
        present_after: people(after),
        places_total: Object.keys(after.places || {}).length,
        next_narrator_where: whereLines(narratorOf.get(n + 1)),
        player_note_next: playerNotes.get(n + 1)?.observations || null,
    });
}
fs.writeFileSync(path.join(runDir, 'digest.json'), JSON.stringify({ runDir: path.basename(runDir), engine: engineRoot, digest: 'v2', turns }, null, 1));
const out = [`# Digest ${path.basename(runDir)} (digest v2: the reply of a turn is the message right after it)`, ''];
for (const t of turns) {
    out.push(`## Turn ${t.turn} (chat ${t.u}/${t.x}, reply: ${t.reply})`, `**Player:** ${t.player}`, '',
        ...(t.panels.length ? [`**System panels:** ${clip(t.panels.join(' / '), 700)}`] : []),
        `**Plan:** ${clip(JSON.stringify(t.plan_commands), 900)}`,
        `**Engine lines:** ${clip(t.actions.join(' / '), 700)}`,
        `**Auth:** ${JSON.stringify(t.auth)}`, '',
        `**${t.reply === 'system' ? 'System reply' : t.reply === 'none' ? 'No reply' : 'Narrator'}:** ${clip(t.prose, 1800)}`, '',
        ...(t.engine_lines_in_prose.length ? [`**Engine lines written by the narrator:** ${JSON.stringify(t.engine_lines_in_prose)}`] : []),
        `**X expected:** ${JSON.stringify(t.x_expected)}`,
        `**X moves:** ${clip(JSON.stringify(t.x_moves), 1800)}`,
        `**Extraction:** ${JSON.stringify(t.extraction)}`,
        `**Booked:** moved ${JSON.stringify(t.engine.moved)}; created ${JSON.stringify(t.engine.created)}; entered ${JSON.stringify(t.engine.entered)}`,
        `**Rejected:** ${JSON.stringify(t.engine.rejected)}`,
        `**Applied:** ${JSON.stringify(t.engine.applied)}`,
        `**Corrections:** ${clip(JSON.stringify(t.engine.corrections), 700)}`,
        `**Turn end:** ${clip(JSON.stringify(t.engine.end), 600)}`,
        `**Where:** before ${t.where_before} → after ${t.where_after}; present ${JSON.stringify(t.present_after)}; places ${t.places_total}`,
        `**Next narrator block:** ${JSON.stringify(t.next_narrator_where)}`,
        `**Player's next observation:** ${t.player_note_next || '—'}`, '');
}
console.log(out.join('\n'));
