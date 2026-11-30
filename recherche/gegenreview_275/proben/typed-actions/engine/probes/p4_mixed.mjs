// Q3/Q4: mixed mode (hud_free): the duplicate rule and what the planner can change for the types that are not host-guided
import fs from 'node:fs';
import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const SC = scenarios(root);
const HALL = JSON.parse(fs.readFileSync('probes/hall_ready.json', 'utf8'));
const BEAR = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear', CATA = 'quest.clear_the_old_crown_catacombs_level_1';
async function mixed(chat, selection, plan, text) {
    const calls = [];
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_free', selection: { id: 'sel', ...selection }, text, label: text } } });
    let r, err;
    try { r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }, { purpose: 'plan', content: JSON.stringify(plan) }], calls, { strict: false }) }); } catch (e) { err = e; }
    const record = rec(chat.at(-1));
    const res = (record?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.seq}:${e.d.type}:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}${e.d.condition ? '[' + e.d.condition + ']' : ''}`);
    const ran = (record?.events || []).find((e) => e.t === 'cmd.interpreted')?.d.commands;
    return { r, calls, err, record, res, ran };
}
const show = (label, x, chat, base) => {
    const a = foldChat(base).state, b = foldChat(chat).state;
    console.log(`${label}\n    action=${x.r?.action} calls=[${x.calls}] action_error=${x.record?.action_error || x.err?.message || '-'}\n    resolutions=${x.res.join(' | ') || '-'}\n    coin ${a.entities.pc.sheet.coin_cp}->${b.entities.pc.sheet.coin_cp}; clock ${a.clock.minute}->${b.clock.minute}`);
};
const B = { id: 'sel', decision: 'use', seqs: [1] };

console.log('=== A. typed turn-in of contract A, the text also turns in contract B (another contract)');
{
    const base = HALL, chat = structuredClone(base);
    const x = await mixed(chat, { kind: 'quest.turn_in', quest: BEAR }, { commands: [{ seq: 1, type: 'quest.turn_in', quest: BEAR, quote: 'I hand in the bear contract' }, { seq: 2, type: 'quest.turn_in', quest: CATA, quote: 'and the catacombs slip as well' }], hud_binding: B }, 'I hand in the bear contract and the catacombs slip as well.');
    show('A1 typed turn_in(BEAR) + planned turn_in(CATA):', x, chat, base);
    const y = structuredClone(base);
    const z = await mixed(y, { kind: 'quest.turn_in', quest: BEAR }, { commands: [{ seq: 1, type: 'quest.turn_in', quest: BEAR, quote: 'I hand in the bear contract' }, { seq: 2, type: 'board.read', rank: null, quote: 'then I look at the board' }], hud_binding: B }, 'I hand in the bear contract, then I look at the board.');
    show('A2 typed turn_in(BEAR) + planned board.read:', z, y, base);
    const w = structuredClone(base);
    const v = await mixed(w, { kind: 'quest.abandon', quest: CATA }, { commands: [{ seq: 1, type: 'quest.abandon', quest: CATA, quote: 'I give up the catacombs' }, { seq: 2, type: 'quest.abandon', quest: BEAR, quote: 'and the bear too' }], hud_binding: B }, 'I give up the catacombs and the bear too.');
    show('A3 typed abandon(CATA) + planned abandon(BEAR):', v, w, base);
    const u = structuredClone(base);
    const t = await mixed(u, { kind: 'quest.turn_in', quest: BEAR }, { commands: [{ seq: 1, type: 'quest.turn_in', quest: BEAR, quote: 'I hand in the bear contract' }, { seq: 2, type: 'quest.abandon', quest: CATA, quote: 'and I give up the catacombs' }], hud_binding: B }, 'I hand in the bear contract and I give up the catacombs.');
    show('A4 typed turn_in(BEAR) + planned abandon(CATA):', t, u, base);
    const p = structuredClone(base);
    const q = await mixed(p, { kind: 'board.read' }, { commands: [{ seq: 1, type: 'board.read', rank: null, quote: 'I read the board' }, { seq: 2, type: 'board.read', rank: 'Novice', quote: 'and the Novice board too' }], hud_binding: B }, 'I read the board and the Novice board too.');
    show('A5 typed board.read + planned board.read(Novice):', q, p, base);
}
console.log('\n=== B. give: what the planner can do with the bound command');
{
    const base = structuredClone(SC.s07_kampf.chat.slice(0, 75)), BONES = 'obj.loot.risen_bones.bone.f', DUST = 'obj.loot.risen_bones.dust.f';
    const held = (c, id) => foldChat(c).state.objects[id]?.holder?.entity === 'pc' ? (foldChat(c).state.objects[id].qty ?? 1) : 0;
    const go = async (label, sel, plan, text) => { const c = structuredClone(base); const x = await mixed(c, sel, plan, text); show(label, x, c, base); console.log(`    bones held ${held(base, BONES)}->${held(c, BONES)}; dust ${held(base, DUST)}->${held(c, DUST)}; ran=${JSON.stringify(x.ran)?.slice(0, 300)}`); };
    await go('B1 selection qty 1; the planner binds without qty:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'npc.ossen', quote: 'I hand Ossen a bone' }], hud_binding: B }, 'I hand Ossen a bone.');
    await go('B2 selection qty 1; the planner binds qty 3:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'npc.ossen', qty: 3, quote: 'I hand Ossen the bones' }], hud_binding: B }, 'I hand Ossen the bones.');
    await go('B3 selection without qty (single unit); the planner binds qty 1:', { kind: 'give', object: DUST, to: 'npc.ossen' }, { commands: [{ seq: 1, type: 'give', object: DUST, to: 'npc.ossen', qty: 1, quote: 'I hand Ossen the dust' }], hud_binding: B }, 'I hand Ossen the dust.');
    await go('B4 selection qty 1; bound with qty 1 and a commercial quote:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'npc.ossen', qty: 1, quote: 'pay me what it is worth' }], hud_binding: B }, 'Here, pay me what it is worth.');
    await go('B5 selection qty 1; bound + a second give of the same object:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'npc.ossen', qty: 1, quote: 'I hand Ossen a bone' }, { seq: 2, type: 'give', object: BONES, to: 'npc.ossen', qty: 2, quote: 'and the other two' }], hud_binding: B }, 'I hand Ossen a bone and the other two.');
    await go('B6 selection qty 1; bound + a give of another object:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'npc.ossen', qty: 1, quote: 'I hand Ossen a bone' }, { seq: 2, type: 'give', object: DUST, to: 'npc.ossen', qty: null, quote: 'I hand Ossen the grave dust' }], hud_binding: B }, 'I hand Ossen a bone. I hand Ossen the grave dust.');
    await go('B7 selection qty 1; bound + a drop of the same object:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'npc.ossen', qty: 1, quote: 'I hand Ossen a bone' }, { seq: 2, type: 'drop', object: BONES, qty: null, quote: 'I leave the rest on the floor' }], hud_binding: B }, 'I hand Ossen a bone. I leave the rest on the floor.');
    await go('B8 the planner binds another recipient:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'give', object: BONES, to: 'mon.old_crown_catacombs_c1_l2_e2', qty: 1, quote: 'I throw it to the thing' }], hud_binding: B }, 'I throw it to the thing.');
    await go('B9 decision conflict:', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [], hud_binding: { id: 'sel', decision: 'conflict', seqs: [] } }, 'No, I keep them.');
    await go('B10 a go before the bound give (seq 2):', { kind: 'give', object: BONES, to: 'npc.ossen', qty: 1 }, { commands: [{ seq: 1, type: 'go', to: 'loc.old_crown_catacombs.l2_s2', quote: 'I walk back to the last room' }, { seq: 2, type: 'give', object: BONES, to: 'npc.ossen', qty: 1, quote: 'and hand Ossen a bone there' }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } }, 'I walk back to the last room and hand Ossen a bone there.');
}
console.log('\n=== C. developments: an opposite answer, another offer, the alias type');
{
    const base = structuredClone(SC.s10_charakter.chat.slice(0, 83)), EVO = 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36';
    const offers = (c) => (foldChat(c).state.decisions || []).map((d) => d.id).join(',');
    const go = async (label, sel, plan, text) => { const c = structuredClone(base); const x = await mixed(c, sel, plan, text); show(label, x, c, base); console.log(`    offers ${offers(base)} -> ${offers(c)}; evolution=${foldChat(c).state.entities.pc.sheet.evolution?.id || '-'} skills=${Object.keys(foldChat(c).state.entities.pc.sheet.skills).join(',')}`); };
    await go('C1 typed accept(EVO) + planned decline(EVO) after it:', { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.accept', offer: EVO, replace: null, quote: 'I accept' }, { seq: 2, type: 'development.decline', offer: EVO, quote: 'no, I let it go' }], hud_binding: B }, 'I accept. No, I let it go.');
    await go('C2 planned decline(EVO) BEFORE the bound accept(EVO):', { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.decline', offer: EVO, quote: 'no, I let it go' }, { seq: 2, type: 'development.accept', offer: EVO, replace: null, quote: 'I accept' }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } }, 'No, I let it go. I accept.');
    await go('C3 typed accept(EVO) + planned accept of the class option:', { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.accept', offer: EVO, replace: null, quote: 'I accept' }, { seq: 2, type: 'development.accept', offer: 'class.e.arcane', replace: null, quote: 'and I take the Spellweaver path' }], hud_binding: B }, 'I accept, and I take the Spellweaver path.');
    await go('C4 typed accept(EVO) + planned passive.accept(EVO) (alias type):', { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.accept', offer: EVO, replace: null, quote: 'I accept' }, { seq: 2, type: 'passive.accept', offer: EVO, replace: null, quote: 'yes, I make it mine' }], hud_binding: B }, 'I accept. Yes, I make it mine.');
    await go('C5 typed accept(EVO); the planner binds it with offer null:', { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.accept', offer: null, replace: null, quote: 'I accept' }], hud_binding: B }, 'I accept.');
    await go('C6 typed decline of the class choice + the planner accepts an option:', { kind: 'development.decline', offer: 'dec.class.e' }, { commands: [{ seq: 1, type: 'development.decline', offer: 'dec.class.e', quote: 'later' }, { seq: 2, type: 'development.accept', offer: 'class.e.arcane', replace: null, quote: 'I take the Spellweaver path' }], hud_binding: B }, 'Later. I take the Spellweaver path.');
}
