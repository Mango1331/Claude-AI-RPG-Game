// Probe 16: the turn card of a native rest that PULSE cuts short (partial execution), and of one that runs in full.
import { content, SC, system, events, fold, clone, rec, lastUser } from './lib.mjs';
import { turnChanges } from '../src/ui/model/turn_changes.js';
const base = SC.s01_stadt.chat.slice(0, 17);
for (const [label, force, cmd] of [['cut short', { open: true, kind: 'danger' }, '#rest until morning'], ['in full, window closed', { open: false }, '#rest until morning'], ['cut short 120', { open: true, kind: 'danger' }, '#rest 120']]) {
    const c = clone(base); const old = content.rules.pulse.force; content.rules.pulse.force = force;
    const r = await system(c, cmd); content.rules.pulse.force = old;
    const u = lastUser(c);
    const card = turnChanges(fold(c, u).state, fold(c).state, rec(c[u]), null, content);
    console.log(`${label}: ${cmd} → ${r.action}`);
    console.log('   turn card:', JSON.stringify(card).slice(0, 700));
    if (r.context) console.log('   narrator lines:', r.context.text.split('\n').filter((l) => /REST INTERRUPTED|RESTS/.test(l)).map((l) => l.slice(0, 260)).join('\n                   '));
}
