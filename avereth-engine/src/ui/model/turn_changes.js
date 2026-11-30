// E4 (UI masterplan §6.5, D5, F6, GPR5): the turn card "Was hat sich geändert?" as a pure function of both records of a
// turn and the folded states around them: the state before the player message, the state after its answer (a reply, or
// the System panel of a system action), the player record (plan, authorization, resolutions) and the answer's record
// (world events, rejections, extraction state). Nothing is stored or asked; it shows effects, never a future chance.
// Plain text and the important numbers are shown at once (place, time, damage, recovery, XP, coin); the dice of done
// checks and the technical refusals are details (F6). No card when nothing changed and nothing needs telling (D5).
import { placeName } from '../../v4/domain.js';
import { formatCoin } from '../../economy.js';
import { formatClock } from '../../util.js';
import { deriveCharacter } from '../../derived.js';
import { sceneHandle } from '../../v4/scene_handles.js';
import { carriedObjects, heldUnits } from '../../v4/trade.js';
import { contractReady } from '../../v4/guild.js';
import { skillOf } from '../../content.js';
import { NOT_ARRIVED_RULES } from '../../display.js';
import { VERB, refusalText } from './system_actions.js';
import { AFTER_TRAVEL_TYPES } from '../../v4/commands.js';

const dur = (m) => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; };
const sign = (n) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);
const outcomeOf = (r) => (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
const STEP = { 'quest.turn_in': 'Auftrag nicht abgegeben', 'quest.accept': 'Auftrag nicht angenommen', 'quest.abandon': 'Auftrag nicht aufgegeben',
    give: 'Übergabe nicht erfolgt', buy: 'Kauf nicht erfolgt', 'offer.accept': 'Kauf nicht erfolgt', sell: 'Verkauf nicht erfolgt', pay: 'Zahlung nicht erfolgt',
    'board.read': 'Brett nicht gelesen', 'guild.register': 'Registrierung nicht erfolgt', take: 'Nicht aufgenommen', go: 'Weiterreise nicht ausgeführt' };
// neutral words: the stop of a walk is a hidden trap's room until the reply confirms him there (review of .275)
const HALT = { 'walk stopped': 'der Weg endete vorzeitig', 'rest interrupted': 'die Rast wurde unterbrochen', 'arrival pending': 'die Ankunft steht noch aus' };

function carried(s, content) {
    const out = new Map();
    for (const o of carriedObjects(s, content)) out.set(o.id, { name: o.name, units: heldUnits(s, o.id) });
    return out;
}

/**
 * @param {object} before state before the player message
 * @param {object} after state after the answer
 * @param {object|null} player the player message's record (extra.avereth)
 * @param {object|null} answer the answer's record (extra.avereth of the reply), null for a System panel
 * @returns {{items: {group, tone, text}[], details: string[], world: null|'pending'|'failed'}}
 */
export function turnChanges(before, after, player, answer, content) {
    const items = [], details = [];
    const add = (group, tone, text) => items.push({ group, tone, text });
    if (!before?.entities?.pc?.sheet || !after?.entities?.pc?.sheet) return { items, details, world: null };
    const o = outcomeOf(player);
    const events = [...(player?.events || []), ...(answer?.events || [])];
    // a turn the engine did not take (an input refused before any booking)
    if (player?.action_error && !(player.events || []).length) add('note', 'warn', `Nicht ausgeführt: ${player.action_error}`);
    // GPR1 (second review of .275): the stop of a hidden trap's failed roll (the spring conditional) is the engine's until the
    // reply has him reach its room; until then every step it refused reads as the same step with the roll passed
    const haltAt = (o?.conditionals || []).find((k) => k.kind === 'spring' && k.success === false)?.at ?? null;
    const unconfirmed = (r) => r.reason === 'walk stopped' && !(haltAt && after.scene.at === haltAt);
    const planned = (seq) => (player?.events || []).find((e) => e.t === 'cmd.interpreted')?.d?.commands?.find((c) => c.seq === seq) || null;
    // where
    const moved = (answer?.events || []).filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
    if (after.scene.at !== before.scene.at && after.places[after.scene.at]) add('where', 'gold', `Ort: ${placeName(after, after.scene.at)}`);
    for (const g of o?.auth?.gos || []) {
        if (!g.to || g.to === before.scene.at) continue;
        if (moved.includes(g.to) || after.scene.at === g.to) continue;
        const name = after.places[g.to] ? placeName(after, g.to) : g.name || 'das Ziel';
        // the stop only where he stands: a stop the reply did not reach is the room of a trap that is still hidden (GPR1)
        const why = g.stop && after.scene.at === g.stop ? ` (Halt in ${placeName(after, g.stop)})` : after.scene.at !== before.scene.at ? ` (jetzt in ${placeName(after, after.scene.at)})` : '';
        add('where', 'warn', `Reise unterbrochen: ${name} nicht erreicht${why}`);
    }
    // a later walk the unconfirmed stop refused reads as a walk that did not arrive
    for (const r of (o?.resolutions || []).filter((x) => x.type === 'go' && x.status === 'refused' && unconfirmed(x))) {
        const to = planned(r.seq)?.to;
        if (typeof to !== 'string' || to === before.scene.at || moved.includes(to) || after.scene.at === to) continue;
        add('where', 'warn', `Reise unterbrochen: ${after.places[to] ? placeName(after, to) : 'das Ziel'} nicht erreicht${after.scene.at !== before.scene.at ? ` (jetzt in ${placeName(after, after.scene.at)})` : ''}`);
    }
    // when
    const dm = (after.clock?.minute ?? 0) - (before.clock?.minute ?? 0);
    if (dm > 0) add('time', 'dim', `+${dur(dm)} · ${formatClock(after.clock.minute).split(' (')[0]}`);
    // resources (damage, recovery, spending), XP, level, coin
    const a = after.entities.pc.sheet, b = before.entities.pc.sheet;
    for (const [k, label] of [['hp', 'HP'], ['mp', 'MP'], ['sta', 'STA']]) {
        const d = (a[k] ?? 0) - (b[k] ?? 0);
        if (d) add('res', d < 0 ? (k === 'hp' ? 'bad' : 'dim') : 'good', `${label} ${sign(d)} (${a[k]}/${deriveCharacter(a, content)[`max${label[0]}${label.slice(1).toLowerCase()}`] ?? '?'})`);
    }
    if ((a.xp ?? 0) !== (b.xp ?? 0) || a.level !== b.level) {
        const gained = events.filter((e) => e.t === 'xp.changed' && e.d.id === 'pc').reduce((n, e) => n + (e.d.amount || 0), 0);
        if (gained) add('xp', 'gold', `XP +${gained}`);
    }
    if (a.level !== b.level) add('xp', 'gold', `Stufe ${a.level} erreicht${a.free_points > (b.free_points || 0) ? ` · ${a.free_points - (b.free_points || 0)} freie Attributpunkte` : ''}`);
    const dc = (a.coin_cp ?? 0) - (b.coin_cp ?? 0);
    if (dc) add('coin', dc > 0 ? 'good' : 'dim', `Münzen ${dc > 0 ? '+' : '−'}${formatCoin(Math.abs(dc), content)}`);
    // things carried, worn, learned
    const was = carried(before, content), now = carried(after, content);
    for (const [id, x] of now) { const d = x.units - (was.get(id)?.units || 0); if (d > 0) add('items', 'good', `+ ${x.name}${d > 1 ? ` ×${d}` : ''}`); }
    for (const [id, x] of was) { const d = x.units - (now.get(id)?.units || 0); if (d > 0) add('items', 'dim', `− ${x.name}${d > 1 ? ` ×${d}` : ''}`); }
    const slotName = (r) => (typeof r === 'string' ? content.items.get(r)?.name || r : r?.name || null);
    for (const slot of new Set([...Object.keys(a.equipment || {}), ...Object.keys(b.equipment || {})])) {
        const x = slotName(a.equipment?.[slot]), y = slotName(b.equipment?.[slot]);
        if (x !== y) add('items', 'gold', x ? `Ausgerüstet (${slot}): ${x}` : `Abgelegt (${slot}): ${y}`);
    }
    for (const id of Object.keys(a.skills || {})) if (!b.skills?.[id]) add('items', 'gold', `Neue Fähigkeit: ${skillOf(content, id, after)?.name || id}`);
    // contracts and quests: taken, ready, done, given up
    for (const q of Object.values(after.quests || {})) {
        const p = before.quests?.[q.id];
        if (!p && q.status === 'listed') continue;
        if ((p?.status || 'none') !== q.status) {
            const t = { active: 'Auftrag angenommen', completed: 'Auftrag abgeschlossen', failed: 'Auftrag gescheitert', abandoned: 'Auftrag aufgegeben', offered: 'Auftrag angeboten' }[q.status];
            if (t) add('quest', q.status === 'completed' ? 'gold' : q.status === 'active' ? 'good' : 'dim', `${t}: ${q.title}`);
        } else if (q.status === 'active' && q.kind === 'guild_contract') {
            const r1 = !!contractReady(after, content, q, { c: true })?.ok, r0 = !!contractReady(before, content, p, { c: true })?.ok;
            if (r1 && !r0) add('quest', 'gold', `Abgabebereit: ${q.title}`);
        }
    }
    // who came, who went (the same place)
    if (after.scene.at === before.scene.at) {
        for (const id of after.scene.present || []) if (id !== 'pc' && !(before.scene.present || []).includes(id) && after.entities[id]) add('people', 'dim', `Neu hier: ${sceneHandle(after, content, id)}`);
        for (const id of before.scene.present || []) if (id !== 'pc' && !(after.scene.present || []).includes(id) && after.entities[id]) add('people', 'dim', `Gegangen: ${sceneHandle(after, content, id)}`);
    }
    // checks with a consequence: plain text, the dice as a detail
    for (const e of events.filter((x) => x.t === 'check.recorded')) {
        const c = e.d, f = c.feature ? after.features?.[c.feature] : null;
        const text = c.aim === 'react' && f ? `${c.success ? 'Falle ausgewichen' : 'Falle ausgelöst'}: ${f.name}` : `Probe ${c.success ? 'gelungen' : 'misslungen'}: ${String(c.what || '').replace(/^Hidden /, '')}`;
        add('check', c.success ? 'good' : 'bad', text);
        // a stealth record carries its score as actor_score (no stat, no actor)
        const score = c.stat ? `${c.stat} ${c.actor}` : Number.isFinite(c.actor_score) ? String(c.actor_score) : '';
        if (Number.isInteger(c.roll)) details.push(`${String(c.what || '').replace(/^Hidden /, '').slice(0, 60)}: ${score ? `${score} ` : ''}gegen ${c.opposition} · ${c.chance} % · d100 ${c.roll}`);
    }
    // steps that did not happen: the conditionals of an arrival that did not come, and the steps after a fixed stop
    const step = (seq) => (o?.resolutions || []).find((r) => r.seq === seq);
    for (const e of (answer?.events || []).filter((x) => x.t === 'cmd.expired')) {
        const r = step(e.d.seq);
        add('note', 'warn', `${STEP[r?.type] || `Schritt ${e.d.seq} nicht ausgeführt`} (Bedingung nicht eingetreten)`);
    }
    for (const r of (o?.resolutions || []).filter((x) => x.status === 'refused' && HALT[x.reason])) {
        const what = `${STEP[r.type] || 'Nicht ausgeführt'}: ${r.quote ? `„${String(r.quote).slice(0, 60)}“` : r.type}`;
        if (!unconfirmed(r)) add('note', 'warn', `${what} – ${HALT[r.reason]}`);
        // with the roll passed: a step at the destination waits for the arrival; a later walk is told above; any other step
        // is a condition that did not come
        else if (AFTER_TRAVEL_TYPES.includes(r.type) || r.type === 'party') add('note', 'warn', `${what} – ${HALT['arrival pending']}`);
        else if (r.type !== 'go') add('note', 'warn', `${STEP[r.type] || `Schritt ${r.seq} nicht ausgeführt`} (Bedingung nicht eingetreten)`);
    }
    // E7 (GPR5): a system action that was refused says so in plain words (there is no story to tell it)
    const native = (player?.events || []).some((e) => e.t === 'cmd.interpreted' && e.d?.source === 'native');
    if (native) for (const r of (o?.resolutions || []).filter((x) => x.status === 'refused' && !HALT[x.reason])) add('note', 'warn', `${VERB[r.type] || 'Nicht ausgeführt'}: ${refusalText(r)}`);
    // the world reading of the answer
    const world = answer?.extraction?.status === 'pending' ? 'pending' : answer?.extraction?.status === 'failed' ? 'failed' : null;
    if (world === 'pending') add('note', 'warn', 'Weltabgleich läuft');
    if (world === 'failed') add('note', 'bad', 'Weltabgleich fehlgeschlagen – die Welt dieser Antwort ist noch nicht gebucht');
    // refusals of the answer: the ones that matter in plain text, the rest as details
    for (const e of (answer?.events || []).filter((x) => x.t === 'delta.rejected')) {
        const t = e.d.item?.type, rule = e.d.rule;
        if (rule === 'past_stop') add('note', 'dim', 'Erzählte Zeit jenseits des Halts nicht gebucht');
        else if ((t === 'arrive' && NOT_ARRIVED_RULES.has(rule)) || (t === 'expected' && rule === 'arrival_evidence')) { /* told by "Reise unterbrochen" */ }
        else if (['pay', 'buy', 'transaction', 'coin'].includes(t)) add('note', 'warn', `Zahlung nicht gebucht: ${String(e.d.reason || rule).slice(0, 90)}`);
        // the rule only: a rejection's own words can name a hidden feature, a hidden way or the room of a rolled trap
        details.push(`${t || '?'} abgelehnt (${rule})`);
    }
    return { items, details, world };
}
