// Throwaway read-only verification for the UI-3 audit. Reads the engine at ROOT; writes nothing there.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.argv[2];
const imp = (rel) => import(pathToFileURL(path.join(ROOT, rel)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { emptyState, applyEvent } = await imp('src/state.js');
const { startCampaign, playerTurn } = await imp('src/engine.js');
const { foldChat } = await imp('src/host.js');
const { tradePartners, localOffers } = await imp('src/trade_input.js');
const { nativeAction } = await imp('src/v4/native_actions.js');
const { untilMinutes, COMMAND_TYPES } = await imp('src/v4/commands.js');
const { pauseSafety } = await imp('src/v4/pulse.js');
const { runCommands } = await imp('src/commands.js');
const { availableActions, validateActionSelection } = await imp('src/action_input.js');
const { formatClock } = await imp('src/util.js');

const content = await loadProductContent();
const log = (k, v) => console.log(`\n== ${k}\n${typeof v === 'string' ? v : JSON.stringify(v, null, 1)}`);

// 1. a fresh V4-C ruleset-2 campaign in story mode
function campaign() {
    const s = emptyState();
    for (const e of startCampaign(content, { runtime: 'v4', ruleset: 2, planner: true, seed: 7 })) applyEvent(s, e);
    return s;
}
let s = campaign();
log('mode after start', { mode: s.mode, step: s.creation.step, clock: formatClock(s.clock.minute) });

// creation by free text
let r = playerTurn(s, content, 'Mage', { msg: 1 });
log('creation step1 "Mage"', { outcome: r.outcome, panel: r.command.panels[0].split('\n').slice(0, 2) });
s = r.state;
const pool = content.classes.get(s.creation.class).skill_pool.map((id) => content.skills.get(id).name);
r = playerTurn(s, content, `${pool[0]} + ${pool[1]}`, { msg: 2 });
log('creation step2', { outcome: r.outcome?.kind, mode: r.state.mode, events: r.events.map((e) => e.t) });
s = r.state;
r = playerTurn(campaign(), content, 'I pick the first one', { msg: 1 });
log('creation invalid free text', { outcome: r.outcome });
log('HUD selection during creation', validateActionSelection({ id: 'x', kind: 'quest.accept', quest: 'q' }, campaign(), content));

// 2. #rest forms
for (const t of ['#rest until morning', '#rest dawn', '#rest 8h', '#rest 1500', '#sleep 8h', '#equip nothing']) {
    const n = nativeAction(s, content, t, 3);
    log(`nativeAction ${t}`, n ? { panel: n.command?.panels?.[0] ?? null, events: n.events.map((e) => e.t) } : null);
}
log('untilMinutes', { now: formatClock(s.clock.minute), morning: untilMinutes(content, s, 'morning'), dawn: untilMinutes(content, s, 'dawn'), night: untilMinutes(content, s, 'night') });
log('pauseSafety here', { at: s.scene.at, place: s.places?.[s.scene.at]?.name, safety: pauseSafety(s, content) });

// 3. # commands that only native_actions knows, when they reach runCommands (e.g. mode combat)
log('runCommands #equip', runCommands(s, content, '#equip sword').panels);
log('runCommands #go', runCommands(s, content, '#go loc.x').panels);
log('runCommands #party', runCommands(s, content, '#party').panels);
log('runCommands #assign (no points)', runCommands(s, content, '#assign INT 1').panels);

// 4. trade partner order: real fixture, then with a companion who arrived first
const f = JSON.parse(gunzipSync(readFileSync(path.join(ROOT, 'tests/v4/fixtures/user08_205_trade.json.gz'))));
const fx = foldChat(f.chat).state;
const describe = (st) => tradePartners(st).map((id) => ({ id, name: st.entities[id].name, member: !!st.party?.members?.[id], offers: localOffers(st, id).length }));
log('fixture present', fx.scene.present);
log('fixture tradePartners', describe(fx));
const withCompanion = structuredClone(fx);
withCompanion.entities['npc.companion'] = { id: 'npc.companion', kind: 'npc', name: 'Companion', status: 'alive', at: withCompanion.scene.at, descriptors: [] };
// as world.js arrive does: reset to ['pc'], the travelling party first, then whoever the reply shows there
withCompanion.scene.present = ['pc', 'npc.companion', ...fx.scene.present.filter((id) => id !== 'pc')];
withCompanion.party = { members: { 'npc.companion': { who: 'npc.companion', mode: 'follow' } }, agreements: {}, claims: {} };
log('companion-first tradePartners (first = <select> default)', describe(withCompanion));

// 5. HUD action menu out of combat
log('availableActions (story)', availableActions(s, content));

// 6. handler names vs. vocabulary
const vocab = JSON.parse(readFileSync(path.join(ROOT, 'content/commands.json'), 'utf8')).commands.map((c) => c.type);
log('vocab types', vocab);
log('handlers not in vocab', COMMAND_TYPES.filter((t) => !vocab.includes(t)));
log('vocab not in handlers', vocab.filter((t) => !COMMAND_TYPES.includes(t)));
