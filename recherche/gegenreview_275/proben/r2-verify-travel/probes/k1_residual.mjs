// K1 residual (d9-traps F5 = secrecy-cards F3 = quest-pay-travel F7): with the reply ending in part 3, short of the trap
// room, is a FAILED hidden roll distinguishable from a PASSED one on the card, its details, the System panel and the
// state? User20 M49 with its archived plan (go part 3, go hall, step 3 varied); the trap feat.1 lies in part 2.
// run: ENGINE=<root> node probes/k1_residual.mjs
import { U20, content, foldChat, rec, prepareGenerationAsync, processReplyAny, runExtraction, turnChanges, BUILD } from './lib.mjs';
const S3 = 'loc.old_crown_catacombs.l1_s3', QUEST = 'quest.clear_old_crown_catacombs_level_1', KNIFE = 'obj.t48.antler_handled_knife';
const scripted = (queue) => async ({ purpose }) => { const n = queue.shift(); if (n?.purpose !== purpose) throw new Error(`unexpected ${purpose}`); return n.content; };
async function scores(set, fn) { const was = { ...content.rules.checks.difficulty_scores }; Object.assign(content.rules.checks.difficulty_scores, set); try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } }
const panel = (msg) => { const dt = String(msg.extra?.display_text || ''); const head = msg.mes ? dt.split(msg.mes.slice(0, 20))[0] : dt; return head.replace(/<\/div>/g, '\n').replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').split('\n').map((l) => l.trim()).filter(Boolean); };
async function run(roll, third) {
    const go = async () => {
        const chat = structuredClone(U20.chat.slice(0, 51));
        const answers = structuredClone(U20.answers['49']);
        if (third) { const p = JSON.parse(answers[0].content); p.commands[2] = third; answers[0].content = JSON.stringify(p); chat[49].mes = chat[49].mes.replace('turn the quest in', third.quote); }
        delete chat[49].extra.avereth;
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(answers) });
        chat[50].mes = 'He climbs back through the dark to part 3 of the level and stops to listen.';
        delete chat[50].extra.avereth; delete chat[50].extra.display_text;
        const pr = processReplyAny(chat, 50, content, {});
        if (pr.extract) await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: S3, with: null }, 2: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: S3, with: null, forced_by: null }], memory: null }) }]));
        const s = foldChat(chat).state;
        const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
        const card = turnChanges ? turnChanges(foldChat(chat, 49).state, s, rec(chat[49]), rec(chat[50]), content) : { items: [], details: [] };
        const digest = { at: s.scene.at, trap: `${s.features['feat.1'].hidden ? 'hidden' : 'found'}/${s.features['feat.1'].status}`, knifeHolder: s.objects?.[KNIFE]?.holder ?? s.objects?.[KNIFE]?.at ?? null,
            intents: Object.values(s.intents || {}).map((i) => `${i.goal}:${i.status}`), coin: s.entities.pc.sheet.coin ?? s.entities.pc.coin ?? null, quest: s.quests[QUEST]?.status };
        return { spring: (o.conditionals || []).filter((k) => k.kind === 'spring').map((k) => k.success)[0], res: (o.resolutions || []).map((r) => `${r.seq}:${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}`).join(' '),
            items: card.items.map((i) => i.text), details: card.details, panel: panel(chat[50]), digest };
    };
    return roll === 'fail' ? scores({ moderate: 1e9 }, go) : scores({ moderate: 0.0001 }, go);
}
const ONLY = process.env.ONLY;
const THIRD0 = [null,
    { seq: 3, type: 'drop', object: KNIFE, qty: null, quote: 'drop the knife' },
    { seq: 3, type: 'intent.set', goal: 'find the chartmaker', to: null, quote: 'my goal is to find the chartmaker' },
    { seq: 3, type: 'go', to: 'loc.alderwatch.verge', quote: 'then go out to the verge' },
    { seq: 3, type: 'guild.promote', quote: 'ask for the promotion' },
    { seq: 3, type: 'equip', object: KNIFE, slot: null, quote: 'equip the knife' },
    { seq: 3, type: 'buy', what: 'a meal', qty: 1, max_cp: 20, any_price: false, quote: 'buy a meal for at most 2 silver' },
];
console.log(`=== build ${BUILD}`);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const THIRD = ONLY ? THIRD0.filter((t) => (t?.type || 'turn_in') === ONLY) : THIRD0;
for (const third of THIRD) {
    const name = third?.type || 'quest.turn_in (archived plan)';
    let f, p; try { f = await run('fail', third); p = await run('pass', third); } catch (e) { console.log(`### ${name}: THROW ${e.message.slice(0, 160)}`); continue; }
    const eq = { card: same(f.items, p.items), details: same(f.details, p.details), panel: same(f.panel, p.panel), state: same(f.digest, p.digest) };
    console.log(`### step 3 = ${name}: roll fail/pass=${f.spring}/${p.spring}; trap after fail: ${f.digest.trap}; equal ${JSON.stringify(eq)}`);
    console.log(`   res fail: ${f.res}\n   res pass: ${p.res}`);
    if (!eq.card) console.log(`   card fail: ${JSON.stringify(f.items)}\n   card pass: ${JSON.stringify(p.items)}`);
    if (!eq.details) console.log(`   details fail: ${JSON.stringify(f.details).slice(0, 300)}\n   details pass: ${JSON.stringify(p.details).slice(0, 300)}`);
    if (!eq.panel) console.log(`   panel fail: ${JSON.stringify(f.panel).slice(0, 400)}\n   panel pass: ${JSON.stringify(p.panel).slice(0, 400)}`);
    if (!eq.state) console.log(`   state fail: ${JSON.stringify(f.digest)}\n   state pass: ${JSON.stringify(p.digest)}`);
}
