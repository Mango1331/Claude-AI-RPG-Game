// Mutation runner (private copy only): node probes/mutate.mjs <name>  — applies one deliberate break, runs the covering
// UI-1 test files, reports which tests turn red, restores the file. A mutation the tests do not notice is a test gap.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const ENGINE = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'engine');
const M = {
    'M7-host-rewrite-off': { file: 'src/v4/runtime.js', from: "if (m.route === 'v4' && hostGuided(actionInput.selection.kind)) {", to: "if (m.route === 'v4' && actionInput.selection.kind.startsWith('trade.')) {", row: 'Masterplan §5.7 M7 / UI-R1: host puts its checked command back' },
    'stealth-one-leg-off': { file: 'src/action_input.js', from: "if (input.selection.kind==='go' && input.selection.stealth && commands.filter(c=>['go','journey.continue'].includes(c.type)).length>1)", to: "if (false)", row: 'Fachplan §3.4 Grenzen: host checks one leg per stealth movement' },
    'dup-go-off': { file: 'src/action_input.js', from: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null)) || c.type==='journey.continue'", to: "", row: 'UI-R1 duplicate GO refused' },
    'bound-to-ignored': { file: 'src/action_input.js', from: "bound(s) { return s.move === 'continue' ? [{ seq: 1, type: 'journey.continue' }] : [{ seq: 1, type: 'go', to: s.to }]; },", to: "bound(s) { return s.move === 'continue' ? [{ seq: 1, type: 'journey.continue' }] : [{ seq: 1, type: 'go' }]; },\n        ignoredTo: true,", row: 'UI-R1 binding by type and to' },
    'choice-ignores-disabled': { file: 'src/v4/travel_options.js', from: "&& !!o.gate === !!gate && !!o.enter === !!enter && !o.disabled) || null;", to: "&& !!o.gate === !!gate && !!o.enter === !!enter) || null;", row: 'Fachplan §3.1 (3): a locked option cannot be chosen' },
    'byid-ignores-disabled': { file: 'src/v4/travel_options.js', from: "filter((o) => o.kind === 'go' && o.to === id && !o.disabled);", to: "filter((o) => o.kind === 'go' && o.to === id);", row: '#go refuses a locked option' },
    'halt-off': { file: 'src/v4/commands.js', from: "const halted = !cutShort && ctx.halt != null && (c.seq ?? 0) > ctx.halt.seq;", to: "const halted = false;", row: 'GPR2: later steps refused after a fixed stop' },
    'rolled-once-off': { file: 'src/v4/commands.js', from: "if (rolled.has(t.feature)) continue;", to: "", row: 'GPR1: the same trap not rolled twice across GO legs' },
    'past-stop-off': { file: 'src/v4/world.js', from: "if (at.cut) for (const x of pendingRoadTime.filter((y) => y.end === d.seq)) {", to: "if (false) for (const x of pendingRoadTime.filter((y) => y.end === d.seq)) {", row: 'R3b past_stop' },
    'road-line-at-stop': { file: 'src/v4/pulse.js', from: "if (exposure.leg.go?.stop) return null;", to: "", row: 'R3a: THE ROAD dropped for a step with a stop (pulse.js:392)' },
    'r3c-rule3-off': { file: 'src/v4/world.js', from: "if (there) { reject(d, 'elsewhere',", to: "if (false) { reject(d, 'elsewhere',", row: 'R3c rule 3: a name at a trap room of this turn is not copied' },
    'r3c-rule1-off': { file: 'src/v4/world.js', from: "if (byId && !local) { reject(d, 'elsewhere',", to: "if (false) { reject(d, 'elsewhere',", row: 'R3c rule 1: an id of a feature elsewhere is not copied' },
    'out-limit-mechanical': { file: 'src/v4/travel_options.js', from: "if (o && ++n > OUT_SHOWN) o.more = true;", to: "if (o && ++n > OUT_SHOWN) { options.splice(options.indexOf(o), 1); }", row: 'GPR3: four is a display limit, not a mechanical one' },
    'out-gate-reason-off': { file: 'src/v4/travel_options.js', from: "sub: `durch ${placeName(s, out)} hinaus`, gate: false, scope: 'destination', ...(toGate ? { disabled: toGate } : {}) });", to: "sub: `durch ${placeName(s, out)} hinaus`, gate: false, scope: 'destination' });", row: 'Fachplan §3.2 Bedingung: way out closed with its reason for a known bar' },
    'stealth-scope-const': { file: 'src/v4/travel_options.js', from: "const manner = stealth ? { manner: { kind: 'stealth', scope: option.scope === 'destination' ? 'destination' : 'action' } } : {};", to: "const manner = stealth ? { manner: { kind: 'stealth', scope: 'action' } } : {};", row: 'D11: scope by the kind of step' },
    'inside-underway-leak': { file: 'src/v4/travel_options.js', from: "if (sit.kind !== 'inside' && goal && s.places[goal]) {", to: "if (goal && s.places[goal]) {", row: 'Fachplan §3.1 (1): no "Weiter nach" before the situation (inside)' },
    'passedOn-off': { file: 'src/v4/world.js', from: "return a >= 0 && b >= 0 && a < k.index && b >= k.index;", to: "return false;", row: 'booking of a passed trap beyond its room' },
    'go-hash-uses-planner': { file: 'src/v4/runtime.js', from: "const dest = !actionInput && isC && before.mode==='story' && rulesetOf(before)>=2 && /^#go\\s+(\\S+)$/i.exec(msg.mes.trim());", to: "const dest = null;", row: '#go path' },
};
const name = process.argv[2];
const tests = process.argv.slice(3).length ? process.argv.slice(3) : ['tests/ui/ui1_travel.test.js', 'tests/ui/ui1_scenarios.test.js'];
const list = name === 'all' ? Object.keys(M) : [name];
for (const n of list) {
    const m = M[n];
    if (!m) { console.log('unknown mutation', n, Object.keys(M).join(' ')); process.exit(2); }
    const file = path.join(ENGINE, m.file);
    const orig = fs.readFileSync(file, 'utf8');
    const count = orig.split(m.from).length - 1;
    if (count !== 1) { console.log(`${n}: pattern found ${count} times in ${m.file} — not applied`); continue; }
    fs.writeFileSync(file, orig.replace(m.from, m.to));
    let out;
    try { out = spawnSync('node', ['--test', ...tests], { cwd: ENGINE, encoding: 'utf8', timeout: 300000 }); }
    finally { fs.writeFileSync(file, orig); }
    const txt = (out.stdout || '') + (out.stderr || '');
    const pass = /# pass (\d+)/.exec(txt)?.[1], fail = /# fail (\d+)/.exec(txt)?.[1];
    const red = [...txt.matchAll(/^not ok \d+ - (.*)$/gm)].map((x) => x[1].slice(0, 110));
    console.log(`${n} [${m.row}] -> pass ${pass} fail ${fail}${fail === '0' ? '   << NOT NOTICED by ' + tests.map((t) => path.basename(t)).join(', ') : ''}`);
    for (const r of red) console.log('     red: ' + r);
}
