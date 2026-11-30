// (b) constructed states for what the archive lacks, each compared with what .270 showed for the very same state
// (.270's own HUD and #npc, from the private copy engine270).
import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { mod, fixture, content as loadContent, R } from './lib.mjs';
const m270 = (p) => import(pathToFileURL(path.join(R, 'agents/secrecy-cards/engine270', p)).href);
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const panes = await mod('src/ui/model/panes.js');
const hub = await mod('src/ui/view/hub.js');
const { statusModel } = await mod('src/ui/model/status.js');
const ai = await mod('src/action_input.js');
const ti = await mod('src/trade_input.js');
const pa = await mod('src/v4/party_actions.js');
const party = await mod('src/party.js');
const hud270 = await m270('src/hud.js');
const cmd270 = await m270('src/commands.js');
const pa270 = await m270('src/v4/party_actions.js');
const ai270 = await m270('src/action_input.js');
const h270 = await m270('tests/helpers.js');
const content = await loadContent();
const content270 = await h270.loadProductContent();
const SC = fixture('tests/ui/fixtures/scenarios.json.gz').scenarios;
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const present270 = (s) => hud270.worldRows(s, content270).find(([k]) => k === 'Present')?.[1];
const card = (s, id) => { const p = peopleModel(s, content).find((x) => x.id === id); return p ? `${p.label} | role=${p.role} | band=${p.band} | awareness=${p.awareness} | hostile=${p.hostile} | actions=${Object.entries(p.actions).filter(([, v]) => v).map(([k]) => k).join(',')}` : '(no card)'; };
const H = (t) => console.log(`\n===== ${t}`);

// ---------- A: a stranger whose true name the engine holds (known_name null: a company leader the story brings in)
{
    H('A  engine-named stranger made present (leader of another company; name set by the engine, known_name null)');
    const s = structuredClone(foldChat(SC.s06_dungeon.chat).state);
    s.entities['npc.party_millward_blades'] = { id: 'npc.party_millward_blades', kind: 'npc', name: 'Rook Tallow', known_name: null, descriptors: ['rook tallow', 'leader of the Millward Blades', 'adventurer'], traits: 'leads the Millward Blades (3 strong), a Guild-registered company', status: 'alive', location: s.scene.location, created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'engine', party: 'party.millward_blades' }, card: {}, template: 'adventurer', party: 'party.millward_blades' };
    s.scene.present.push('npc.party_millward_blades'); s.scene.positions['npc.party_millward_blades'] = { band: 'MEDIUM', cover: 'none' };
    console.log('.275 card :', card(s, 'npc.party_millward_blades'));
    console.log('.270 HUD  :', present270(s));
    const s2 = structuredClone(s); s2.entities['npc.party_millward_blades'].known_name = '';
    console.log('known_name "" (name not yet said): .275 card :', card(s2, 'npc.party_millward_blades'));
}
// ---------- B: an occupation the hero has not learned (a fact marked secret; in v4 no path writes the mark)
{
    H('B  occupation fact with visibility secret on a present person');
    const s = structuredClone(foldChat(SC.s08_handel.chat).state);
    const id = 'npc.npcstallholder';
    for (const f of Object.values(s.facts)) if (f.s === id && f.p === 'occupation') f.until = { turn: 1, minute: 1 };
    s.facts['f.zz.occ'] = { id: 'f.zz.occ', s: id, p: 'occupation', o: 'fence for the Crows', visibility: 'secret', since: { turn: 1, minute: 1 }, until: null, importance: 0.5, hard: false, source: { kind: 'narration', msg: 1 } };
    console.log('.275 card :', card(s, id));
    console.log('.270 HUD  :', present270(s));
    console.log('.270 #npc :', cmd270.runCommands(s, content270, '#npc stallholder').panels?.join(' / ').replace(/\n/g, ' | '));
}
// ---------- C: someone concealed from the hero (scene.concealed holds a creature; only the V3 report writes that)
{
    H('C  a creature in scene.concealed (present, unseen)');
    const s = structuredClone(foldChat(SC.s01_stadt.chat, 19).state);
    const foe = s.scene.present.find((x) => s.entities[x]?.kind === 'creature');
    s.scene.concealed = [foe];
    console.log('concealed:', foe);
    console.log('.275 card :', card(s, foe));
    console.log('.275 fight targets:', ai.availableActions(s, content).targets.map((t) => t.label).join(', '));
    console.log('.270 fight targets:', ai270.availableActions(s, content270).targets.map((t) => t.label).join(', '));
    console.log('.270 HUD  :', present270(s));
}
// ---------- D: a foe in a fight: the distance on the card against the fight's (archived state, nothing constructed)
{
    H('D  foe in a running fight (archived User20 state after message 20)');
    const s = foldChat(fixture('tests/v4/fixtures/user20_270.json.gz').chat, 21).state;
    for (const id of Object.keys(s.encounter.combatants).filter((x) => x !== 'pc')) console.log('.275 card :', card(s, id), '| fight band:', s.encounter.combatants[id].current.band, '| scene band:', s.scene.positions[id]?.band);
    console.log('.270 combat HUD:', strip(hud270.renderHud(s, content270, 'open')).slice(0, 330));
    console.log('.275 Anwesende pane text:', strip(hub.presentHtml(panes.presentModel(s, content), peopleModel(s, content))).slice(0, 330));
}
// ---------- E: dead hero
{
    H('E  dead hero (s07_kampf at 25, PC marked dead as the product test does)');
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25));
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } });
    const s = foldChat(chat).state;
    for (const p of peopleModel(s, content)) console.log('.275 card :', card(s, p.id));
    console.log('partyControls:', JSON.stringify(pa.partyControls(s, content)), 'tactics:', JSON.stringify(party.membersOf(s).map((m) => pa.tacticOptions(s, m.who, content))));
    console.log('party pane lines:', JSON.stringify(party.partyView(s, content, false)).slice(0, 300));
    const inv = panes.inventoryModel(s, content); console.log('inventory actions with a dead PC:', JSON.stringify(inv.groups.flatMap((g) => g.items).slice(0, 3).map((i) => ({ n: i.name, useAs: i.useAs, drop: i.drop, give: i.give, equippable: i.equippable }))), 'recipients:', inv.people.length);
    console.log('status bar dead flag:', statusModel(s, content).dead);
}
// ---------- F: attitude >= 20 of a bystander adds them to the companion's "Person schützen" list (.270 the same)
{
    H('F  attitude and the tactic options (party pane)');
    const s = structuredClone(foldChat(SC.s07_kampf.chat, 25).state);
    const who = Object.keys(s.party.members)[0];
    const other = s.scene.present.find((x) => x !== 'pc' && x !== who && s.entities[x]?.kind === 'npc');
    const lab = (list) => list.filter((o) => o.kind === 'protect').map((o) => o.label).join(' ; ');
    console.log('.275 before:', lab(pa.tacticOptions(s, who, content)));
    console.log('.270 before:', lab(pa270.tacticOptions(s, who, content270)));
    s.relations[`rel.${other}.attitude.pc`] = { id: `rel.${other}.attitude.pc`, a: other, type: 'attitude', b: 'pc', value: 25, since: { turn: 1, minute: 1 }, history: [] };
    console.log('.275 with attitude 25:', lab(pa.tacticOptions(s, who, content)));
    console.log('.270 with attitude 25:', lab(pa270.tacticOptions(s, who, content270)));
}
// ---------- G: a claim still due (party pane's pay button) and what it tells
{
    H('G  a claim still due');
    const s = structuredClone(foldChat(SC.s08_handel.chat, 47).state);
    const k = Object.keys(s.party.claims)[0]; s.party.claims[k].paid = 0;
    console.log('.275 controls:', JSON.stringify(pa.partyControls(s, content).filter((a) => a.act === 'pay')));
    console.log('.270 controls:', JSON.stringify(pa270.partyControls(s).filter((a) => a.act === 'pay')));
}
