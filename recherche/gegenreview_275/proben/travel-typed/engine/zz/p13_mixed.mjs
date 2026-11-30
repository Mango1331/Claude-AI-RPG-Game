// Q3: mixed mode (hud_free): scripted planner answers; what is executed?
import { content, u20, chatOf, foldChat, rec, runTyped, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const HALL = 'loc.alderwatch.guild_hall', CATA = 'loc.old_crown_catacombs', S3 = 'loc.old_crown_catacombs.l1_s3', TOWN = 'loc.alderwatch', QUEST = 'quest.clear_old_crown_catacombs_level_1';
const show = (name, chat, calls) => {
    const r = last(chat), o = outcome(chat);
    if (!o) { console.log(`${name}\n    -> NOT EXECUTED: ${r?.action_error || (r?.interp?.failed ? 'planner failed: ' + r.interp.error : JSON.stringify(r?.command?.panels || null))} | events=${r?.events?.length || 0} | calls=${calls}`); return; }
    const cmds = r.events.find((e) => e.t === 'cmd.interpreted').d.commands;
    console.log(`${name}\n    -> EXECUTED commands=${JSON.stringify(cmds)}\n       resolutions=${JSON.stringify(o.resolutions.map((x) => [x.seq, x.type, x.status, x.reason || '']))} gos=${JSON.stringify(o.auth.gos.map((g) => ({ seq: g.seq, to: g.to || g.newName || g.journey, way_in: g.way_in, enter_gate: g.enter?.gate, manner: g.manner, stop: g.stop })))} | calls=${calls}`);
};
async function mixed(name, base, option, { stealth = false, text, plan }) {
    const chat = structuredClone(base);
    const sel = selectionOf(option, stealth ? { stealth: true } : {});
    sel.id = 'sel';
    const calls = [];
    const answers = (Array.isArray(plan) ? plan : [plan]).map((p) => ({ purpose: 'plan', content: JSON.stringify(p) }));
    await runTyped(chat, sel, { text, mode: 'hud_free', answers, calls });
    show(name, chat, calls);
    return chat;
}
const bind = (seqs = [1], decision = 'use') => ({ id: 'sel', decision, seqs });
// ---- inside the Dungeon (User20 M48): "Hinaus und weiter: Guild hall"
const inside = u20(48);
const tIn = travelOptions(foldChat(inside).state, content);
const out = tIn.options.find((o) => o.to === HALL), exit = tIn.options.find((o) => o.to === CATA), down = tIn.options.find((o) => o.key === 'go:new:down');
console.log('=== inside (U20 M48), choice:', out.label);
await mixed('A  bound GO to another destination (town instead of the hall)', inside, out, { text: 'I head home.', plan: { commands: [{ seq: 1, type: 'go', to: TOWN }], hud_binding: bind() } });
await mixed('B  bound GO with host fields set by the planner (gateFirst, within, manner)', inside, out, { text: 'I head home.', plan: { commands: [{ seq: 1, type: 'go', to: HALL, gateFirst: true, within: null, manner: { kind: 'stealth', scope: 'action' } }], hud_binding: bind() } });
await mixed('D  stealth chosen (destination); planner writes manner scope action', inside, out, { stealth: true, text: 'I sneak home.', plan: { commands: [{ seq: 1, type: 'go', to: HALL, manner: { kind: 'stealth', scope: 'action' } }], hud_binding: bind() } });
await mixed('E1 travel dropped: no command, decision use, seqs []', inside, out, { text: 'I head home.', plan: { commands: [], hud_binding: bind([]) } });
await mixed('E2 decision conflict', inside, out, { text: 'No, not the hall after all.', plan: { commands: [], hud_binding: bind([], 'conflict') } });
await mixed('E3 conflict + another GO instead (replacement)', inside, out, { text: 'No, not the hall after all, I go to part 3.', plan: { commands: [{ seq: 1, type: 'go', to: S3, quote: 'I go to part 3' }], hud_binding: bind([], 'conflict') } });
await mixed('E4 no hud_binding at all', inside, out, { text: 'I head home.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }] } });
await mixed('F  binding points at another command type', inside, out, { text: 'I search the room.', plan: { commands: [{ seq: 1, type: 'activity', kind: 'search', what: 'the room', minutes: null, until: null, quote: 'I search the room' }], hud_binding: bind() } });
await mixed('G1 second GO to the same destination (same id)', inside, out, { text: 'I head home, I go to the hall.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: HALL, quote: 'I go to the hall' }], hud_binding: bind() } });
await mixed('G2 second GO to the same destination by its name ({new})', inside, out, { text: 'I head home, I go to the Guild hall.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: { new: "Adventurers' Guild hall" }, quote: 'I go to the Guild hall' }], hud_binding: bind() } });
await mixed('G3 a GO to another place first (User20 seq 1: a further leg)', inside, out, { text: 'I go to part 3, then home.', plan: { commands: [{ seq: 1, type: 'go', to: S3, quote: 'I go to part 3' }, { seq: 2, type: 'go', to: HALL }], hud_binding: bind([2]) } });
await mixed('G4 a GO to another place AFTER the chosen one', inside, out, { text: 'I head home and then walk on to the verge.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: 'loc.alderwatch.verge', quote: 'walk on to the verge' }], hud_binding: bind() } });
await mixed('H  an extra journey.continue beside the chosen GO', inside, out, { text: 'I head home, I continue my journey.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'journey.continue', quote: 'I continue my journey' }], hud_binding: bind() } });
await mixed('I  stealth chosen + a further leg', inside, out, { stealth: true, text: 'I go to part 3, then home.', plan: { commands: [{ seq: 1, type: 'go', to: S3, quote: 'I go to part 3' }, { seq: 2, type: 'go', to: HALL }], hud_binding: bind([2]) } });
await mixed('K  a condition (needs) on the chosen travel, the earlier step not met', inside, out, { text: 'If I find the key, I head home.', plan: { commands: [{ seq: 1, type: 'take', object: { new: 'the key' }, quote: 'I find the key' }, { seq: 2, type: 'go', to: HALL, needs: 1 }], hud_binding: bind([2]) } });
await mixed('L  extra turn-in after the chosen travel', inside, out, { text: 'I head home and turn the contract in.', plan: { commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I head home' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in', needs: 1 }], hud_binding: bind() } });
await mixed('M  two commands bound', inside, out, { text: 'I head home.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: HALL }], hud_binding: bind([1, 2]) } });
await mixed('N  a fight command beside the travel (attack on someone not present)', inside, out, { text: 'I head home and attack the first skeleton I see.', plan: { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'use_skill', skill: null, target: { new: 'skeleton' }, quote: 'attack the first skeleton I see' }], hud_binding: bind() } });
await mixed('O  a separate stealth command beside the travel (he wrote "I hide")', inside, out, { text: 'I hide in the shadows and head home.', plan: { commands: [{ seq: 1, type: 'stealth', quote: 'I hide in the shadows' }, { seq: 2, type: 'go', to: HALL, needs: 1 }], hud_binding: bind([2]) } });
console.log('=== inside, choice:', down.label);
await mixed('P1 section step bound as {new:"down"}', inside, down, { text: 'Down I go.', plan: { commands: [{ seq: 1, type: 'go', to: { new: 'down' } }], hud_binding: bind() } });
await mixed('P2 section step bound in the planner\'s own words ({new:"the stair down"})', inside, down, { text: 'Down I go.', plan: { commands: [{ seq: 1, type: 'go', to: { new: 'the stair down' } }], hud_binding: bind() } });
// ---- in town (s02): "Zum Tor: Old Crown Catacombs"
const town = chatOf('s02_gildenbrett');
const gate = travelOptions(foldChat(town).state, content).options.find((o) => o.gate);
console.log('=== town (s02), choice:', gate.label);
await mixed('Q1 gate choice, plain binding', town, gate, { text: 'Off to the catacombs.', plan: { commands: [{ seq: 1, type: 'go', to: CATA }], hud_binding: bind() } });
await mixed('Q2 gate choice + planner adds "enter" as a second GO by name (the player wrote it)', town, gate, { text: 'Off to the catacombs, and I enter the Old Crown Catacombs.', plan: { commands: [{ seq: 1, type: 'go', to: CATA }, { seq: 2, type: 'go', to: { new: 'the Old Crown Catacombs' }, quote: 'I enter the Old Crown Catacombs' }], hud_binding: bind() } });
await mixed('Q3 gate choice + planner adds an unquoted entry GO (not the player\'s words)', town, gate, { text: 'Off to the catacombs.', plan: { commands: [{ seq: 1, type: 'go', to: CATA }, { seq: 2, type: 'go', to: 'loc.old_crown_catacombs.l1_s1', quote: 'go inside' }], hud_binding: bind() } });
// ---- continue
const halted = chatOf('s05_pulse_halt');
const tH = travelOptions(foldChat(halted).state, content);
console.log('=== road (s05), continue option present:', !!tH.options.find((o) => o.kind === 'continue'), '| underway:', tH.options.filter((o) => o.group === 'underway').map((o) => o.label));
