// User22 Gegenreview · R2 / GPT-277-01: Namensquellen über den echten V4-Extraktionspfad (runExtraction → world.js →
// delta.js/knowledge.js). Aufruf: node probe_r2_namensquellen.mjs <engine-root>   (z. B. .277 27bd6846, .278 49fb38a6)
// Keine Provideranfrage: Planner- und Extractor-Antworten sind feste Mock-Antworten.
const E = process.argv[2];
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { Chat4 } = await import(E + '/tests/v4/harness.js');
const { say, GO, ALDERWATCH } = await import(E + '/tests/v4/patch8_lib.js');
const { knows, pcNamesKnown } = await import(E + '/src/knowledge.js');
const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';

async function atHall() {
    const g = new Chat4(content, { greeting: ALDERWATCH, planner: true, organicPlaces: true, fProgression: true });
    await g.player('Mage'); await g.player('Flame Lance + Arcane Wave');
    const ask = g.llm; g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    await say(g, 'I walk to the Guild hall.', GO(HALL, 'I walk to the Guild hall.'));
    await g.reply('He walks to the Guild hall. A clerk sits at the counter; a woodcutter leans by the door.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [
        { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null },
        { seq: 2, type: 'person.new', ref: 'p.clerk', name: null, role: 'Guild clerk', desc: ['clerk at the counter'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null },
        { seq: 3, type: 'person.new', ref: 'p.wood', name: null, role: 'woodcutter', desc: ['woodcutter by the door'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }] });
    const s = g.state(), clerk = s.scene.present.find((id) => /clerk/.test(id)), wood = s.scene.present.find((id) => /wood/.test(id));
    // Registrierung mit Gebühr: der Schreiber erfährt den Namen aus Alarics eigenen Worten (Formular), Alaric erhält die Gildenplakette
    await say(g, 'Register me, please; my name is Alaric. Here are the 2 silver.', { type: 'guild.register', quote: 'Register me' }, { type: 'pay', to: clerk, amount_cp: 20, for: 'the fee', quote: 'Here are the 2 silver' });
    await g.reply('The clerk writes "Alaric" into the ledger and hands him a Guild plate.', { expected: {}, deltas: [
        { seq: 1, type: 'learn', who: clerk, s: 'Alaric', p: 'name', o: 'Alaric', how: 'told', from: 'pc' }] });
    return { g, clerk, wood };
}
const cases = [
    { id: 'A_dokument_from_objekt', why: 'Extractor-Regel extract-5.27: Lesen mit from = gelesenes Ding (Gildenplakette)',
      prose: 'The woodcutter squints at the Guild plate on his chest and reads the name aloud.', item: (c) => ({ who: c.wood, from: 'obj.guild_plate', how: 'witnessed' }), expect: true },
    { id: 'B_dokument_ohne_from', why: 'Lesen ohne from, Antwort nennt die Gildenplakette',
      prose: 'The woodcutter squints at the Guild plate on his chest and reads the name aloud.', item: (c) => ({ who: c.wood, from: null, how: 'witnessed' }), expect: true },
    { id: 'C_plakette_nur_erwaehnt', why: 'Plakette nur beiläufig erwähnt, niemand liest: GPT-277-01-Leck?',
      prose: 'His Guild plate catches the lamplight. "Alaric, is it?" the woodcutter says.', item: (c) => ({ who: c.wood, from: null, how: 'witnessed' }), expect: false },
    { id: 'D_kenner_anwesend_schweigt', why: 'Schreiber kennt den Namen und ist anwesend, sagt ihn aber nicht: GPT-277-01-Leck?',
      prose: '"Alaric, is it?" the woodcutter says, guessing.', item: (c) => ({ who: c.wood, from: null, how: 'witnessed' }), expect: false },
    { id: 'E_kenner_sagt_es', why: 'Schreiber nennt den Namen hörbar (from = Schreiber, told)',
      prose: '"This is Alaric," the clerk tells the woodcutter.', item: (c) => ({ who: c.wood, from: c.clerk, how: 'told' }), expect: true },
    { id: 'F_eigene_worte', why: 'Alaric stellt sich vor (Spielereingabe enthält den Namen)', input: 'I nod to the woodcutter. "I am Alaric."',
      prose: 'The woodcutter nods back.', item: (c) => ({ who: c.wood, from: 'pc', how: 'told' }), expect: true },
    { id: 'G_selbstbezug_from_gleich_who', why: 'from = who (Extractor setzt den Lernenden als Quelle)',
      prose: '"Alaric," the woodcutter repeats.', item: (c) => ({ who: c.wood, from: c.wood, how: 'told' }), expect: false },
];
const out = [];
for (const k of cases) {
    const { g, clerk, wood } = await atHall();
    const c = { clerk, wood };
    const input = k.input || 'I wait by the counter.';
    await say(g, input, { type: 'other', what: 'wait', quote: input });
    const item = { seq: 1, type: 'learn', s: 'Alaric', p: 'name', o: 'Alaric', ...k.item(c) };
    const x = await g.reply(k.prose, { expected: {}, deltas: [item] });
    const s = g.state();
    const learned = knows(s, wood, 'f.pc.name');
    const rej = x.record.events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${e.d.reason}`);
    out.push({ case: k.id, why: k.why, expected_learned: k.expect, learned, ok: learned === k.expect, source: learned ? s.knowledge[wood]['f.pc.name'].source : null, rejected: rej, plate_held: !!Object.values(s.objects).find((o) => o.holder?.entity === 'pc' && /plate/i.test(o.name || '')) });
}
console.log(JSON.stringify(out, null, 1));
