import { engine, rootOf, U20, scores, NEVER, ALWAYS, say, reply, ex, show } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const S2 = 'loc.old_crown_catacombs.l1_s2', HALL = 'loc.alderwatch.guild_hall';
const chat = structuredClone(U20.chat.slice(0, 49));
await scores(E.content, { moderate: NEVER }, async () => {
    await say(E, chat, 'I go to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }]);
    await reply(E, chat, 'In the second gallery a plate clicks and he is burned.', ex({ 1: false }, [S2]));
});
// the planner's request for the next message: capture the prompt
let prompt = null;
chat.push({ mes: 'I continue on my way.', is_user: true, is_system: false, extra: {} });
await E.prepareGenerationAsync(chat, E.content, { type: 'normal', llm: async (req) => { prompt = req; return JSON.stringify({ commands: [] }); } });
const text = JSON.stringify(prompt.messages || prompt).replace(/\\n/g, '\n');
show('JOURNEY lines of the planner prompt', text.split('\n').filter((l) => /JOURNEY READY|GOALS|journey\.continue|continue/i.test(l)).map((l) => l.slice(0, 400)));
