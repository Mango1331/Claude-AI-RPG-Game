// Presence lists: recipients of "Geben", trade partners, fight targets and invitations are all people of scene.present
// (or fighters of the running fight); nobody of the place who is not in the scene. Archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const panes = await mod('src/ui/model/panes.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const ti = await mod('src/trade_input.js'); const ai = await mod('src/action_input.js'); const pa = await mod('src/v4/party_actions.js');
const content = await loadContent();
let states = 0, outside = 0, cards = 0, atElsewhere = 0, nearbyNotPresent = 0, deadListed = 0, concealedEvents = 0, concealedNonPc = 0;
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    for (const m of chat) for (const e of m.extra?.avereth?.events || []) if (e.t === 'scene.concealed') { concealedEvents++; if (e.d.ids.some((x) => x !== 'pc')) concealedNonPc++; }
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        if (!s?.meta?.started || !s.entities?.pc?.sheet || chat[i].is_user) continue;
        states++;
        const present = new Set(s.scene.present), fighters = new Set(Object.keys(s.encounter?.combatants || {}));
        const ids = [...panes.inventoryModel(s, content).people.map((p) => p.id), ...ti.tradePartnerOrder(s), ...ai.availableActions(s, content).targets.map((t) => t.id), ...pa.partyControls(s, content).filter((a) => a.act === 'invite').map((a) => a.ref)];
        for (const id of ids) if (!present.has(id) && !fighters.has(id)) outside++;
        const people = peopleModel(s, content); cards += people.length;
        for (const p of people) { if (!present.has(p.id)) outside++; if (s.entities[p.id].at && s.entities[p.id].at !== s.scene.at) atElsewhere++; if (p.dead) deadListed++; }
        // people the engine places here (their own place is this one) who are not in the scene: never on a card
        nearbyNotPresent += Object.values(s.entities).filter((e) => e.kind === 'npc' && e.at === s.scene.at && !present.has(e.id) && e.status !== 'dead').length;
    }
}
console.log({ states, cards, listedButNotInScene: outside, cardsOfPeopleWhoseOwnPlaceIsElsewhere: atElsewhere, deadOnCards: deadListed, peopleOfThisPlaceNotInSceneAndNotListed: nearbyNotPresent, sceneConcealedEvents: concealedEvents, ofThoseWithSomeoneOtherThanThePc: concealedNonPc });
