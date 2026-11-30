// which archived prefixes show which hub situation (to pick fixtures for the click probes)
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ENGINE, SC, U20 } from './harness/lib.mjs';

const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const { foldChat } = await imp('src/host.js');
const { loadContentPack } = await imp('src/content.js');
const fs = await import('node:fs');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', name), 'utf8')));
const { questsModel, presentModel, inventoryModel, paymentsModel, boardHere } = await imp('src/ui/model/panes.js');
const { growthModel } = await imp('src/ui/model/growth.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const { tradePartners } = await imp('src/trade_input.js');
const { dungeonOf } = await imp('src/v4/dungeon.js');
const { travelOptions } = await imp('src/v4/travel_options.js');

const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: U20 };
const seen = {};
const note = (key, where) => { (seen[key] ||= []).push(where); };
for (const [name, chat] of Object.entries(chats)) {
    for (let n = 1; n <= chat.length; n++) {
        // only prefixes that end with a reply or a panel (a player can act there)
        const s = foldChat(chat, n).state, w = `${name}@${n}`;
        if (!s.meta?.started) continue;
        if (s.mode === 'creation') { note('creation', w); continue; }
        if (!s.entities?.pc?.sheet) continue;
        if (s.entities.pc.status === 'dead') note('dead', w);
        if (s.encounter) note('fight', w);
        if (s.pending_combat?.length) note('pending_combat', w);
        if (paymentsModel(s, content).length) note('payment', w);
        const g = growthModel(s, content);
        if (g.free) note('free_points', w);
        if (g.offers.some((o) => o.kind === 'passive')) note('offer_passive', w);
        if (g.offers.some((o) => o.kind === 'skill')) note('offer_skill', w);
        if (g.offers.some((o) => o.kind === 'class')) note('offer_class', w);
        if (g.offers.some((o) => o.replace)) note('offer_replace', w);
        if (g.learning.manuals.length) note('manual', w);
        if (g.learning.teachers.length) note('teacher', w);
        const q = questsModel(s, content);
        if (q.some((x) => x.turnIn?.ok)) note('turnin_ready', w);
        if (q.some((x) => x.abandon)) note('abandonable', w);
        if (q.some((x) => x.hall)) note('to_hall', w);
        if (boardHere(s)) note('board', w);
        const p = presentModel(s, content);
        if (p.ground.some((o) => o.take)) note('ground_take', w);
        if (p.features.some((f) => f.kind === 'obstacle' && f.status === 'active')) note('obstacle', w);
        if (p.features.length) note('feature', w);
        const inv = inventoryModel(s, content);
        if (inv.groups.some((gr) => gr.items.some((i) => i.useAs === 'system'))) note('use_system', w);
        if (inv.groups.some((gr) => gr.items.some((i) => i.useAs === 'turn'))) note('use_turn', w);
        if (inv.groups.some((gr) => gr.items.some((i) => i.quest && i.drop))) note('drop_quest_item', w);
        if (inv.groups.some((gr) => gr.items.some((i) => i.give))) note('give', w);
        if (inv.groups.some((gr) => gr.items.some((i) => i.equippable))) note('equippable', w);
        if (inv.worn.length) note('worn', w);
        const people = peopleModel(s, content);
        if (people.some((x) => x.actions.invite)) note('invite', w);
        if (people.some((x) => x.actions.attack)) note('attackable', w);
        if (people.some((x) => x.actions.talk)) note('talk', w);
        if (tradePartners(s).length) note('trade', w);
        if (Object.values(s.party?.members || {}).some((m) => m.mode !== 'left')) note('party', w);
        if (s.scene?.at && dungeonOf(s, s.scene.at)) note('dungeon', w);
        const t = travelOptions(s, content);
        if (t.options.length >= 10) note('travel_search', w);
        if (t.options.some((o) => o.disabled)) note('travel_disabled', w);
    }
}
for (const [k, v] of Object.entries(seen)) console.log(`${k.padEnd(18)} ${v.length}  ${v.slice(0, 6).join(' ')}${v.length > 6 ? ` … ${v.at(-1)}` : ''}`);
