import { load, scenarios, user20, root } from './lib.mjs';
const E = await load('p275');
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const SC = scenarios();
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), user20: user20().chat };
for (const [name, chat] of Object.entries(chats)) {
    const seen = new Set();
    const s = E.foldChat(chat).state;
    // every object that ever lay somewhere (final state) with the keeper of that place
    for (const o of Object.values(s.objects)) if (o.holder?.loc) {
        const keepers = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && e.at === o.holder.loc).map((e) => e.id);
        console.log(`${name}: "${o.name}" ×${o.qty ?? 1} lies at ${o.holder.loc} keepers=${JSON.stringify(keepers)} laid_by_pc=${!!o.laid_by_pc} source=${JSON.stringify(o.source?.how || o.source)}`.slice(0, 330));
    }
}
