export const ROOT = process.env.AVERETH_ENGINE; if (!ROOT) { console.error('AVERETH_ENGINE muss auf avereth-engine eines Checkouts von 646f13ad zeigen.'); process.exit(2); }
export const { loadProductContent } = await import(`${ROOT}/tests/helpers.js`);
export const { Chat4 } = await import(`${ROOT}/tests/v4/harness.js`);
export const { say, GO, ALDERWATCH } = await import(`${ROOT}/tests/v4/patch8_lib.js`);
export const K = await import(`${ROOT}/src/knowledge.js`);
export const { turnContext } = await import(`${ROOT}/src/engine.js`);
export const { foldChat, rec } = await import(`${ROOT}/src/host.js`);
export const content = await loadProductContent();
export const HALL = 'loc.alderwatch.guild_hall';
export async function atHall({ register = 'Register me, please; my name is Alaric. Here are the 2 silver.', regLearn = true } = {}) {
    const g = new Chat4(content, { greeting: ALDERWATCH, planner: true, organicPlaces: true, fProgression: true });
    await g.player('Mage'); await g.player('Flame Lance + Arcane Wave');
    const ask = g.llm; g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    await say(g, 'I walk to the Guild hall.', GO(HALL, 'I walk to the Guild hall.'));
    await g.reply('He walks to the Guild hall. A clerk sits at the counter; a woodcutter leans by the door.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [
        { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null },
        { seq: 2, type: 'person.new', ref: 'p.clerk', name: null, role: 'Guild clerk', desc: ['clerk at the counter'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null },
        { seq: 3, type: 'person.new', ref: 'p.wood', name: null, role: 'woodcutter', desc: ['woodcutter by the door'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }] });
    const s = g.state(), clerk = s.scene.present.find((id) => /clerk/.test(id)), wood = s.scene.present.find((id) => /wood/.test(id));
    if (register) {
        await say(g, register, { type: 'guild.register', quote: 'Register me' }, { type: 'pay', to: clerk, amount_cp: 20, for: 'the fee', quote: 'Here are the 2 silver' });
        await g.reply('The clerk writes "Alaric" into the ledger and hands him a Guild plate.', { expected: {}, deltas: regLearn ? [{ seq: 1, type: 'learn', who: clerk, s: 'Alaric', p: 'name', o: 'Alaric', how: 'told', from: 'pc' }] : [] });
    }
    return { g, clerk, wood };
}
export const rej = (x) => x.record.events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${e.d.reason}`);
export const nameK = (s, who) => Object.fromEntries(['f.pc.name', 'f.pc.surname', 'f.pc.given_full_name'].map((f) => [f, s.knowledge[who]?.[f]?.source || null]));
