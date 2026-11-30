// Probe 13 (F2 "Rast behält ihre PULSE- und Zeitregeln", GPR5 partial execution): #rest until morning where PULSE cuts
// the rest short: what is booked, what the player is shown, and the planned command for comparison.
import { content, SC, U20, foldChat, rec, system, planned, booked, types, outcome, out } from './lib.mjs';
import { engineMinutes } from '../engine/src/v4/commands.js';
import { turnChanges } from '../engine/src/ui/model/turn_changes.js';
let found = 0, tried = 0;
for (const [id, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
    for (let n = 5; n <= chat.length && found < 2; n += 2) {
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
        if (!chat[n - 1] || chat[n - 1].is_user) continue;
        tried++;
        const a = structuredClone(chat.slice(0, n));
        let r; try { r = (await system(a, '#rest until morning')).r; } catch { continue; }
        const p = outcome(a)?.auth?.pulse;
        if (!p?.open) continue;
        found++;
        const asked = engineMinutes(content, s, { until: 'morning' }), got = booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes);
        out(`${id}@${n}`, { action: r.action, asked, booked: got, pulse: { kind: p.kind, exposure: p.exposure, cut: p.interruptedAt ?? p.cut ?? null }, panels: (r.panels || []).length });
        out('  outcome lines', (outcome(a)?.actions || []).map((x) => x.slice(0, 170)));
        const b = structuredClone(chat.slice(0, n));
        await planned(b, { type: 'activity', kind: 'rest', minutes: null, until: 'morning' }, 'I rest until morning.');
        out('  planned books the same time/resources', JSON.stringify(booked(a).filter((e) => ['time.advanced', 'resource.changed', 'pulse.rolled'].includes(e.t))) === JSON.stringify(booked(b).filter((e) => ['time.advanced', 'resource.changed', 'pulse.rolled'].includes(e.t))));
        const card = turnChanges(foldChat(a, a.length - 1).state, foldChat(a).state, rec(a.at(-1)), null, content);
        out('  turn card (player record only)', card.items.map((x) => x.text).slice(0, 8));
    }
}
out('states tried / interrupted found', [tried, found]);
