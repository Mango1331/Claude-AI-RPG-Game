import { load, scenarios } from './lib.mjs';
const root = process.cwd();
const { content, foldChat } = await load(root);
const { statusModel } = await import(`${root}/src/ui/model/status.js`);
const { untilMinutes } = await import(`${root}/src/v4/commands.js`);
const ai = await import(`${root}/src/action_input.js`);
const SC = scenarios(root);
const s = foldChat(SC.s01_stadt.chat, 67).state;
const m = statusModel(s, content);
console.log(`status bar at s01_stadt@67: clock "${m.clock}", day part "${m.dayPart}"`);
for (const hhmm of ['09:00', '17:59', '18:00', '18:01', '19:15', '21:30', '23:59']) {
    const [h, mi] = hhmm.split(':').map(Number);
    const st = structuredClone(s); st.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + h * 60 + mi;
    const mins = untilMinutes(content, st, 'evening');
    const v = ai.validateActionSelection({ id: 'x', kind: 'train', learn: 'mage.flame_lance', until: 'evening' }, st, content);
    console.log(`  now ${hhmm} (${statusModel(st, content).dayPart}): "Bis zum Abend" = ${mins} min = ${(mins / 60).toFixed(2)} h; check ${v.ok ? 'ok' : v.reason}; ${String(v.preview?.line || '').slice(0, 60)}`);
}
