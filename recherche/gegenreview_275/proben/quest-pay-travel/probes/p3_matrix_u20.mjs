// Probe 3: every kind of later step behind a GO out of the catacombs (U20@48), for the trap variants none/pass/fail and
// the replies "reaches the hall", "stops at part 3 (before the trap room)" and "reaches the stop/gate".
// Looks for: bookings without presence, steps lost silently, panel/card contradictions, fail-vs-pass differences while
// the trap is still hidden.
import { engine, rootOf, U20, scripted, scores, NEVER, say, reply, ex, panelLines, card, summary, replySummary } from './lib.mjs';
const root = rootOf(process.argv[2]);
const E = await engine(root);
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const KNIFE = 'obj.t48.antler_handled_knife';
const GO = { seq: 1, type: 'go', to: HALL, quote: 'I leave the dungeon and go to the guild hall' };
const STEPS = {
    'quest.turn_in': { type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' },
    'board.read': { type: 'board.read', rank: null, quote: 'read the board' },
    'quest.accept': { type: 'quest.accept', quest: 'quest.cull_the_millpond_snapping_turtles', quote: 'take the turtle contract' },
    'quest.abandon': { type: 'quest.abandon', quest: QUEST, quote: 'give the contract up' },
    give: { type: 'give', object: KNIFE, qty: null, to: { new: 'the clerk' }, quote: 'give the knife to the clerk' },
    drop: { type: 'drop', object: KNIFE, qty: null, quote: 'drop the knife' },
    'buy(max)': { type: 'buy', what: 'a mug of ale', from: null, qty: 1, max_cp: 5, any_price: false, price_evidence: { basis: 'total', quote: '5 copper', currency_quote: null }, quote: 'buy a mug of ale for at most 5 copper' },
    'buy(no max)': { type: 'buy', what: 'a mug of ale', from: null, qty: null, max_cp: null, any_price: false, price_evidence: null, quote: 'buy a mug of ale' },
    sell: { type: 'sell', object: KNIFE, qty: null, to: null, min_cp: null, price_evidence: null, quote: 'sell the knife' },
    pay: { type: 'pay', to: { new: 'the clerk' }, amount_cp: 10, for: 'the debt', money: { quote: '10 copper', currency_quote: null }, recipient_quote: 'the clerk', quote: 'pay the clerk the 10 copper I owe her' },
    'activity(rest)': { type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: 'rest for an hour' },
    'intent.set': { type: 'intent.set', goal: 'reach Crownheart', to: 'loc.crownheart', quote: 'I plan to go to Crownheart afterwards' },
    'go(2nd)': { type: 'go', to: 'loc.alderwatch.verge', quote: 'walk on to the verge' },
};
const TEXT = (q) => `I leave the dungeon and go to the guild hall and ${q}.`;
const VARIANTS = ['none', 'pass', 'fail'];
const REPLIES = { hall: ex({ 1: true }, [HALL]), s3: ex({ 1: false }, [S3]), s2: ex({ 1: false }, [S2]) };
const onlyStep = process.argv[3] || null;
const rows = [];
for (const [name, step] of Object.entries(STEPS)) {
    if (onlyStep && name !== onlyStep) continue;
    for (const variant of VARIANTS) for (const [rname, extraction] of Object.entries(REPLIES)) {
        const body = async () => {
            const chat = structuredClone(U20.chat.slice(0, 49));
            if (variant === 'none') { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); }
            const before = E.foldChat(chat).state;
            const plan = [GO, { seq: 2, ...step }];
            const extr = structuredClone(extraction);
            if (step.type === 'buy') extr.expected[2] = { priced: false, taken_anyway: false };
            if (step.type === 'sell') extr.expected[2] = { sold: false, price_cp: null };
            if (step.type === 'activity') extr.expected[2] = { minutes: 0, done: false };
            if (step.type === 'go') extr.expected[2] = { arrived: false };
            if (['quest.turn_in', 'quest.accept'].includes(step.type)) extr.expected[2] = { handled_by: null };
            let r0; try { r0 = await say(E, chat, TEXT(step.quote), plan); } catch (e) { rows.push({ name, variant, rname, error: e.message }); return; }
            const u = chat.length - 1;
            const ps = summary(E, chat, u);
            const mid = E.foldChat(chat).state;
            const o = E.rec(chat[u])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
            // drop the keys the engine did not ask for
            for (const k of Object.keys(extr.expected)) if (!(o?.expected_keys || {})[k]) delete extr.expected[k];
            if (r0.action !== 'context') { rows.push({ name, variant, rname, prepare: r0.action, notice: r0.notice, player: ps }); return; }
            let rr; try { rr = await reply(E, chat, 'He walks.', extr); } catch (e) { rows.push({ name, variant, rname, error: 'reply: ' + e.message, player: ps }); return; }
            const a = chat.length - 1;
            const s = E.foldChat(chat).state;
            rows.push({ name, variant, rname, player: ps, res2: ps.resolutions[1], playerBooked: ps.booked,
                coin: [before.entities.pc.sheet.coin_cp, mid.entities.pc.sheet.coin_cp, s.entities.pc.sheet.coin_cp], at: s.scene.at,
                quest: s.quests[QUEST].status, turtles: s.quests['quest.cull_the_millpond_snapping_turtles'].status, knife: JSON.stringify(s.objects[KNIFE]?.holder), knifeMid: JSON.stringify(mid.objects[KNIFE]?.holder),
                intents: Object.values(s.intents || {}).map((i) => `${i.goal}:${i.status}`), minutes: s.clock.minute - before.clock.minute,
                trapHidden: s.features['feat.1']?.hidden ?? null,
                replyBooked: replySummary(E, chat, a).booked.map((x) => x.split(':')[0] + (/cmd\./.test(x) ? ':' + x.split(':').slice(1).join(':').slice(0, 40) : '')), rejected: replySummary(E, chat, a).rejected, system: replySummary(E, chat, a).system,
                panel: panelLines(chat, a), card: card(E, chat, u, a)?.items, decisions: (s.decisions || []).map((d) => `${d.id}:${d.kind}`), status: E.rec(chat[a]).extraction?.status, failures: E.foldChat(chat).failures.length });
        };
        if (variant === 'fail') await scores(E.content, { moderate: NEVER }, body); else await body();
    }
}
import fs from 'node:fs';
fs.writeFileSync(`out_p3_${process.argv[2] || '275'}.json`, JSON.stringify(rows, null, 1));
for (const r of rows) {
    console.log(`\n## ${r.name} | trap=${r.variant} | reply=${r.rname}${r.error ? ` ERROR ${r.error}` : ''}${r.prepare ? ` PREPARE=${r.prepare} ${r.notice}` : ''}`);
    if (r.error || r.prepare) { if (r.player) console.log('   ', JSON.stringify(r.player)); continue; }
    console.log(`   res: ${r.player.resolutions.join(' | ')}   cond: ${r.player.conditionals.join(' ; ')}`);
    if (r.playerBooked.length) console.log(`   PLAYER-TURN BOOKED: ${r.playerBooked.join(' ; ')}`);
    console.log(`   after: at=${r.at.replace('loc.old_crown_catacombs', 'CATA').replace('loc.alderwatch', 'ALD')} coin=${r.coin.join('/')} quest=${r.quest} turtles=${r.turtles} knife=${r.knifeMid}->${r.knife} intents=${r.intents.join(',')} min=${r.minutes} trapHidden=${r.trapHidden} dec=${r.decisions.join(',')}`);
    console.log(`   reply: ${r.replyBooked.join(' ; ')} | rejected: ${r.rejected.join(',')} | system: ${r.system.join(' / ').slice(0, 200)}`);
    console.log(`   PANEL: ${r.panel.map((l) => l.slice(0, 150)).join(' ¦ ')}`);
    console.log(`   CARD:  ${(r.card || []).join(' ¦ ')}`);
}
