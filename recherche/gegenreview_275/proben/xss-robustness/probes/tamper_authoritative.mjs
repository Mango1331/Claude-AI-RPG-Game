// Task 5 (the authoritative path): selections and system commands as a tampered page could send them, given straight to
// prepareGenerationAsync (src/v4/runtime.js) on real states. For each: the action the host gets, the record's action_error
// or panel, the events booked, and whether the folded state changed apart from the bookkeeping of a refused input.
import { load, scenarios, user20 } from './lib.mjs';
const L = await load();
const SC = scenarios(), U = user20();
const { prepareGenerationAsync } = L.runtime;
const { actionPrefix } = L.actionInput;
const calls = [];
const llm = async ({ purpose }) => { calls.push(purpose); throw new Error(`no model in this probe (${purpose})`); };
const core = (s) => JSON.stringify([s.entities.pc.sheet, s.scene.at, s.scene.present, s.clock, Object.values(s.objects || {}).map((o) => [o.id, o.holder, o.qty]), Object.values(s.quests || {}).map((q) => [q.id, q.status]), s.party?.members, (s.decisions || []).map((d) => [d.id, d.state]), Object.values(s.entities).map((e) => [e.id, e.sheet?.inventory, e.sheet?.coin_cp])]);
async function turn(base, n, { text, selection = null, mode = 'hud_roleplay', stale = false, textMismatch = false }) {
    const chat = structuredClone(base.slice(0, n));
    const before = L.host.foldChat(chat).state;
    const msg = { mes: text, is_user: true, is_system: false, extra: {} };
    if (selection) msg.extra.avereth_action_input = { v: 1, id: 'in-1', revision: 1, base_revision: stale ? 'deadbeef' : actionPrefix(chat), encounter: null, mode, selection, text: textMismatch ? `${text} x` : text, label: text };
    chat.push(msg);
    calls.length = 0;
    let res, threw = null;
    try { res = await prepareGenerationAsync(chat, L.content, { type: 'normal', llm }); } catch (e) { threw = e; }
    const r = L.host.rec(chat.at(-1));
    const after = L.host.foldChat(chat);
    const booked = (r?.events || []).filter((e) => !['cmd.interpreted', 'outcome.recorded', 'input.recorded', 'turn.started', 'turn.advanced'].includes(e.t)).map((e) => e.t);
    const resolutions = (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome?.resolutions?.map((x) => `${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`) || [];
    return { action: res?.action, notice: String(res?.notice || '').slice(0, 110), error: r?.action_error || null, panel: (r?.command?.panels || []).join(' / ').replace(/\s+/g, ' ').slice(0, 130), booked, resolutions, changed: core(before) !== core(after.state), failures: after.failures.length, threw: threw && String(threw.message).slice(0, 100), llm: [...calls] };
}
const rows = [];
async function scenario(label, base, n, list) {
    for (const [name, spec] of list) {
        const r = await turn(base, n, spec);
        rows.push({ label, name, ...r });
        const verdict = r.threw ? `THREW ${r.threw}` : r.changed ? `STATE CHANGED booked=[${r.booked.join(',')}] res=[${r.resolutions.join(',')}]` : 'refused, state unchanged';
        console.log(`${label} | ${name.padEnd(62)} | ${verdict.padEnd(26)} | ${r.error ? `action_error: ${r.error}` : r.panel ? `panel: ${r.panel}` : `action=${r.action} res=[${r.resolutions.join(',')}] ${r.notice}`}${r.llm.length ? ` | llm asked: ${r.llm.join(',')}` : ''}`);
    }
}
const sel = (kind, fields) => ({ id: 'sel-1', kind, ...fields });
// ---- s08_handel at 55: a market stall, Ossen (companion) and a stallholder here; 4 claws, a ration, a contract slip
{
    const base = SC.s08_handel.chat, n = 55, s = L.host.foldChat(base, n).state;
    const CLAW = 'obj.loot.bear.claw.e', other = Object.values(s.objects).find((o) => o.holder?.entity && o.holder.entity !== 'pc')?.id;
    const absent = Object.values(s.entities).find((e) => e.kind === 'npc' && !s.scene.present.includes(e.id) && e.status !== 'dead')?.id;
    console.log(`# s08_handel@55: he holds ${CLAW} x${L.mod && 4}; an object of someone else: ${other}; an absent person: ${absent}`);
    await scenario('s08@55 typed', base, n, [
        ['give claw x2 to Ossen (control: a valid selection)', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 2 }) }],
        ['give qty -1', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: -1 }) }],
        ['give qty 0', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 0 }) }],
        ['give qty 1.5', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 1.5 }) }],
        ['give qty 5 (he holds 4)', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 5 }) }],
        ['give qty "2" (a string)', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: '2' }) }],
        ['give qty 1e21', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 1e21 }) }],
        ['give an object he does not hold', { text: 'Geben', selection: sel('give', { object: other, to: 'npc.ossen' }) }],
        ['give an unknown object id', { text: 'Geben', selection: sel('give', { object: 'obj.bogus', to: 'npc.ossen' }) }],
        ['give to a person not here', { text: 'Geben', selection: sel('give', { object: CLAW, to: absent }) }],
        ['give to pc', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'pc' }) }],
        ['give to an unknown id', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.bogus' }) }],
        ['give to an object as recipient ({})', { text: 'Geben', selection: sel('give', { object: CLAW, to: { id: 'npc.ossen' } }) }],
        ['give with an extra field', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', price_cp: -500 }) }],
        ['quest.turn_in of an unknown quest', { text: 'Abgeben', selection: sel('quest.turn_in', { quest: 'quest.bogus' }) }],
        ['quest.turn_in outside a hall (active contract)', { text: 'Abgeben', selection: sel('quest.turn_in', { quest: 'quest.clear_the_old_crown_catacombs_level_1' }) }],
        ['quest.abandon of an unknown quest', { text: 'Aufgeben', selection: sel('quest.abandon', { quest: 'quest.bogus' }) }],
        ['development.accept of an unknown offer', { text: 'Annehmen', selection: sel('development.accept', { offer: 'dec.bogus' }) }],
        ['development.accept class option with a bogus replace', { text: 'Annehmen', selection: sel('development.accept', { offer: 'class.e.arcane', replace: 'passive.bogus' }) }],
        ['development.decline of an unknown offer', { text: 'Ablehnen', selection: sel('development.decline', { offer: 'dec.bogus' }) }],
        ['train minutes -5', { text: 'Lernen', selection: sel('train', { learn: 'STR', minutes: -5 }) }],
        ['train minutes 0', { text: 'Lernen', selection: sel('train', { learn: 'STR', minutes: 0 }) }],
        ['train minutes 1441', { text: 'Lernen', selection: sel('train', { learn: 'STR', minutes: 1441 }) }],
        ['train minutes 1.5', { text: 'Lernen', selection: sel('train', { learn: 'STR', minutes: 1.5 }) }],
        ['train minutes NaN (durationFields of a tampered option)', { text: 'Lernen', selection: sel('train', { learn: 'STR', minutes: NaN }) }],
        ['train until "forever"', { text: 'Lernen', selection: sel('train', { learn: 'STR', until: 'forever' }) }],
        ['train both minutes and until', { text: 'Lernen', selection: sel('train', { learn: 'STR', minutes: 60, until: 'evening' }) }],
        ['train an unknown goal', { text: 'Lernen', selection: sel('train', { learn: 'bogus_skill', minutes: 60 }) }],
        ['train with a teacher not here', { text: 'Lernen', selection: sel('train', { learn: 'STR', teacher: absent, minutes: 60 }) }],
        ['study a manual he does not hold', { text: 'Lernen', selection: sel('study', { material: 'obj.bogus', minutes: 60 }) }],
        ['go to an unknown place', { text: 'Reise', selection: sel('go', { move: 'go', to: 'loc.bogus' }) }],
        ['go to {new:"sideways"}', { text: 'Reise', selection: sel('go', { move: 'go', to: { new: 'sideways' } }) }],
        ['go with a non-boolean gate', { text: 'Reise', selection: sel('go', { move: 'go', to: 'loc.alderwatch', gate: 'yes' }) }],
        ['go with a foreign field (minutes)', { text: 'Reise', selection: sel('go', { move: 'go', to: 'loc.alderwatch', minutes: 1 }) }],
        ['use an object he does not hold', { text: 'Benutzen', selection: sel('use', { object: other }) }],
        ['an unknown kind', { text: 'x', selection: sel('teleport', { to: 'loc.alderwatch' }) }],
        ['a valid give with a stale revision', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 2 }), stale: true }],
        ['a valid give whose text differs from the stored input', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 2 }), textMismatch: true }],
        ['a valid give in an unknown mode', { text: 'Geben', selection: sel('give', { object: CLAW, to: 'npc.ossen', qty: 2 }), mode: 'hud_admin' }],
        ['a selection without an id', { text: 'Geben', selection: { kind: 'give', object: CLAW, to: 'npc.ossen' } }],
        ['a typed selection on a # command text', { text: '#drop obj.loot.bear.claw.e', selection: sel('give', { object: CLAW, to: 'npc.ossen' }) }],
    ]);
    await scenario('s08@55 system', base, n, [
        ['#drop of an unknown id', { text: '#drop obj.bogus' }],
        ['#drop of someone else\'s object', { text: `#drop ${other}` }],
        ['#drop claw 0', { text: `#drop ${CLAW} 0` }],
        ['#drop claw 5 (he holds 4)', { text: `#drop ${CLAW} 5` }],
        ['#drop claw -1', { text: `#drop ${CLAW} -1` }],
        ['#drop claw 1.5', { text: `#drop ${CLAW} 1.5` }],
        ['#drop claw 2 (control: valid)', { text: `#drop ${CLAW} 2` }],
        ['#take of an unknown id', { text: '#take obj.bogus' }],
        ['#take of an object a person holds', { text: `#take ${other}` }],
        ['#take of his own object', { text: `#take ${CLAW}` }],
        ['#use of an unknown id', { text: '#use obj.bogus' }],
        ['#use of a claw (no restorative)', { text: `#use ${CLAW}` }],
        ['#equip of an unknown id', { text: '#equip obj.bogus' }],
        ['#equip of a claw (no gear)', { text: `#equip ${CLAW}` }],
        ['#unequip of an unknown slot', { text: '#unequip bogus' }],
        ['#pay of an unknown card', { text: '#pay dec.bogus' }],
        ['#pay of the class offer (no payment card)', { text: '#pay dec.class.e' }],
        ['#assign more points than free (5 free)', { text: '#assign STR 6' }],
        ['#assign a negative amount', { text: '#assign STR -1 INT 6' }],
        ['#assign a fraction', { text: '#assign STR 1.5' }],
        ['#assign an unknown stat', { text: '#assign XXX 1' }],
        ['#assign STR 2 (control: valid)', { text: '#assign STR 2' }],
        ['#party invite of an unknown id', { text: '#party invite npc.bogus' }],
        ['#party invite of a creature id', { text: '#party invite mon.creaturedock_bear' }],
        ['#go to an unknown id', { text: '#go loc.bogus' }],
        ['#go to a land (no destination)', { text: '#go realm.valedorn_crown' }],
        ['#rest -5', { text: '#rest -5' }],
        ['#rest 99999', { text: '#rest 99999' }],
        ['two commands in one line', { text: `#drop ${CLAW} 1 #drop obj.guild_plate` }],
    ]);
}
// ---- User20 at 53: in the Dungeon; two free objects on the ground; a ready contract (no hall here)
{
    const base = U.chat, n = 53, s = L.host.foldChat(base, n).state;
    const far = Object.values(s.objects).find((o) => !o.holder?.entity && Object.values(o.holder || {})[0] !== s.scene.at && !['obj.t30.dead_lantern', 'obj.t30.rotted_leather_satchel'].includes(o.id));
    console.log(`# user20@53: an object lying elsewhere: ${far?.id} ${JSON.stringify(far?.holder)}`);
    await scenario('u20@53', base, n, [
        ['#take dead lantern (control: valid)', { text: '#take obj.t30.dead_lantern' }],
        ['#take dead lantern 2 (one lies here)', { text: '#take obj.t30.dead_lantern 2' }],
        ['#take dead lantern 0', { text: '#take obj.t30.dead_lantern 0' }],
        ['#take of an object lying in another room', { text: `#take ${far?.id}` }],
        ['quest.turn_in of the ready contract in the Dungeon (no hall)', { text: 'Abgeben', selection: sel('quest.turn_in', { quest: 'quest.clear_old_crown_catacombs_level_1' }) }],
        ['go to a room he does not know', { text: 'Reise', selection: sel('go', { move: 'go', to: 'loc.old_crown_catacombs.l2_s1' }) }],
        ['go: continue without a stored journey', { text: 'Reise', selection: sel('go', { move: 'continue' }) }],
    ]);
}
// ---- s07_kampf at 81: a running fight: every story selection and system command waits
{
    const base = SC.s07_kampf.chat, n = 81, s = L.host.foldChat(base, n).state;
    console.log(`# s07_kampf@81: encounter ${!!s.encounter}, last message user? ${base[n - 1].is_user}`);
    const n2 = base[n - 1].is_user ? n - 1 : n;
    await scenario(`s07@${n2}`, base, n2, [
        ['give in a fight', { text: 'Geben', selection: sel('give', { object: 'item.small_pouch', to: 'npc.ossen' }) }],
        ['go in a fight', { text: 'Reise', selection: sel('go', { move: 'go', to: 'loc.old_crown_catacombs' }) }],
        ['#drop in a fight', { text: '#drop obj.guild_plate' }],
        ['#assign in a fight', { text: '#assign STR 1' }],
    ]);
}
const bad = rows.filter((r) => r.threw || (r.changed && !/control/.test(r.name)));
console.log(`\ncases ${rows.length}; refused with the state unchanged ${rows.filter((r) => !r.threw && !r.changed).length}; controls that booked ${rows.filter((r) => r.changed && /control/.test(r.name)).length}; tampered cases that changed the state or threw: ${bad.length}`);
for (const r of bad) console.log('  !!', r.label, r.name, JSON.stringify({ threw: r.threw, booked: r.booked, resolutions: r.resolutions, error: r.error }));
