// UI-R1: reconcileHudPlan of the UI-01 prototype for a typed GO in hud_free (no model; the planner answer is given).
import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root] = process.argv.slice(2); // root: engine with recherche/ui01_design/prototype_ui01_gegen_5ae062b9.diff applied
const {reconcileHudPlan} = await import(pathToFileURL(path.join(root, 'src/action_input.js')).href);
const sel = {id: 'h1', kind: 'go', move: 'go', to: 'loc.alderwatch.guild_hall', label: "Adventurers' Guild hall"};
const gate = {...sel, to: 'loc.old_crown_catacombs', gate: true, label: 'Zum Tor: Old Crown Catacombs'};
const input = (s, text) => ({selection: s, text, mode: 'hud_free'});
const b = {id: 'h1', decision: 'use', seqs: [1]};
const cases = {
  'GO ohne quote (wie verlangt)': [input(sel, 'I head there and greet the clerk'), [{seq: 1, type: 'go', to: sel.to}, {seq: 2, type: 'say', quote: 'greet the clerk'}]],
  'GO mit eigenem Zitat': [input(sel, 'I head there'), [{seq: 1, type: 'go', to: sel.to, quote: 'I head there'}]],
  'GO mit Label als quote': [input(sel, 'x'), [{seq: 1, type: 'go', to: sel.to, quote: sel.label}]],
  'Tor ohne gateFirst': [input(gate, 'I walk to the gate'), [{seq: 1, type: 'go', to: gate.to, quote: gate.label}]],
  'doppelte GO zum selben Ziel': [input(sel, 'I go to the hall'), [{seq: 1, type: 'go', to: sel.to, quote: sel.label}, {seq: 2, type: 'go', to: sel.to, quote: 'I go to the hall'}]],
};
for (const [k, [i, c]] of Object.entries(cases)) { const r = reconcileHudPlan(i, c, b); console.log(k.padEnd(30), r.ok ? 'ok, bound ' + JSON.stringify(r.bound) : 'refused: ' + r.reason); }
