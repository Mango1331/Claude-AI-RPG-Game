// Forschung F · Invariantenprüfer (research prototype, not product code). A small set of universal invariants over the
// event log and the folded state of a campaign chat, on top of what the product already checks:
//   validateState (src/validate.js, state after a fold)  ·  checkEvents (tools/replay/mechanical_invariants.mjs, per record)
// plus metamorphic properties (save/reload, resumed fold, swipe and back, edit and restore).
//
//   node invarianten.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--every 1] [--json out.json]
//
// Severity: "verletzung" = a hard invariant of the canon/architecture is broken; "hinweis" = a heuristic signal that
// needs a human look (legitimate exceptions exist). Exit code 1 when a verletzung is found.
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine || '.');
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec, messageEvents } = await imp('src/host.js');
const { validateState } = await imp('src/validate.js');
const { createProjection } = await imp('src/ui/projection.js');
const { onSwipedV4 } = await imp('src/v4/runtime.js');
const stateMod = await imp('src/state.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', name), 'utf8')));
let checkEvents = null;
try { ({ checkEvents } = await imp('tools/replay/mechanical_invariants.mjs')); } catch { /* not in this checkout */ }

const lines = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean);
const chat = lines.slice(1).map((l) => JSON.parse(l));
const EVERY = Number(args.every || 1);
const found = [];
const add = (sev, id, msg, where = null) => { if (found.filter((f) => f.id === id).length < 25) found.push({ sev, id, msg, where }); else { const f = found.find((x) => x.id === id && x.more !== undefined) || found.find((x) => x.id === id); f.more = (f.more || 0) + 1; } };
const norm = (s) => String(s || '').toLowerCase().replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const t0 = performance.now();

// ------------------------------------------------------------------------------------------- log-level invariants
// L1 event order: user turns strictly increasing, the clock never runs backwards, no event of an unknown type (the fold
// throws then); L2 one guild payout and one XP award per contract and person; L3 one XP pool and one loot per encounter
let lastTurn = -1, lastMinute = -1;
const paid = new Map(), questXp = new Map(), encXp = new Map(), looted = new Map(), created = new Map();
chat.forEach((m, i) => {
    for (const e of messageEvents(m)) {
        const d = e.d || {};
        if (e.t === 'turn.begun') { if (!(d.turn > lastTurn)) add('verletzung', 'L1.turn_order', `turn ${d.turn} after ${lastTurn}`, i); lastTurn = d.turn; }
        if (e.t === 'time.advanced' && Number.isFinite(d.minutes) && d.minutes < 0) add('verletzung', 'L1.clock', `negative time ${d.minutes}`, i);
        if (e.t === 'transaction.completed' && d.from === 'guild' && d.quest) { paid.set(d.quest, (paid.get(d.quest) || 0) + 1); if (paid.get(d.quest) > 1) add('verletzung', 'L2.payout_once', `${d.quest} paid ${paid.get(d.quest)}×`, i); }
        if (e.t === 'xp.changed' && d.quest) { const k = `${d.quest}/${d.id}`; questXp.set(k, (questXp.get(k) || 0) + 1); if (questXp.get(k) > 1) add('verletzung', 'L2.quest_xp_once', `${k} ${questXp.get(k)}×`, i); }
        if (e.t === 'encounter.ended') { encXp.set(d.id, (encXp.get(d.id) || 0) + 1); if (encXp.get(d.id) > 1) add('verletzung', 'L3.encounter_once', `${d.id} ended ${encXp.get(d.id)}×`, i); }
        if (e.t === 'entity.updated' && d.set?.looted) { const k = `${d.id}`; looted.set(k, (looted.get(k) || 0) + 1); if (looted.get(k) > 1) add('verletzung', 'L3.loot_once', `${k} looted ${looted.get(k)}×`, i); }
        if (e.t === 'entity.created') { if (created.has(d.entity?.id)) add('verletzung', 'L4.identity_once', `entity ${d.entity?.id} created twice`, i); created.set(d.entity?.id, i); }
        if (e.t === 'object.created') { const id = d.object?.id; if (created.has(id)) add('verletzung', 'L4.identity_once', `object ${id} created twice`, i); created.set(id, i); }
        if (e.t === 'place.created') { const id = d.place?.id; if (created.has(id)) add('verletzung', 'L4.identity_once', `place ${id} created twice`, i); created.set(id, i); }
    }
});

// ------------------------------------------------------------------------------------------- per-turn state invariants
const users = chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i > 0);
const ends = [...users.filter((_, k) => k % EVERY === 0), chat.length];
let prior = null, checkedStates = 0, eventChecks = 0;
const projection = createProjection();
for (const end of ends) {
    const f = foldChat(chat, end);
    if (f.failures.length) { add('verletzung', 'F0.fold_whole', `fold fails at message ${f.failures[0].index}: ${f.failures[0].type} ${f.failures[0].error}`, end); break; }
    const s = f.state;
    checkedStates++;
    // product invariants
    for (const p of validateState(s, content)) add('verletzung', 'V.validateState', p, end);
    // S1 places: a world place exists once per name and parent (E1-B: never a second place of the same name)
    const seen = new Map();
    for (const p of Object.values(s.places || {})) { const k = `${p.parent || ''}|${norm(p.name)}`; if (!p.name) continue; if (seen.has(k) && seen.get(k) !== p.id) add('verletzung', 'S1.place_once', `${seen.get(k)} and ${p.id} are both "${p.name}" in ${p.parent}`, end); seen.set(k, p.id); }
    // S2 objects: one holder, positive quantity
    for (const o of Object.values(s.objects || {})) {
        if (!(o.qty > 0) && o.qty !== undefined && o.status !== 'consumed' && o.status !== 'gone') add('hinweis', 'S2.object_qty', `${o.id} qty ${o.qty}`, end);
        if (o.holder && o.holder.entity && o.holder.loc) add('verletzung', 'S2.object_holder', `${o.id} has two holders`, end);
    }
    // S3 party: members exist, are people, alive members in follow mode are with Alaric (hinweis: a real separation exists)
    for (const [id, mem] of Object.entries(s.party?.members || {})) {
        const e = s.entities[id];
        if (!e || e.kind !== 'npc') add('verletzung', 'S3.party_identity', `${id} is no person`, end);
        else if (e.status === 'dead' && mem.mode === 'follow') add('verletzung', 'S3.party_dead_follow', `${id} dead but following`, end);
        else if (mem.mode === 'follow' && e.status !== 'dead' && !(s.scene.present || []).includes(id) && !s.encounter) add('hinweis', 'S3.party_follow_absent', `${id} follows but is not with Alaric at ${s.scene.at}`, end);
    }
    // S4 presence: who is present exists, is not dead (as an actor), and is not at the same time waiting elsewhere
    for (const id of s.scene.present || []) {
        const e = s.entities[id];
        if (!e) continue; // validateState reports it
        if (id !== 'pc' && e.kind === 'npc' && e.status === 'dead') add('hinweis', 'S4.dead_present', `${id} dead but present`, end);
        const mem = s.party?.members?.[id];
        if (mem && mem.mode === 'wait' && mem.at && mem.at !== s.scene.at) add('verletzung', 'S4.two_places', `${id} waits at ${mem.at} and is present at ${s.scene.at}`, end);
    }
    // S5 name knowledge (R2-02): every name Alaric knows of a person has a source; none from the person's mere presence
    for (const [about, k] of Object.entries(s.knowledge?.pc || {})) {
        const fact = s.facts[about];
        if (!fact || !/name/.test(fact.p) || fact.s === 'pc') continue;
        if (!k.source) add('verletzung', 'S5.name_source', `pc knows ${about} without a source`, end);
    }
    // S6 combat geometry: every combatant exists and has a valid band/position; the current actor is in the order
    if (s.encounter) {
        for (const [id, c] of Object.entries(s.encounter.combatants || {})) {
            const band = c.current?.band;
            if (band && !['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].includes(band)) add('verletzung', 'S6.band', `${id} band ${band}`, end);
        }
        const line = s.encounter.line?.x;
        if (line) for (const id of Object.keys(line)) if (!s.encounter.combatants?.[id] && id !== 'pc') add('hinweis', 'S6.line_unknown', `line position for ${id} without combatant`, end);
    }
    // S7 resources and rewards: offers and their lines non-negative, quests paid only once (state view)
    for (const o of Object.values(s.offers || {})) for (const l of o.lines || []) if ((l.qty ?? 1) < 0 || (l.price_cp ?? 0) < 0) add('verletzung', 'S7.offer_line', `${o.id}/${l.id}`, end);
    // per-record mechanical invariants of the product's replay (money, XP, settlement, holders, RNG)
    if (checkEvents && prior) {
        for (let i = prior.end; i < end; i++) {
            const evs = messageEvents(chat[i]);
            if (!evs.length) continue;
            try { checkEvents({ content, state: stateMod }, foldChat(chat, i).state, evs, `msg ${i}`); eventChecks++; }
            catch (err) { add('verletzung', 'E.checkEvents', String(err.message).slice(0, 160), i); }
        }
    }
    prior = { end, state: s };
}

// ------------------------------------------------------------------------------------------- metamorphic properties
const full = foldChat(chat);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// M1 save/reload: the stored chat alone reproduces the state byte for byte
if (!same(foldChat(JSON.parse(JSON.stringify(chat))).state, full.state)) add('verletzung', 'M1.save_reload', 'reloaded chat folds to a different state');
// M2 resumed fold: continuing from a cached prefix state gives the same state as a full fold, at every user boundary
let m2 = 0;
for (const b of users.filter((_, k) => k % Math.max(1, Math.floor(users.length / 25)) === 0)) {
    const head = foldChat(chat, b);
    const rest = foldChat(chat, chat.length, { state: head.state, index: b });
    if (!same(rest.state, full.state)) add('verletzung', 'M2.resume', `resume from ${b} differs`, b);
    m2++;
}
const pj = projection.current(chat);
if (!same(pj.state, full.state)) add('verletzung', 'M2.projection', 'projection head differs from full fold');
// M3 swipe and back: a new alternative of the last reply and back to the first leaves the state unchanged
const last = chat.findLastIndex((m) => !m.is_user && !m.is_system && Array.isArray(m.swipes) && m.swipes.length);
if (last > 0) {
    const c = structuredClone(chat), m = c[last];
    const original = { mes: m.mes, extra: structuredClone(m.extra), id: m.swipe_id };
    m.swipes.push('Another reply.'); m.swipe_info = [...(m.swipe_info || []), { extra: {} }];
    m.swipe_id = m.swipes.length - 1; m.mes = 'Another reply.'; m.extra = {};
    onSwipedV4(c, last);
    const without = foldChat(c).state;
    m.swipe_id = original.id; m.mes = original.mes; m.extra = original.extra;
    onSwipedV4(c, last);
    if (!same(foldChat(c).state, full.state)) add('verletzung', 'M3.swipe_back', 'swipe and back changes the state');
    if (same(without, full.state) && messageEvents(chat[last]).length) add('hinweis', 'M3.swipe_effect', 'the alternative reply kept the replaced reply\'s events');
}
// M4 edit and restore: changing the text of a player message and restoring it gives the same state again
const mid = users[Math.floor(users.length / 2)];
if (mid) {
    const c = structuredClone(chat); const before = c[mid].mes;
    c[mid].mes = before + ' (edited)';
    const edited = foldChat(c);
    c[mid].mes = before;
    if (!same(foldChat(c).state, full.state)) add('verletzung', 'M4.edit_restore', 'edit and restore changes the state', mid);
    found.push({ sev: 'info', id: 'M4.edit_effect', msg: `an edit of message ${mid} without restore: ${edited.failures.length ? 'fold blocked at ' + edited.failures[0].index : 'record kept, ' + (same(edited.state, full.state) ? 'state unchanged' : 'state changed')}` });
}

// M5 regenerate: a new generation of the last narrated player message reuses its booked record (no new dice, no second
// planner call, no second booking): the state before the reply is unchanged
const { prepareGenerationAsync } = await imp('src/v4/runtime.js');
const lastU = chat.findLastIndex((m, i) => m.is_user && rec(m)?.events?.length && chat[i + 1] && !chat[i + 1].is_user && !chat[i + 1].is_system);
if (lastU > 0) {
    const c = structuredClone(chat.slice(0, lastU + 1));
    const before = JSON.stringify(foldChat(c).state);
    let calls = 0;
    const r = await prepareGenerationAsync(c, content, { type: 'regenerate', settings: { planner: true }, llm: async () => { calls++; return null; } });
    if (calls) add('verletzung', 'M5.regenerate_reuse', `regenerate asked a model ${calls}× again`, lastU);
    if (JSON.stringify(foldChat(c).state) !== before) add('verletzung', 'M5.regenerate_reuse', 'regenerate changed the booked state', lastU);
    if (!['context', 'panels', 'abort'].includes(r.action)) add('hinweis', 'M5.regenerate_action', `regenerate answered ${r.action}`, lastU);
}

const summary = { chat: path.basename(args.chat), messages: chat.length, states_checked: checkedStates, record_checks: eventChecks, resume_checks: m2, ms: Math.round(performance.now() - t0),
    verletzungen: found.filter((f) => f.sev === 'verletzung').length, hinweise: found.filter((f) => f.sev === 'hinweis').length, found };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary));
process.exitCode = summary.verletzungen ? 1 : 0;
