// Probe 19: after a failed hidden roll whose room the reply did not reach (the trap is still hidden): do the player's
// own read commands (#log, #audit, #journal, #quests, #status, #map) or the stored display tell the stop or the trap?
import { engine, rootOf, U20, scripted, scores, NEVER, say, sys, reply, ex, panelLines, card, summary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const S3 = 'loc.old_crown_catacombs.l1_s3', HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.clear_old_crown_catacombs_level_1';
const chat = structuredClone(U20.chat.slice(0, 49));
await scores(E.content, { moderate: NEVER }, async () => {
    await say(E, chat, 'I go to the guild hall, rest an hour there and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' },
        { seq: 2, type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'rest an hour there' }, { seq: 3, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]);
    await reply(E, chat, 'He climbs back to part 3 of the level and stops to listen.', ex({ 1: false }, [S3]));
});
const u = chat.length - 2;
const s = E.foldChat(chat).state;
show('state', { at: s.scene.at, trapHidden: s.features['feat.1'].hidden, res: summary(E, chat, u).resolutions });
show('display_text of the reply (what the chat shows)', String(chat[u + 1].extra.display_text).replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, '').split('\n').filter(Boolean).slice(0, 12));
show('stored raw panel of the reply (record)', String(E.rec(chat[u + 1]).panel).split('\n').filter((l) => /UNDERSTOOD|walk|stop|trap|danger/i.test(l)));
const LEAK = /walk stopped|swept ring|feat\.1|hidden danger|part 2|catches him|trap/i;
for (const cmd of ['#log', '#audit', '#journal', '#quests', '#status', '#map', '#log 5', '#audit 3']) {
    const c = structuredClone(chat);
    const r = await sys(E, c, cmd);
    const text = (r.panels || []).join('\n');
    const hits = text.split('\n').filter((l) => LEAK.test(l));
    show(`${cmd}: ${r.action}`, { lines: text.split('\n').length, leaks: hits.map((l) => l.slice(0, 260)) });
}
