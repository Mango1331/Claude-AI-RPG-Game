// Q5: PULSE and travel: the same travel option by #go, typed (hud_roleplay), mixed (hud_free) and planned free text:
// booked events, auth.gos, auth.pulse (exposure, reason, draw), timeCap. Plus the stealth switch against the planner's manner.
import { SC, U20, foldChat, content, clone, system, planned, typed, facts, rec, ROOT, ENGINE, evs, outcomeOf, clockStr } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const T = await import(pathToFileURL(path.join(ROOT, 'src/v4/travel_options.js')).href);
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'];
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === 'quote' || k === 'input' || k === 'input_hash' ? undefined : v)));
const booked = (chat) => strip((rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)));
const auth = (chat) => strip(outcomeOf(chat)?.auth || null);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const pulseStr = (p) => !p ? 'none' : p.rolled ? `rolled p=${p.p} roll=${p.roll} open=${p.open}${p.kind ? ' ' + p.kind : ''} (${p.exposure}/${p.frame})` : `no draw: ${p.reason} (${p.exposure})`;
const STATES = {
    'town hall, contract out of town (s01@83)': () => clone(SC.s01_stadt.chat.slice(0, 83)),
    'town street (s01 end)': () => clone(SC.s01_stadt.chat),
    'dungeon gate outside (s01@17)': () => clone(SC.s01_stadt.chat.slice(0, 17)),
    'dungeon l1_s3, way on (s01@45)': () => clone(SC.s01_stadt.chat.slice(0, 45)),
    'dungeon l1_s4, way out (s01@63)': () => clone(SC.s01_stadt.chat.slice(0, 63)),
    'dungeon l1_s4, way out + trap (U20@49)': () => clone(U20.chat.slice(0, 49)),
    'road stop, journey open (s05@19)': () => clone(SC.s05_pulse_halt.chat.slice(0, 19)),
    'road stop 2 (s05@23)': () => clone(SC.s05_pulse_halt.chat.slice(0, 23)),
    'catacombs gate with party (s10 end)': () => clone(SC.s10_charakter.chat),
};
let n = 0, diffs = 0;
for (const [name, mk] of Object.entries(STATES)) {
    const s0 = foldChat(mk()).state;
    const t = T.travelOptions(s0, content);
    console.log(`\n## ${name}: at ${s0.scene.at} ${clockStr(s0.clock.minute)}, situation ${t.situation?.kind}, options ${t.options.length} (open ${t.options.filter((o) => !o.disabled).length})`);
    for (const o of t.options.filter((x) => !x.disabled)) {
        const cmds = T.travelCommands(o, { quote: 'Q' });
        const sel = { kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label };
        const runs = {};
        // typed, roleplay only
        { const c = mk(), k = []; const r = await typed(c, sel, { text: `Reise: ${o.label}`, calls: k }); runs.typed = { c, r, k }; }
        // #go <id> (only a string destination; picks enter > gate > first open option of that id)
        if (o.kind === 'go' && typeof o.to === 'string' && T.travelById(s0, content, o.to)?.key === o.key) { const c = mk(), k = []; const r = await system(c, `#go ${o.to}`, k); runs.go = { c, r, k }; }
        // mixed: the planner binds the step by kind and destination only
        { const c = mk(), k = []; const bound = o.kind === 'continue' ? { seq: 1, type: 'journey.continue', quote: 'I go on.' } : { seq: 1, type: 'go', to: o.to, quote: 'I go on.' };
          const r = await typed(c, sel, { text: 'I go on.', mode: 'hud_free', calls: k, plan: { commands: [bound], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } }); runs.mixed = { c, r, k }; }
        // free text, the same command the option lowers to
        { const c = mk(), k = []; const { seq, quote, ...cmd } = cmds[0]; const r = await planned(c, cmd, 'I go on.', { calls: k }); runs.free = { c, r, k }; }
        const ref = runs.typed;
        const line = [];
        let bad = false;
        for (const [p, x] of Object.entries(runs)) {
            const a = auth(x.c), eqEv = same(booked(x.c), booked(ref.c)), eqGos = same(a?.gos, auth(ref.c)?.gos), eqPulse = same(a?.pulse, auth(ref.c)?.pulse), eqCap = a?.timeCap === auth(ref.c)?.timeCap;
            const err = rec(x.c.at(-1))?.action_error;
            if (!eqEv || !eqGos || !eqPulse || !eqCap || err) bad = true;
            line.push(`${p}:${x.r?.action}${err ? `(${err})` : ''} calls[${x.k}] ev=${eqEv ? '=' : 'DIFF'} gos=${eqGos ? '=' : 'DIFF'} pulse=${eqPulse ? '=' : 'DIFF'} cap=${eqCap ? '=' : 'DIFF'}`);
        }
        n++; if (bad) diffs++;
        const a = auth(ref.c), g = a?.gos?.[0];
        console.log(`- [${o.group}] ${o.label} (${o.key}; scope ${o.scope})\n    cmd ${JSON.stringify(strip(cmds[0]))} | minutes(player turn) ${evs(ref.c, -1, 'time.advanced').reduce((m, e) => m + e.d.minutes, 0)} | timeCap ${a?.timeCap} | go ${g ? JSON.stringify({ to: g.to, mode: g.mode, stop: g.stop, way_in: g.way_in, with: g.with, section: g.section && g.section.name }) : '-'} | PULSE ${pulseStr(a?.pulse)} | road ${a?.road || '-'}\n    ${line.join(' | ')}${bad ? '   <<<<< DIFF' : ''}`);
        if (bad) for (const [p, x] of Object.entries(runs)) console.log(`      ${p}: pulse ${pulseStr(auth(x.c)?.pulse)} | gos ${JSON.stringify(auth(x.c)?.gos)} | res ${JSON.stringify((outcomeOf(x.c)?.resolutions || []).map((z) => [z.type, z.status, z.reason]))}`);
    }
}
console.log(`\n${n} options compared, ${diffs} with a difference between the paths`);
