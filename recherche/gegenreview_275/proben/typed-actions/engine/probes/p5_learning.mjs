// Q5 (study/train): duration rules, growth granted in a typed turn (withGrowth), the Forge call, never a system action,
// "until" over midnight
import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { itemTraits } = await import(`${root}/src/v4/items.js`);
const { humanSheet } = await import(`${root}/src/npcgen.js`);
const { npcTemplate } = await import(`${root}/src/content.js`);
const { growthModel, LEARN_DURATIONS, durationFields } = await import(`${root}/src/ui/model/growth.js`);
const { inventoryModel } = await import(`${root}/src/ui/model/panes.js`);
const SC = scenarios(root);
const CHAR = SC.s10_charakter.chat;
function withPrimerAndTeacher() {
    const chat = structuredClone(CHAR.slice(0, 83)), s = foldChat(chat).state, r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
    const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
    r.events.splice(-1, 0,
        { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } },
        { t: 'entity.created', d: { entity: { id: 'npc.mira', kind: 'npc', name: 'Mira', descriptors: ['hedge mage'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'hedge_mage', sheet: humanSheet(npcTemplate(content, 2, 'hedge_mage'), { class: 'mage' }, content) } } },
        { t: 'scene.entered', d: { id: 'npc.mira', band: 'SHORT', cover: 'none' } },
        { t: 'service.granted', d: { service: 'training', what: 'lessons', by: 'npc.mira', at: s.scene.at, turn: s.turn } });
    return chat;
}
const push = (chat, selection, { text = 'Aktion', mode = 'hud_roleplay' } = {}) => chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
const run = async (chat, answers = [], type = 'normal') => { const calls = []; let r, err; try { r = await prepareGenerationAsync(chat, content, { type, llm: scripted(structuredClone(answers), calls, { strict: false }) }); } catch (e) { err = e; } return { r, calls, err }; };
const evs = (chat) => rec(chat.at(-1))?.events || [];
const brief = (chat) => evs(chat).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map((e) => e.t === 'time.advanced' ? `time+${e.d.minutes}` : e.t === 'growth.progress' ? `progress+${e.d.lp}=${e.d.total}/${e.d.need}` : e.t === 'cmd.resolved' ? `resolved:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}` : e.t).join(', ');
const reply = (chat) => chat.push({ mes: 'He works.', is_user: false, is_system: false, extra: {} });

console.log('=== A. the duration rules of the check');
{
    const s = foldChat(withPrimerAndTeacher()).state;
    const v = (sel) => { const r = ai.validateActionSelection({ id: 'x', ...sel }, s, content); return r.ok ? 'ok' : r.reason; };
    for (const sel of [{ kind: 'study', material: 'obj.primer' }, { kind: 'study', material: 'obj.primer', minutes: 0 }, { kind: 'study', material: 'obj.primer', minutes: 1441 }, { kind: 'study', material: 'obj.primer', minutes: 60.5 }, { kind: 'study', material: 'obj.primer', minutes: '60' },
        { kind: 'study', material: 'obj.primer', until: 'done' }, { kind: 'study', material: 'obj.primer', until: 'evening', minutes: 60 }, { kind: 'study', material: 'obj.primer', until: 'evening' }, { kind: 'study', material: 'obj.primer', minutes: 1440 },
        { kind: 'study', minutes: 60 }, { kind: 'train', minutes: 60 }, { kind: 'train', learn: 'mage.flame_lance', minutes: 60, teacher: 'npc.mira' }, { kind: 'train', learn: 'bolt', minutes: 60, teacher: 'npc.mira' }, { kind: 'train', learn: 'bolt', minutes: 60 },
        { kind: 'study', material: 'obj.primer', minutes: 60, teacher: 'npc.mira' }, { kind: 'train', learn: 'STR', minutes: 60, material: 'obj.primer' }, { kind: 'study', learn: 'ward', material: 'obj.primer', minutes: 60 }, { kind: 'train', learn: 'nonsense', minutes: 60 }])
        console.log('  ', JSON.stringify(sel), '=>', v(sel));
}
console.log('\n=== B. a goal completed in a typed turn: withGrowth grants the Skill; the Forge is asked');
{
    const chat = withPrimerAndTeacher();
    push(chat, { kind: 'study', material: 'obj.primer', minutes: 60 }, { text: 'Lernen: Primer of the Bolt (1 Stunde)' });
    const t1 = await run(chat);
    console.log(' first hour: action', t1.r?.action, 'calls', t1.calls, '|', brief(chat));
    const goal = Object.values(foldChat(chat).state.growth.goals)[0];
    console.log(' goal', goal.id, goal.status, `${goal.lp}/${goal.need}`, JSON.stringify(goal.source).slice(0, 120));
    reply(chat);
    // the engine's own progress up to 95 (a test precondition, as tests/v4 inject it)
    rec(chat.at(-2)).events.push({ t: 'growth.progress', d: { goal: goal.id, lp: 95 - goal.lp, total: 95, need: goal.need } });
    const base = structuredClone(chat);
    console.log(' goal before the last hour:', JSON.stringify(Object.values(foldChat(base).state.growth.goals).map((g) => [g.id, g.lp, g.status])));
    // (1) typed, the Forge answers
    const a = structuredClone(base);
    push(a, { kind: 'study', material: 'obj.primer', minutes: 60 }, { text: 'Lernen: Primer of the Bolt (1 Stunde)' });
    const forgeAnswer = (messages) => { const drafts = JSON.parse(messages.at(-1).content.match(/\{[\s\S]*\}/)?.[0] || '{}').drafts || []; return JSON.stringify({ skills: drafts.map((d) => ({ key: d.key, name: 'Cinder Dart', flavor: 'A thread of heat leaves his fingers.' })) }); };
    const ta = await run(a, [{ purpose: 'forge', content: forgeAnswer }]);
    console.log(' typed last hour (Forge answers): action', ta.r?.action, 'calls', ta.calls, 'err', ta.err?.message || rec(a.at(-1))?.action_error || '-', '|', brief(a));
    const sa = foldChat(a).state;
    console.log('   skills now', Object.keys(sa.entities.pc.sheet.skills).join(','), 'goals', JSON.stringify(Object.values(sa.growth.goals).map((g) => [g.id, g.lp, g.status])), 'learned', JSON.stringify(evs(a).findLast((e) => e.t === 'outcome.recorded')?.d.outcome.learned)?.slice(0, 260));
    // (2) planned with the same Forge answer
    const b = structuredClone(base);
    b.push({ mes: 'I study the primer for an hour.', is_user: true, is_system: false, extra: {} });
    const tb = await run(b, [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'study', what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: 'obj.primer', quote: 'I study the primer for an hour.' }] }) }, { purpose: 'forge', content: forgeAnswer }]);
    const strip = (c) => JSON.stringify(evs(c).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map((e) => { const d = structuredClone(e.d); if (e.t === 'cmd.resolved') delete d.quote; if (e.t === 'outcome.recorded') { for (const x of d.outcome?.resolutions || []) delete x.quote; } return [e.t, d]; }));
    console.log(' planned last hour: calls', tb.calls, '| typed vs planned:', strip(a) === strip(b) ? 'EQUAL' : 'DIFFER');
    // (3) typed, the Forge fails: the fallback name, the Skill is still granted?
    const c = structuredClone(base);
    push(c, { kind: 'study', material: 'obj.primer', minutes: 60 }, { text: 'Lernen' });
    const tc = await run(c, []);
    console.log(' typed last hour (Forge unavailable): action', tc.r?.action, 'calls', tc.calls, 'err', tc.err?.message || rec(c.at(-1))?.action_error || '-', '|', brief(c));
    console.log('   skills now', Object.keys(foldChat(c).state.entities.pc.sheet.skills).join(','), 'forge meta', JSON.stringify(rec(c.at(-1)).forge)?.slice(0, 300));
    // (4) regenerate of the typed completion: no second grant, no new Forge call
    const again = await run(a, [], 'regenerate');
    console.log(' regenerate of (1): action', again.r?.action, 'calls', again.calls, 'skills', Object.keys(foldChat(a).state.entities.pc.sheet.skills).length);
}
console.log('\n=== C. never a system action: #study / #train / #use of a manual or stone');
{
    for (const text of ['#study obj.primer 60', '#train STR 60', '#use obj.primer', '#use obj.reward.enct36.monold_crown_catacombs_c1_l2_e2.1', '#learn bolt']) {
        const chat = withPrimerAndTeacher();
        chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
        const t = await run(chat);
        console.log('  ', text, '=> action', t.r?.action, 'calls', t.calls, 'events', evs(chat).map((e) => e.t).join(',') || '-', '|', JSON.stringify(t.r?.panels || t.r?.notice || '').slice(0, 200));
    }
}
console.log('\n=== D. "Bis zum Abend" (until evening) by the hour of the day; what the pane shows');
{
    console.log('  durations offered:', JSON.stringify(LEARN_DURATIONS));
    for (const [name, n] of [['s01_stadt', 15], ['s01_stadt', 67], ['s10_charakter', 83]]) {
        const base = structuredClone(SC[name].chat.slice(0, n)), s = foldChat(base).state;
        const hhmm = (m) => `${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
        const sel = { kind: 'train', learn: 'mage.flame_lance', ...durationFields('until:evening') };
        const v = ai.validateActionSelection({ id: 'x', ...sel }, s, content);
        const a = structuredClone(base);
        push(a, sel, { text: 'Lernen: Flame Lance (Bis zum Abend)' });
        const t = await run(a);
        const after = foldChat(a).state;
        console.log(`  ${name}@${n} now ${hhmm(s.clock.minute)} (day ${Math.floor(s.clock.minute / 1440) + 1}): check ${v.ok ? 'ok' : v.reason}; preview line: ${String(v.preview?.line).slice(0, 110)}`);
        console.log(`     booked: ${brief(a).slice(0, 300)}`);
        console.log(`     after: ${hhmm(after.clock.minute)} (day ${Math.floor(after.clock.minute / 1440) + 1}); HP ${s.entities.pc.sheet.hp}->${after.entities.pc.sheet.hp} MP ${s.entities.pc.sheet.mp}->${after.entities.pc.sheet.mp} STA ${s.entities.pc.sheet.sta}->${after.entities.pc.sheet.sta}`);
    }
}
