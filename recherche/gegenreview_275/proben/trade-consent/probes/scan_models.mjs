// Every reply state of the 11 fixture campaigns: the partner order is a permutation with companions last; the labels of
// the party controls and of the people cards never read null/undefined; the card actions agree with the handlers' gates.
import { load, scenarios, user20, root } from './lib.mjs';
const E = await load('p275');
const pa = await import(`${root('p275')}/src/v4/party_actions.js`);
const people = await import(`${root('p275')}/src/ui/model/people.js`);
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const SC = scenarios();
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), user20: user20().chat };
const stat = { states: 0, withPartners: 0, firstChanged: 0, companionFirst270: 0, companionFirst275: 0, badLabel: 0, thrown: 0, giveToHostile: 0, tradeCardNotPartner: 0, inviteMember: 0, payCards: 0, unnamedInvite: 0 };
const examples = [];
for (const [name, chat] of Object.entries(chats)) for (let i = 1; i <= chat.length; i++) {
    const s = E.foldChat(chat, i).state;
    if (!s.scene?.at || !s.entities.pc?.sheet) continue;
    stat.states++;
    try {
        const ids = E.ti.tradePartners(s), order = E.ti.tradePartnerOrder(s);
        if (JSON.stringify([...ids].sort()) !== JSON.stringify([...order].sort())) throw new Error('not a permutation');
        const member = (id) => s.party?.members?.[id] && s.party.members[id].mode !== 'left';
        if (ids.length) {
            stat.withPartners++;
            if (ids[0] !== order[0]) stat.firstChanged++;
            if (member(ids[0]) && ids.some((x) => !member(x))) stat.companionFirst270++;
            if (member(order[0]) && order.some((x) => !member(x))) stat.companionFirst275++;
            const firstNon = order.findIndex(member); if (firstNon >= 0 && order.slice(firstNon).some((x) => !member(x))) throw new Error('a companion before someone else');
        }
        const labels = [...pa.partyControls(s, E.content).map((a) => a.label), ...(s.scene.present ? people.peopleModel(s, E.content).map((p) => p.label) : [])];
        if (labels.some((l) => /\bnull\b|\bundefined\b/.test(l))) { stat.badLabel++; examples.push(`${name}@${i} ${labels.filter((l) => /null|undefined/.test(l))}`); }
        for (const p of people.peopleModel(s, E.content)) {
            if (p.actions.give && p.hostile) stat.giveToHostile++;
            if (p.actions.trade && !ids.includes(p.id)) stat.tradeCardNotPartner++;
            if (p.actions.invite && member(p.id)) stat.inviteMember++;
            if (p.actions.invite && !s.entities[p.id].name) stat.unnamedInvite++;
        }
        stat.payCards += panes.paymentsModel(s, E.content).length;
    } catch (e) { stat.thrown++; examples.push(`${name}@${i} THROW ${e.message}`); }
}
console.log(stat); console.log(examples.slice(0, 10));
