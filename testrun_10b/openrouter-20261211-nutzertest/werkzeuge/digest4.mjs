// Mechanik-Naturtest 10.12.2026: digest v4 = digest v3 plus the player's actual operating path per input from run.json
// (via text/hud/mixed, the HUD steps done and not done, looks), the payment cards on screen and the GO frame of a way.
// Naturtest 10.12.2026: per-turn digest of one live run folder for the architecture branch (JSON-Lines extractor, P/D/V/S).
// Successor of the K1 lab's digest2.mjs (which read the removed narration_evidence.js and the old arrive/passage deltas).
// Only the run's original files are read (chat.jsonl with the engine's records, calls.json, player.jsonl); the world before
// and after each turn is folded with the run's OWN engine checkout.
//   node digest3.mjs <run folder> <engine root> > digest.md   (also writes <run folder>/digest.json)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [runDir, engineRoot] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engineRoot, p)).href);
const { foldChat } = await imp('src/host.js');
const jsonl = (f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
const chat = jsonl(path.join(runDir, 'chat.jsonl')).filter((m) => !m.chat_metadata);
const player = jsonl(path.join(runDir, 'player.jsonl'));
const runJson = fs.existsSync(path.join(runDir, 'run.json')) ? JSON.parse(fs.readFileSync(path.join(runDir, 'run.json'), 'utf8')) : null;
const runTurns = new Map((runJson?.turns || []).map((t) => [t.turn, t]));
const rec = (m) => m?.extra?.avereth || null;
const clip = (t, n) => { const s = String(t ?? ''); return s.length > n ? `${s.slice(0, n)}…` : s; };
const P_EVENTS = new Set(['coin.changed', 'coin.gift', 'transaction.completed', 'item.changed', 'item.equipped', 'object.added', 'object.moved', 'object.created', 'object.consumed',
    'quest.status', 'quest.ready', 'quest.close', 'quest.delivered', 'quest.progress', 'quest.progressed', 'quest.created', 'quest.offer', 'xp.changed', 'level.up', 'guild.registered', 'guild.promoted',
    'service.granted', 'service.fulfilled', 'offer.created', 'offer.closed', 'encounter.started', 'encounter.ended', 'entity.status', 'check.recorded', 'skill.learned', 'skill.progress',
    'party.member', 'party.agreement', 'dungeon.booked', 'dungeon.pass', 'dungeon.cleared', 'search.quarry', 'board.shown', 'stat.assigned', 'resource.changed', 'listing.gone', 'claim.created']);
const W_EVENTS = new Set(['scene.moved', 'scene.entered', 'scene.left', 'place.created', 'place.updated', 'entity.created', 'entity.updated', 'person.new', 'creature.new', 'memory.recorded',
    'knowledge.gained', 'relation.changed', 'relation.set', 'thread.set', 'fact.asserted', 'time.advanced', 'pulse.outcome', 'pulse.pause', 'overreach.noted', 'delta.rejected', 'extract.failed',
    'extract.applied', 'scene.awareness', 'scene.position', 'scene.concealed', 'dungeon.established']);
const shortEvent = (e) => {
    const d = e.d || {};
    switch (e.t) {
        case 'coin.changed': return `coin ${d.id || ''} ${d.delta ?? ''}${d.reason ? ` (${clip(d.reason, 60)})` : ''}`;
        case 'time.advanced': return `time +${d.minutes ?? d.by ?? '?'}${d.why ? ` (${clip(d.why, 50)})` : ''}`;
        case 'scene.moved': return `moved → ${d.at}${d.mode ? ` [${d.mode}]` : ''}`;
        case 'delta.rejected': return `REJECTED ${d.item?.type || '?'}:${d.rule || ''}${d.cls ? `/${d.cls}` : ''} ${clip(d.why, 140)}`;
        case 'place.created': return `place+ ${d.place?.id} (${d.place?.kind}, parent ${d.place?.parent})`;
        case 'entity.created': return `entity+ ${d.id || d.entity?.id} ${clip(d.entity?.name || d.name || (d.entity?.descriptors || []).join(' '), 50)}${d.entity?.home ? ` home ${d.entity.home}` : ''}`;
        default: return `${e.t} ${clip(JSON.stringify(d), 220)}`;
    }
};
const where = (st) => {
    const at = st.scene?.at;
    const p = st.places?.[at];
    return at ? `${at}${p?.name ? ` (${p.name}${p.parent ? ` < ${st.places?.[p.parent]?.name || p.parent}` : ''})` : ''}` : '?';
};
const people = (st) => (st.scene?.present || []).filter((id) => id !== 'pc').map((id) => {
    const e = st.entities?.[id];
    return `${e?.name || (e?.descriptors || [])[0] || id}${e?.kind === 'creature' ? '*' : ''}[${id}${e?.home ? ` home ${e.home}` : ''}${e?.status && e.status !== 'alive' ? ` ${e.status}` : ''}]`;
});
const pcLine = (st) => { const s = st.entities?.pc?.sheet || {}; return `gold ${s.gold} hp ${s.hp} xp ${s.xp} lvl ${s.level}`; };
const clock = (st) => { const m = st.clock?.minute ?? st.time?.minute; return Number.isFinite(m) ? `d${Math.floor(m / 1440)} ${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` : '?'; };
const notes = new Map();
for (const p of player) if (p.decision && p.turn != null) notes.set(p.turn, p.decision);

const turns = [];
let n = 0;
for (let u = 0; u < chat.length; u++) {
    const m = chat[u];
    if (!m.is_user) continue;
    n += 1;
    const x = u + 1 < chat.length && !chat[u + 1].is_user ? u + 1 : -1;
    const ru = rec(m) || {}, rx = x >= 0 ? rec(chat[x]) || {} : {};
    const reply = x < 0 ? 'none' : chat[x].is_system ? 'system' : 'narrator';
    const bf = foldChat(chat.slice(0, u)), af = foldChat(chat.slice(0, (x >= 0 ? x : u) + 1));
    const before = bf.state, after = af.state;
    const outcome = (ru.events || []).find((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
    const evAll = [...(ru.events || []), ...(rx.events || [])];
    const plan = (ru.plan?.raw || []).map((r) => { try { return JSON.parse(r); } catch { return clip(r, 400); } });
    const xr = rx.extraction || null;
    const lines = xr?.lines || xr?.raw?.lines || (Array.isArray(xr?.raw) ? xr.raw : null) || null;
    turns.push({
        turn: n, u, x, reply, player: m.mes,
        plan: { mode: ru.plan?.mode || null, failed: ru.plan?.failed || null, repaired: ru.plan?.repaired || false, commands: plan.map((p) => p?.commands || p), notes: ru.plan?.notes || null, dropped: ru.plan?.dropped || null },
        actions: outcome?.actions || [],
        conditionals: outcome?.conditionals || [],
        panels: (ru.command?.panels || []).map((p) => clip(p, 400)),
        prose: x >= 0 ? String(chat[x].mes || '') : '',
        extraction: xr ? { status: xr.status, incomplete: xr.incomplete || false, emergency: xr.emergency || false, repaired: xr.repaired || false, dropped: xr.dropped || 0, error: xr.error || null, calls: (xr.llm || []).map((c) => c.purpose || c.kind || '?') } : null,
        x_lines: lines ? lines.map((l) => clip(typeof l === 'string' ? l : JSON.stringify(l), 300)) : null,
        p_events: evAll.filter((e) => P_EVENTS.has(e.t)).map(shortEvent),
        w_events: evAll.filter((e) => W_EVENTS.has(e.t)).map(shortEvent),
        corrections: rx.corrections || [],
        end: rx.end || null,
        fold_errors: af.errors?.length || 0,
        before: { where: where(before), pc: pcLine(before), clock: clock(before) },
        after: { where: where(after), pc: pcLine(after), clock: clock(after), present: people(after) },
        via: runTurns.get(n)?.via || null,
        hud: runTurns.get(n) && (runTurns.get(n).steps || runTurns.get(n).looks) ? { steps: runTurns.get(n).steps || null, looks: runTurns.get(n).looks || null, problem: runTurns.get(n).ok === false ? runTurns.get(n).problem || null : null } : null,
        go_frames: plan.flatMap((p) => (p?.commands || []).filter((c) => c?.verb === 'go' || c?.go).map((c) => c.frame ?? c.go?.frame ?? null)),
        note_next: notes.get(n + 1)?.observations || null,
        intent: notes.get(n)?.intent || null,
    });
}
fs.writeFileSync(path.join(runDir, 'digest.json'), JSON.stringify({ runDir: path.basename(runDir), engine: engineRoot, digest: 'v4', turns }, null, 1));
const out = [`# Digest ${path.basename(runDir)} (digest v4, Mechanik-Naturtest)`, ''];
for (const t of turns) {
    out.push(`## Turn ${t.turn} (chat ${t.u}/${t.x}, reply: ${t.reply})`,
        `**Player (via ${t.via || '?'}):** ${t.player}`, ...(t.hud && (t.hud.steps || t.hud.looks) ? [`*HUD:* ${clip(JSON.stringify(t.hud), 500)}`] : []), ...(t.intent ? [`*intent:* ${clip(t.intent, 200)}`] : []), '',
        ...(t.panels.length ? [`**System panels:** ${clip(t.panels.join(' / '), 900)}`] : []),
        `**Plan${t.plan.failed ? ' FAILED' : ''}${t.plan.repaired ? ' (repaired)' : ''}:** ${clip(JSON.stringify(t.plan.commands), 900)}`,
        `**Engine lines to narrator:** ${clip(t.actions.join(' / '), 900)}`,
        ...(t.conditionals.length ? [`**Conditionals:** ${clip(JSON.stringify(t.conditionals), 500)}`] : []), '',
        `**${t.reply === 'system' ? 'System reply' : t.reply === 'none' ? 'No reply' : 'Narrator'}:** ${clip(t.prose, 2200)}`, '',
        `**Extraction:** ${JSON.stringify(t.extraction)}`,
        ...(t.x_lines ? [`**X lines:** ${clip(t.x_lines.join(' | '), 1800)}`] : []),
        `**P events:** ${clip(t.p_events.join(' · '), 1500) || '—'}`,
        `**World events:** ${clip(t.w_events.join(' · '), 1500) || '—'}`,
        ...(t.corrections.length ? [`**Corrections:** ${clip(JSON.stringify(t.corrections), 600)}`] : []),
        ...(t.end ? [`**Turn end:** ${clip(JSON.stringify(t.end), 500)}`] : []),
        `**State:** ${t.before.where} → ${t.after.where}; ${t.before.clock} → ${t.after.clock}; ${t.before.pc} → ${t.after.pc}; present ${JSON.stringify(t.after.present)}${t.fold_errors ? `; FOLD ERRORS ${t.fold_errors}` : ''}`,
        `**Player's next observation:** ${t.note_next || '—'}`, '');
}
console.log(out.join('\n'));
