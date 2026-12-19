// The combat round card: the text equivalent of the stage for a fight round (src/ui/model/combat_view.js resultView:
// the committed timeline of one player message). One line per step: who acted on whom, with what, the HP it cost, a
// critical, a defeat or a flight written as words (never colour alone); an end line with XP; the cast's HP now.
import { resultView } from '../src/ui/model/combat_view.js';
import { actionLabel } from '../src/action_input.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** The round's steps as plain lines (null when the message holds no fight step). */
export function roundLines(before, after, record, content) {
    let view = null;
    try { view = resultView(after, null, { events: record?.events || [], before }); } catch { view = null; }
    if (!view) return null;
    const name = (id) => {
        if (!id) return 'someone';
        if (id === 'pc') return after.entities?.pc?.name || 'You';
        try { return actionLabel(after, content, id) || after.entities?.[id]?.name || id; } catch { return after.entities?.[id]?.name || id; }
    };
    const lines = [];
    const META = ['hit', 'enter', 'withdraw', 'turn_hostile', 'approach', 'end', 'path'];
    const hits = new Set(view.timeline.filter((e) => e.kind === 'hit').map((e) => `${e.actor}|${e.round}`));
    for (const e of view.timeline) {
        if (e.kind === 'hit') {
            const words = [e.critical ? 'critical hit' : null, e.dead ? 'killed' : e.defeated ? 'defeated' : null].filter(Boolean);
            const hp = Number.isFinite(e.after) ? ` (${Math.max(0, e.after)} HP left)` : '';
            lines.push(`${name(e.actor)} → ${name(e.target)} · ${e.skillName ? `${e.skillName} · ` : ''}${Number.isFinite(e.damage) ? `−${e.damage} HP` : 'hit'}${hp}${words.length ? ` · ${words.join(', ')}` : ''}`);
        } else if (e.kind === 'enter') { if (e.actor !== 'pc') lines.push(`${name(e.actor)} joins the fight`); }
        else if (e.kind === 'withdraw') lines.push(`${name(e.actor)} stands down`);
        else if (e.kind === 'turn_hostile') lines.push(`${name(e.actor)} turns hostile`);
        else if (e.kind === 'approach') lines.push(`${name(e.actor)} closes in on ${name(e.target)}`);
        else if (e.kind === 'end') {
            const bits = [e.pcDead ? `${name('pc')} falls` : e.pcEscaped ? `${name('pc')} escapes` : 'Fight over',
                e.defeated?.length ? `defeated: ${e.defeated.map(name).join(', ')}` : null,
                e.escaped?.length ? `fled: ${e.escaped.map(name).join(', ')}` : null, e.xp ? `+${e.xp} XP` : null].filter(Boolean);
            lines.push(bits.join(' · '));
        } else if (!META.includes(e.kind) && !hits.has(`${e.actor}|${e.round}`)) {
            // a step without a hit (a miss, a guard, a dodge, a flight)
            const VERB = { sprint: 'sprints', move: 'moves', hold: 'holds position', sidestep: 'dodges', flee: 'runs', use: 'uses an item', switch_weapon: 'switches weapons', refill: 'refills ammunition' };
            const what = e.skillName || VERB[e.kind] || (e.kind === 'attack' ? 'attacks' : String(e.kind).replace(/_/g, ' '));
            const tail = e.fleeing ? ' · tries to flee' : e.escaped ? ' · gets away' : e.target ? ` → ${name(e.target)} · misses` : '';
            lines.push(`${name(e.actor)} · ${what}${tail}`);
        }
    }
    const cast = view.cast.map((c) => {
        const cur = c.id === 'pc' ? after.entities?.pc?.sheet?.hp : after.encounter?.combatants?.[c.id]?.current?.hp;
        const max = c.pools?.hp?.max;
        return Number.isFinite(cur) && Number.isFinite(max) ? `${name(c.id)} ${Math.max(0, cur)}/${max} HP` : null;
    }).filter(Boolean);
    return { lines, cast, ended: view.phase === 'ended' };
}

export function roundCardHtml(card) {
    if (!card?.lines?.length) return '';
    return `<div class="avc-round" role="group" aria-label="Combat round"><ol>${card.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ol>${card.cast.length && !card.ended ? `<p class="avc-round-cast">${card.cast.map(esc).join(' · ')}</p>` : ''}</div>`;
}
