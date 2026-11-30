// Probe 13c: journey.continue from inside the Dungeon against the existing way check (dungeonGo): a KNOWN bar on the
// only way out (an active, not hidden obstacle on the way part 2 → part 1), and a hidden trap. .270 and .275.
import { engine, rootOf, U20, scripted, scores, NEVER, ALWAYS, say, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
function world(kind) {
    const chat = structuredClone(U20.chat.slice(0, 49));
    // no first trap (so both builds stand in part 4 with the same world); a goal "reach the Guild hall" as a GO sets it
    const r30 = chat[30].extra.avereth; r30.events = r30.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1'));
    const s = E.foldChat(chat).state;
    const ev = E.rec(chat[48]).events;
    ev.push({ t: 'intent.set', d: { intent: { id: 'intent.9', goal: "reach Adventurers' Guild hall, Alderwatch", place: HALL, status: 'active', since: { turn: s.turn, minute: s.clock.minute }, updated: { turn: s.turn, minute: s.clock.minute }, quote: 'I go to the guild hall', why: 'he set off for it' } } });
    if (kind === 'trap') ev.push({ t: 'feature.set', d: { feature: { id: 'feat.9', at: S1, name: 'loose flagstone', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test' } } });
    if (kind === 'bar') {
        const link = Object.values(s.links).find((l) => [l.a, l.b].includes(S1) && [l.a, l.b].includes(S2));
        ev.push({ t: 'feature.set', d: { feature: { id: 'feat.8', at: S2, name: 'dropped portcullis', kind: 'obstacle', hidden: false, status: 'active', trigger: null, stat: 'STR', difficulty: 'hard', harm: null, on: null, since: { turn: 21, minute: 800 }, found: { turn: 21, minute: 800 }, history: [], by: 'test' } } });
        ev.push({ t: 'link.set', d: { link: { ...link, feature: 'feat.8' } } });
    }
    return chat;
}
const st = (chat) => { const f = E.foldChat(chat), s = f.state; return { at: s.scene.at, hp: s.entities.pc.sheet.hp, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, feat9: s.features['feat.9'] ? [s.features['feat.9'].hidden, s.features['feat.9'].status] : null, failures: f.failures.length }; };
for (const kind of ['trap', 'bar']) {
    for (const [name, text, plan] of [
        ['GO', 'I go on to the guild hall and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go on to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]],
        ['journey.continue', 'I continue on my way and turn the contract in.', [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]],
    ]) {
        await scores(E.content, { hard: NEVER }, async () => {
            const chat = world(kind);
            const before = st(chat);
            if (before.failures) { show(`${kind} / ${name}`, { foldFailures: E.foldChat(chat).failures }); return; }
            await say(E, chat, text, plan);
            const u = chat.length - 1, o = outcomeOf(E, chat, u);
            const ps = summary(E, chat, u);
            if (!o) { show(`${kind} / ${name}`, { player: ps }); return; }
            await reply(E, chat, 'He climbs out through the first gallery and walks back to Alderwatch, into the Guild hall, and lays the slip on the counter.', ex({ 1: true, 2: { handled_by: null } }, [HALL]));
            show(`${kind} / ${name}`, { res: ps.resolutions, gos: ps.gos, cond: ps.conditionals, line1: (o.actions || [])[0]?.slice(0, 170), before, after: st(chat), reply: replySummary(E, chat, u + 1).booked.map((x) => x.split(':')[0]), rejected: replySummary(E, chat, u + 1).rejected, panel: panelLines(chat, u + 1) });
        });
    }
}
