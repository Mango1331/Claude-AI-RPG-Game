// Beute von Personen: Welchen Rang und welche Qualität bekommt ein erbeutetes Ausrüstungsstück?
// loot.js nimmt den Rang des Trägers (Level), nicht den des Stücks, und setzt die Qualität auf "common".
import { mod } from './_engine.mjs';
const { loadProductContent } = await mod('tests/helpers.js');
const { ensureCampaign, foldChat } = await mod('src/host.js');
const { applyEvent } = await mod('src/state.js');
const { materialise } = await mod('src/engine.js');
const { Dice } = await mod('src/rng.js');
const { lootEvents } = await mod('src/v4/loot.js');
const { rankRefusal } = await mod('src/v4/items.js');
const content = await loadProductContent();
const chat = [{ mes: 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Redmarch, Veyrhold`', is_user: false, is_system: false, extra: {} }];
ensureCampaign(chat, content, { seed: 7, runtime: 'v4' });
for (const level of [3, 16]) {
    const s = structuredClone(foldChat(chat).state);
    const id = 'npc.sellsword';
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'npc', name: 'Harl', template: 'adventurer', class: 'warrior', level, descriptors: ['sellsword'], status: 'alive' } } });
    materialise(s, content, Dice.from(s), (e) => applyEvent(s, e), id);
    const sh = s.entities[id].sheet;
    console.log(`\nLevel ${level}: Blatt-Ausrüstung`, JSON.stringify(sh.equipment), '| generated.rank', sh.generated?.rank);
    applyEvent(s, { t: 'entity.status', d: { id, status: 'dead' } });
    const enc = { id: 'enc.t1', combatants: { pc: { id: 'pc', side: 'pc', current: { hp: 10 } }, [id]: { id, side: 'hostile', current: { defeated: true } } }, participation: { pc: { from: 0, qualified: true } }, defeated: [id] };
    const r = lootEvents(s, content, enc);
    for (const e of r.events.filter((x) => x.t === 'object.created')) {
        const o = e.d.object;
        console.log('  Beute:', o.name, '| rank', o.rank, '| profile', JSON.stringify(o.profile));
        console.log('  F-Alaric (Level 5) darf führen?', rankRefusal(content, 5, o.profile) || 'ja');
    }
}
