// P1: #rest (system) beside hostile foes that are present but not fighting (s06_dungeon end): panel or narration?
// Compare .275 (ENGINE=engine) with .270 (ENGINE=engine270); same for free text.
import { SC, foldChat, content, clone, system, planned, facts, rec, ENGINE } from '../ptg_probes/lib.mjs';
const base = clone(SC.s06_dungeon.chat);
const s0 = foldChat(base).state;
console.log(`=== ENGINE ${ENGINE}: at ${s0.scene.at}, mode ${s0.mode}, encounter ${!!s0.encounter}, HP ${s0.entities.pc.sheet.hp}, present ${s0.scene.present.join(',')}`);
for (const cmd of ['#rest 60', '#rest 480', '#rest 1105']) {
    const c = clone(base), calls = [];
    const r = await system(c, cmd, calls);
    const f = facts(c, r, calls, base);
    const s = foldChat(c).state;
    const o = (rec(c.at(-1))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(`${cmd.padEnd(12)} -> ${f.action} | min ${f.minutes} | ${f.clock} | PULSE ${f.pulse} | HP ${s.entities.pc.sheet.hp} | extra: ${JSON.stringify((o?.extra || []).map((x) => x.slice(0, 120)))}`);
}
{
    const c = clone(base), calls = [];
    const r = await planned(c, { type: 'activity', kind: 'rest', minutes: 480, until: null }, 'I rest for eight hours.', { calls });
    const f = facts(c, r, calls, base);
    const s = foldChat(c).state;
    const o = (rec(c.at(-1))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(`free text rest 480 -> ${f.action} | min ${f.minutes} | ${f.clock} | PULSE ${f.pulse} | HP ${s.entities.pc.sheet.hp} | calls ${f.calls} | extra: ${JSON.stringify((o?.extra || []).map((x) => x.slice(0, 160)))}`);
}
