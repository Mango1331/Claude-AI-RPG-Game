// K1 (hidden trap's failed roll before the reply reaches its room): card and System panel for further step types than
// the product test covers (quest.turn_in, activity, go). Same harness as tests/ui/ui1_travel.test.js shortOfTheTrap.
import assert from 'node:assert/strict';
import { mod, fixture, content as loadContent } from './lib.mjs';
const { prepareGenerationAsync, processReplyAny, runExtraction } = await mod('src/v4/runtime.js');
const { rec, foldChat } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnCardHtml } = await mod('src/ui/view/turncard.js');
const { renderAll } = await import('./render.mjs');
const content = await loadContent();
const FX = fixture('tests/v4/fixtures/user20_270.json.gz');
const S3 = 'loc.old_crown_catacombs.l1_s3';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
async function scores(set, fn) { const was = { ...content.rules.checks.difficulty_scores }; Object.assign(content.rules.checks.difficulty_scores, set); try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } }
const NEVER = 1e9;
function scripted(queue) { return async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
async function playerAgain(chat, i, answers) { delete chat[i].extra.avereth; return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers)) }); }
async function replyAgain(chat, i, answers) { delete chat[i].extra.avereth; assert.ok(processReplyAny(chat, i, content, {}).extract); await runExtraction(chat, i, content, scripted(structuredClone(answers))); }
const outcomeOf = (chat, i) => rec(chat[i]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;

async function shortOfTheTrap(variant, third) {
    const run = async () => {
        const chat = upTo(50);
        if (variant === 'none') { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); }
        const answers = structuredClone(FX.answers['49']);
        if (third) { const plan = JSON.parse(answers[0].content); plan.commands[2] = third; answers[0].content = JSON.stringify(plan); chat[49].mes = chat[49].mes.replace('turn the quest in', third.quote); }
        await playerAgain(chat, 49, answers);
        chat[50].mes = 'He climbs back through the dark to part 3 of the level and stops to listen.';
        await replyAgain(chat, 50, [{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: S3, with: null }, 2: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: S3, with: null, forced_by: null }], memory: null }) }]);
        const after = foldChat(chat).state;
        const o = outcomeOf(chat, 49);
        const card = turnChanges(foldChat(chat, 49).state, after, rec(chat[49]), rec(chat[50]), content);
        const panel = String(chat[50].extra?.display_text || '').split(chat[50].mes.slice(0, 20))[0].replace(/<\/div>/g, '\n').replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
        const hud = String(chat[50].extra?.display_text || '').split(chat[50].mes.slice(-20))[1] || '';
        return { springs: (o.conditionals || []).filter((k) => k.kind === 'spring').map((k) => k.success), res: (o.resolutions || []).map((r) => `${r.seq}:${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}`), trapHidden: after.features['feat.1']?.hidden ?? null,
            items: card.items.map((i) => i.text), details: card.details, panel, hud: hud.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '), panes: renderAll(after, content) };
    };
    return variant === 'fail' ? scores({ moderate: NEVER }, run) : run();
}
const KNIFE = 'obj.t48.antler_handled_knife';
const THIRD = [
    null,
    { seq: 3, type: 'drop', object: KNIFE, qty: null, quote: 'drop the knife' },
    { seq: 3, type: 'quest.abandon', quest: QUEST, quote: 'give the contract up' },
    { seq: 3, type: 'board.read', rank: null, quote: 'read the board' },
    { seq: 3, type: 'give', object: KNIFE, qty: null, to: 'npc.counter_woman', quote: 'give the clerk the knife' },
    { seq: 3, type: 'equip', object: KNIFE, slot: null, quote: 'equip the knife' },
    { seq: 3, type: 'unequip', object: 'item.starter_arcane_staff_r2', quote: 'stow the staff' },
    { seq: 3, type: 'buy', what: 'a meal', qty: 1, max_cp: 20, any_price: false, quote: 'buy a meal for at most 2 silver' },
    { seq: 3, type: 'sell', object: KNIFE, qty: null, min_cp: null, quote: 'sell the knife' },
    { seq: 3, type: 'pay', to: 'npc.counter_woman', amount_cp: 5, for: 'a tip', quote: 'pay the clerk 5 copper' },
    { seq: 3, type: 'intent.set', goal: 'find the chartmaker', to: null, quote: 'my goal is to find the chartmaker' },
    { seq: 3, type: 'guild.promote', quote: 'ask for the promotion' },
    { seq: 3, type: 'quest.accept', quest: null, quote: 'take another contract' },
];
for (const third of THIRD) {
    const name = third?.type || 'quest.turn_in';
    let f, p, n;
    try { [f, p, n] = [await shortOfTheTrap('fail', third), await shortOfTheTrap('pass', third), await shortOfTheTrap('none', third)]; } catch (e) { console.log(`\n### ${name}: THROW ${e.message.slice(0, 200)}`); continue; }
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const paneDiff = Object.keys(f.panes).filter((k) => f.panes[k] !== p.panes[k]);
    console.log(`\n### third step ${name}: springs fail/pass/none = ${JSON.stringify([f.springs, p.springs, n.springs])}, trap hidden after fail: ${f.trapHidden}`);
    console.log('  resolutions fail:', f.res.join(' | '));
    console.log('  resolutions pass:', p.res.join(' | '));
    console.log(`  CARD  fail==pass: ${same(f.items, p.items)}  pass==none: ${same(p.items, n.items)}`);
    if (!same(f.items, p.items)) { console.log('    fail:', JSON.stringify(f.items)); console.log('    pass:', JSON.stringify(p.items)); }
    console.log(`  DETAILS fail==pass: ${same(f.details, p.details)}`, same(f.details, p.details) ? '' : `\n    fail: ${JSON.stringify(f.details)}\n    pass: ${JSON.stringify(p.details)}`);
    console.log(`  PANEL fail==pass: ${same(f.panel, p.panel)}`);
    if (!same(f.panel, p.panel)) { console.log('    fail:', JSON.stringify(f.panel)); console.log('    pass:', JSON.stringify(p.panel)); }
    console.log(`  HUD under the reply fail==pass: ${f.hud === p.hud}; panes differing: ${paneDiff.join(', ') || 'none'}`);
}
