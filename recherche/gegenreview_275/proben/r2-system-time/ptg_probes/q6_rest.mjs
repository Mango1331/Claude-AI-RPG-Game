// Q6: "#rest until dawn/morning" against the planned rest with `until`: minutes, recovery, PULSE decision/interruption,
// over places and clock times (the clock is moved by an injected time.advanced in the last record).
import { SC, U20, foldChat, content, clone, system, planned, facts, rec, ROOT, ENGINE, evs, outcomeOf, clockStr, commands } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pulseMod = await import(pathToFileURL(path.join(ROOT, 'src/v4/pulse.js')).href);
function inject(chat, events) {
    const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length);
    chat[i].extra.avereth.events.splice(-1, 0, ...events);
    return chat;
}
/** Move the clock of a chat to this minute of the day (forward only). */
function at(chat, hhmm) {
    const s = foldChat(chat).state, [h, m] = hhmm.split(':').map(Number), want = h * 60 + m, now = s.clock.minute % 1440;
    const delta = want >= now ? want - now : want + 1440 - now;
    return delta ? inject(chat, [{ t: 'time.advanced', d: { minutes: delta, why: 'probe clock' } }]) : chat;
}
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
const booked = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } }));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const STATES = {
    'market stall (inside/safe)': () => clone(SC.s07_kampf.chat.slice(0, 25)),
    'road, journey open (s05@19)': () => clone(SC.s05_pulse_halt.chat.slice(0, 19)),
    'catacombs gate (s10 end)': () => clone(SC.s10_charakter.chat),
    'dungeon l1_s2 (U20 end)': () => clone(U20.chat),
    'party, millpond (s09@27)': () => clone(SC.s09_party.chat.slice(0, 27)),
    'town street? (s01@53)': () => clone(SC.s01_stadt.chat.slice(0, 53)),
};
let bad = 0, n = 0;
for (const [name, mk] of Object.entries(STATES)) {
    const s00 = foldChat(mk()).state;
    console.log(`\n## ${name}: at ${s00.scene.at}, frame ${pulseMod.sceneFrame(s00, content)}, pause safety ${pulseMod.pauseSafety(s00, content)}, approaching ${s00.scene.approaching || '-'}, party ${Object.keys(s00.party?.members || {}).join(',') || '-'}, pulse.pause ${JSON.stringify(s00.pulse?.pause || null)}`);
    for (const time of ['asis', '05:59', '06:00', '06:01', '07:59', '08:00', '23:30', '00:10']) {
        for (const until of ['dawn', 'morning']) {
            for (const force of [null, { open: false }, { open: true, kind: 'danger' }, { open: true, kind: 'strange' }, { open: true, kind: 'meeting' }]) {
                const base = time === 'asis' ? mk() : at(mk(), time);
                const s0 = foldChat(base).state;
                const want = commands.engineMinutes(content, s0, { until });
                content.rules.pulse.force = force;
                const a = clone(base), b = clone(base), ca = [], cb = [];
                let ra, rb;
                try {
                    ra = await system(a, `#rest until ${until}`, ca);
                    rb = await planned(b, { type: 'activity', kind: 'rest', minutes: null, until }, `I rest until ${until}.`, { calls: cb });
                } finally { content.rules.pulse.force = null; }
                n++;
                const fa = facts(a, ra, ca, base), fb = facts(b, rb, cb, base);
                const eq = same(booked(a), booked(b));
                const cut = outcomeOf(a)?.auth?.pulse?.interrupt || null;
                const sa = foldChat(a).state;
                const okMinutes = cut && !cut.at_end ? fa.minutes === cut.after_min : fa.minutes === want;
                const endsAt = sa.clock.minute % 1440;
                const flag = !eq || !okMinutes || (fa.action === 'panels') !== !(outcomeOf(a)?.auth?.pulse?.open) ? '  <<<<< DIFF' : '';
                if (flag) bad++;
                if (flag || force === null || (time === '06:00' && until === 'dawn') || (time === '05:59' && until === 'dawn' && force?.open))
                    console.log(`${time.padEnd(5)} until ${until.padEnd(7)} force ${JSON.stringify(force).padEnd(30)} | want ${String(want).padStart(4)} | native: ${fa.action.padEnd(7)} min ${String(fa.minutes).padStart(4)} ${fa.clock} | PULSE ${fa.pulse}${cut ? ` CUT after ${cut.after_min}/${cut.of_min} at_end=${cut.at_end}` : ''} | planned: ${fb.action} min ${fb.minutes} | events equal ${eq}${flag}`);
            }
        }
    }
}
console.log(`\n${n} comparisons, ${bad} with a difference`);
