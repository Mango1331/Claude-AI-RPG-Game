// Probe 1: U20@48 (inside the catacombs, ready contract 90 cp, hidden trap feat.1 in l1_s2 on the way out).
// Free text "leave the dungeon, go to the hall and turn the contract in" with a scripted plan, per travel outcome.
import { engine, rootOf, P275, P270, U20, scripted, scores, NEVER, say, reply, ex, panelLines, card, summary, replySummary, show } from './lib.mjs';
const root = rootOf(process.argv[2]);
const E = await engine(root);
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge', HALL2 = 'loc.crownheart.guild_hall';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const base = () => structuredClone(U20.chat.slice(0, 49));
const TEXT = 'I leave the dungeon, go to the guild hall and turn the contract in.';
const plan2 = [{ seq: 1, type: 'go', to: HALL, quote: 'I leave the dungeon, go to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }];
const plan3 = [{ seq: 1, type: 'go', to: CATA, quote: 'I leave the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'go to the guild hall' }, { seq: 3, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }];
const only = process.argv[3] || null;
async function run(label, { plan, fail = false, extraction, prose = 'He walks.' }) {
    if (only && !label.startsWith(only)) return;
    const body = async () => {
        const chat = base();
        const before = E.foldChat(chat).state;
        await say(E, chat, TEXT, plan);
        const u = chat.length - 1;
        const ps = summary(E, chat, u);
        const midCoin = E.foldChat(chat).state.entities.pc.sheet.coin_cp;
        const rr = await reply(E, chat, prose, extraction);
        const a = chat.length - 1;
        const s = E.foldChat(chat).state;
        const out = {
            player: ps,
            coin: [before.entities.pc.sheet.coin_cp, midCoin, s.entities.pc.sheet.coin_cp],
            at: s.scene.at, quest: s.quests[QUEST].status, slip: s.objects['obj.slip.clear_old_crown_catacombs_level_1']?.holder,
            hp: [before.entities.pc.sheet.hp, s.entities.pc.sheet.hp], minutes: s.clock.minute - before.clock.minute,
            trap: [s.features['feat.1'].hidden, s.features['feat.1'].status],
            reply: replySummary(E, chat, a), panel: panelLines(chat, a), card: card(E, chat, u, a),
            failures: E.foldChat(chat).failures.length, extractionResult: rr.res,
        };
        show(`${label}`, out);
        return out;
    };
    return fail ? scores(E.content, { moderate: NEVER }, body) : body();
}
console.log('ENGINE', root);
await run('T1 plan2 pass, arrives HALL', { plan: plan2, extraction: ex({ 1: true }, [HALL]) });
await run('T2 plan2 pass, stops at the gate CATA (arrived:false + arrive CATA)', { plan: plan2, extraction: ex({ 1: false }, [CATA]) });
await run('T3 plan2 pass, no arrival', { plan: plan2, extraction: ex({ 1: false }, []) });
await run('T4 plan2 pass, stops in the town, not the hall', { plan: plan2, extraction: ex({ 1: false }, [TOWN]) });
await run('T4b plan2 pass, reply claims another hall (Crownheart)', { plan: plan2, extraction: ex({ 1: false }, [HALL2]) });
await run('T4c plan2 pass, stops at part 3 (before the trap room)', { plan: plan2, extraction: ex({ 1: false }, [S3]) });
await run('T4d plan2 pass, stops at part 1 (beyond the trap room)', { plan: plan2, extraction: ex({ 1: false }, [S1]) });
await run('T5 plan2 FAIL, reply tells arrival at HALL', { plan: plan2, fail: true, extraction: ex({ 1: true }, [HALL]) });
await run('T6 plan2 FAIL, reply reaches S3 only', { plan: plan2, fail: true, extraction: ex({ 1: false }, [S3]) });
await run('T7 plan2 FAIL, reply reaches S2', { plan: plan2, fail: true, extraction: ex({ 1: false }, [S2]) });
await run('T7b plan2 FAIL, no arrival', { plan: plan2, fail: true, extraction: ex({ 1: false }, []) });
await run('T8 plan3 pass, arrives CATA then HALL', { plan: plan3, extraction: ex({ 1: true, 2: true }, [CATA, HALL]) });
await run('T9 plan3 pass, arrives CATA only', { plan: plan3, extraction: ex({ 1: true, 2: false }, [CATA]) });
await run('T10 plan3 FAIL, reply tells CATA and HALL', { plan: plan3, fail: true, extraction: ex({ 1: true, 2: true }, [CATA, HALL]) });
await run('T11 plan3 FAIL, reply reaches S2 only', { plan: plan3, fail: true, extraction: ex({ 1: false, 2: false }, [S2]) });
