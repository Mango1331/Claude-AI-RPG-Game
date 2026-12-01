// "Ich nehme den Heiltrank und trinke ihn" in EINER Nachricht (take + use eines Dings, das er noch nicht hält):
// Der bedingte Pfad (world.js, conditionals kind 'use') verbraucht das Ding, bucht aber keine Wirkung.
// Gegenprobe: derselbe Trank im nächsten Zug getrunken (direkter use-Pfad).
import { mod } from './_engine.mjs';
const { loadProductContent } = await mod('tests/helpers.js');
const { campaign, say, outcomeOf } = await mod('tests/v4/patch8_lib.js');
const { rec } = await mod('src/host.js');
const { applyEvent } = await mod('src/state.js');
const content = await loadProductContent();
const hurt = (g) => { // Alaric verwundet: von Hand ein resource.changed in den letzten Datensatz mit Ereignissen (einziger Eingriff)
    const r = g.chat.map((m) => rec(m)).filter((x) => x?.events).at(-1); r.events.push({ t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 20, why: 'Probe: verwundet' } });
};
const hp = (g) => g.state().entities.pc.sheet.hp;
const POTION = { seq: 1, type: 'object.new', name: 'Healing Potion', kind: 'item', effect: 'heal', qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, teaches: null };

for (const variant of ['eine Nachricht (nehmen + trinken)', 'zwei Nachrichten (nehmen, dann trinken)']) {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    hurt(g);
    console.log(`\n== ${variant} | HP vorher ${hp(g)}`);
    if (variant.startsWith('eine')) {
        await say(g, '*I take the healing potion from the shelf and drink it*',
            { type: 'take', object: { new: 'Healing Potion' }, qty: null, quote: 'I take the healing potion from the shelf' },
            { type: 'use', object: { new: 'Healing Potion' }, qty: null, quote: 'drink it' });
        console.log('Zeilen an den Erzähler:', outcomeOf(g).actions.map((a) => a.slice(0, 150)).join(' || '));
        await g.reply('He takes the healing potion from the shelf, pulls the cork and drinks it down.', { expected: { 1: { taken: true } }, deltas: [POTION] });
    } else {
        await say(g, '*I take the healing potion from the shelf*', { type: 'take', object: { new: 'Healing Potion' }, qty: null, quote: 'I take the healing potion from the shelf' });
        await g.reply('He takes the healing potion from the shelf.', { expected: { 1: { taken: true } }, deltas: [POTION] });
        const o = Object.values(g.state().objects).find((x) => /Healing Potion/.test(x.name));
        await say(g, '*I drink the healing potion*', { type: 'use', object: o.id, qty: null, quote: 'I drink the healing potion' });
        console.log('Zeile an den Erzähler:', outcomeOf(g).actions[0]?.slice(0, 200));
        await g.reply('He drinks it down.', { expected: {}, deltas: [] });
    }
    const ev = g.chat.slice(-2).flatMap((m) => rec(m).events || []);
    console.log('Ereignisse:', ev.filter((e) => /^(object\.|resource\.|cmd\.)/.test(e.t)).map((e) => e.t + ' ' + JSON.stringify(e.d).slice(0, 150)).join('\n   '));
    const o = Object.values(g.state().objects).find((x) => /Healing Potion/.test(x.name));
    console.log('Trank danach:', JSON.stringify({ holder: o?.holder, qty: o?.qty, profile: o?.profile?.kind, amount: o?.profile?.amount }), '| HP danach', hp(g));
}
