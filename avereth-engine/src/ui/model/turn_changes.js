// E4 (UI masterplan §6.5, D5, F6, GPR5): the turn card "Was hat sich geändert?" as a pure function of both records of a
// turn and the folded states around them: the state before the player message, the state after its answer (a reply, or
// the System panel of a system action), the player record (plan, authorization, resolutions) and the answer's record
// (world events, rejections, extraction state). Nothing is stored or asked; it shows effects, never a future chance.
// Plain text and the important numbers are shown at once (place, time, damage, recovery, XP, coin); the dice of done
// checks and the technical refusals are details (F6). No card when nothing changed and nothing needs telling (D5).
import { placeName, lineage } from '../../v4/domain.js';
import { formatGold } from '../../economy.js';
import { formatClock } from '../../util.js';
import { deriveCharacter } from '../../derived.js';
import { knownHandle, visiblePeople } from './visibility.js';
import { carriedObjects, heldUnits } from '../../v4/trade.js';
import { contractReady } from '../../v4/guild.js';
import { skillOf } from '../../content.js';
import { endCardItems } from '../../v4/turn_end.js';
import { VERB, refusalText } from './system_actions.js';
import { AFTER_TRAVEL_TYPES } from '../../v4/commands.js';
import { incompleteOf, hintCardItems } from '../../v4/reply_hints.js';
import { rejectionLevel } from '../../v4/rejection_visibility.js';

const dur = (m) => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; };
const sign = (n) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);
const outcomeOf = (r) => (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
const STEP = { 'quest.turn_in': 'Auftrag nicht abgegeben', 'quest.accept': 'Auftrag nicht angenommen', 'quest.abandon': 'Auftrag nicht aufgegeben',
    give: 'Übergabe nicht erfolgt', buy: 'Kauf nicht erfolgt', 'offer.accept': 'Kauf nicht erfolgt', sell: 'Verkauf nicht erfolgt', pay: 'Zahlung nicht erfolgt',
    'board.read': 'Brett nicht gelesen', 'guild.register': 'Registrierung nicht erfolgt', take: 'Nicht aufgenommen', go: 'Weiterreise nicht ausgeführt',
    // .276 (review B3): the other steps a player waits for
    activity: 'Tätigkeit nicht ausgeführt', attempt: 'Versuch nicht ausgeführt', party: 'Partyschritt nicht ausgeführt', use: 'Nicht benutzt',
    equip: 'Nicht ausgerüstet', unequip: 'Nicht abgelegt', drop: 'Nicht fallen gelassen', 'guild.promote': 'Aufstieg nicht erfolgt' };
// neutral words: the stop of a walk is a hidden trap's room until the reply confirms him there (review of .275); .276
// (review C1): a step that waits for an arrival was refused for good in this message, so it is said as such
// Korrekturrunde 1 (K1-01): a step at the end of a conditional way (guide, after) is not done in this message, also when the
// reply has him arrive – his own decision again once he is there: said like a step that waits for the arrival
const HALT = { 'walk stopped': 'der Weg endete vorzeitig', 'rest interrupted': 'die Rast wurde unterbrochen', 'arrival pending': 'erst nach der Ankunft möglich',
    'way conditional': 'erst nach der Ankunft möglich' };
const AGAIN = new Set(['arrival pending', 'way conditional']);
/**
 * .276 (review B3): the reasons a player can read, in German (a fixed table: a handler's own words can be technical or
 * name what is hidden, so any other reason stays unnamed and the step is told without it).
 */
const WHY = {
    'not at a Guild hall': 'nicht in einer Gildenhalle', 'not at the Guild hall of that board': 'nicht in der Halle dieses Bretts',
    already_completed: 'bereits abgeschlossen', 'no Guild board here': 'hier hängt kein Gildenbrett', 'not a Guild member': 'kein Gildenmitglied',
    'already a member': 'bereits Mitglied', fee: 'Gebühr noch nicht bezahlt', no_price: 'Preis noch nicht vereinbart',
    'price still under appraisal': 'Preis wird noch geprüft', 'room not booked': 'das Zimmer ist noch nicht gebucht',
    'not during a fight': 'nicht während eines Kampfes', 'he does not hold it': 'er trägt das nicht bei sich',
    'nobody to pay': 'kein Empfänger hier', 'payee unclear': 'Empfänger unklar', 'nobody to give it to': 'diese Person ist nicht hier',
    'the giver is not here': 'die Person ist nicht hier', 'the buyer is not here': 'kein Käufer hier', 'nobody to sell to': 'kein Käufer hier',
    'no open offer': 'kein offenes Angebot', 'paid already': 'bereits bezahlt', 'not in that amount': 'nicht in dieser Menge',
    'no known way': 'kein bekannter Weg dorthin', 'already here': 'er ist schon dort', 'payment_unconfirmed': 'Zahlung nicht bestätigt',
    'not binding': 'nicht verbindlich vereinbart', 'unknown contract': 'kein passender Auftrag', 'no such contract': 'kein passender Auftrag',
    'no active contract': 'kein passender Auftrag', 'the contract outcome has not yet been established as achieved in the world': 'die Bedingungen sind noch nicht erfüllt',
    // Fachplan Reise/Ort/Szene §4.6/6 (E3, second review, C1): his search that waits for a prerequisite is held in this turn
    'waits for its prerequisite': 'wartet auf seine Voraussetzung',
};
const why = (r) => WHY[r?.reason] || (/^which\b/.test(r?.reason || '') ? 'unklar, was gemeint ist' : /^the engine counts\b/.test(r?.reason || '') ? 'die Bedingungen sind noch nicht erfüllt' : null);
// a purchase, sale or registration still open is not done in this turn either (said with its reason)
const OPEN = new Set(['buy', 'offer.accept', 'sell', 'guild.register']);
const quoteOf = (r) => (r.quote ? `„${String(r.quote).slice(0, 60)}“` : null);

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
 * @returns {{items: {group, tone, text}[], details: string[], world: null|'pending'|'incomplete'|'failed'}}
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
    // .276 (review C1): what the reply did is known once its world reading is booked. While it streams (no record, or the
    // stream's placeholder) or its reading runs or failed, nothing is concluded from a booking that is still missing; a
    // system action has no reply to read
    const native = (player?.events || []).some((e) => e.t === 'cmd.interpreted' && e.d?.source === 'native');
    const reading = answer?.extraction?.status ?? null;
    // Arch-Paket 4 (§13.7.4): a reading without any usable line booked the turn's standard results – settled as well
    const incomplete = incompleteOf(answer?.extraction);
    const settled = native || reading === 'applied' || reading === 'skipped' || !!incomplete;
    // where
    const moved = (answer?.events || []).filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
    // .276 (review C1): an arrival inside the destination reaches it (the hall of the town he set out for, the first part
    // of a Dungeon), as a goal counts reached there (src/v4/intents.js)
    const reached = (to) => moved.includes(to) || lineage(after, after.scene.at).includes(to);
    if (after.scene.at !== before.scene.at && after.places[after.scene.at]) add('where', 'gold', `Ort: ${placeName(after, after.scene.at)}`);
    // Fachplan Reise/Ort/Szene §4.9 (E1): a reply with a turn end says what was not reached from it alone (src/v4/turn_end.js)
    const end = answer?.end || null;
    if (settled && end) for (const i of endCardItems(end, after)) add('where', i.tone, i.text);
    if (settled && !end) for (const g of o?.auth?.gos || []) {
        if (!g.to || g.to === before.scene.at) continue;
        if (reached(g.to)) continue;
        const name = after.places[g.to] ? placeName(after, g.to) : g.name || 'das Ziel';
        // the stop only where he stands: a stop the reply did not reach is the room of a trap that is still hidden (GPR1)
        const why = g.stop && after.scene.at === g.stop ? ` (Halt in ${placeName(after, g.stop)})` : after.scene.at !== before.scene.at ? ` (jetzt in ${placeName(after, after.scene.at)})` : '';
        add('where', 'warn', `Reise unterbrochen: ${name} nicht erreicht${why}`);
    }
    // a later walk the unconfirmed stop refused reads as a walk that did not arrive; .276 (review B3): so does a later walk
    // of the same message refused for a reason of its own, or left unclear (the two are alike before the reply reaches a
    // trap's room, GPR1)
    const firstGo = Math.min(...(o?.auth?.gos || []).map((g) => g.seq).filter(Number.isInteger));
    const laterWalk = (x) => x.type === 'go' && Number.isInteger(x.seq) && x.seq > firstGo && !HALT[x.reason] && (x.status === 'refused' || x.status === 'clarify');
    if (settled && !end) for (const r of (o?.resolutions || []).filter((x) => (x.type === 'go' && x.status === 'refused' && unconfirmed(x)) || laterWalk(x))) {
        const to = planned(r.seq)?.to;
        if (typeof to !== 'string' || to === before.scene.at || reached(to)) continue;
        add('where', 'warn', `Reise unterbrochen: ${after.places[to] ? placeName(after, to) : 'das Ziel'} nicht erreicht${after.scene.at !== before.scene.at ? ` (jetzt in ${placeName(after, after.scene.at)})` : ''}`);
    }
    // .276 (review B3): a later walk to a place without an id yet ("on", "down the stair": a new place) is reached when the
    // reply booked one arrival per walk of the message; refused for a reason of its own, left unclear, held back by a stop
    // the reply did not reach or simply not reached, it reads the same (GPR1), without the handler's words
    const walks = ((player?.events || []).find((e) => e.t === 'cmd.interpreted')?.d?.commands || []).filter((c) => c.type === 'go' && Number.isInteger(c.seq)).sort((x, y) => x.seq - y.seq);
    if (settled) walks.forEach((c, k) => {
        if (typeof c.to === 'string' || !(c.seq > firstGo) || moved.length >= k + 1) return;
        const r = (o?.resolutions || []).find((x) => x.seq === c.seq);
        if (r?.status === 'refused' && HALT[r.reason] && !unconfirmed(r)) return; // told with its stop below
        add('where', 'warn', `Weiterreise nicht ausgeführt${quoteOf(r || c) ? `: ${quoteOf(r || c)}` : ''}`);
    });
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
    const dc = (a.gold ?? 0) - (b.gold ?? 0);
    if (dc) add('coin', dc > 0 ? 'good' : 'dim', `Münzen ${dc > 0 ? '+' : '−'}${formatGold(Math.abs(dc))}`);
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
        const previous = new Set(visiblePeople(before)), current = new Set(visiblePeople(after));
        for (const id of current) if (!previous.has(id)) add('people', 'dim', `Neu hier: ${knownHandle(after, content, id)}`);
        // Losing sight of someone does not establish that they left. Use the last label actually seen.
        for (const id of previous) if (!current.has(id)) add('people', 'dim', `Nicht mehr zu sehen: ${knownHandle(before, content, id)}`);
    }
    // checks with a consequence: plain text, the dice as a detail
    for (const e of events.filter((x) => x.t === 'check.recorded')) {
        const c = e.d, f = c.feature ? after.features?.[c.feature] : null;
        if (f?.hidden) continue;
        // N10.1 (ENT-446): an ordinary search or hunt rolls nothing; a roll is that of the hidden thing at stake (hidden_success)
        if (c.stat === null && !Number.isInteger(c.roll)) continue;
        const ok = c.hidden_success ?? c.success;
        const text = c.aim === 'react' && f ? `${c.success ? 'Falle ausgewichen' : 'Falle ausgelöst'}: ${f.name}` : `Probe ${ok ? 'gelungen' : 'misslungen'}: ${String(c.what || '').replace(/^Hidden /, '')}`;
        add('check', ok ? 'good' : 'bad', text);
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
    // .276 (review C1): the destination of this message's last journey, reached once the reply is booked: a step refused
    // because it had to wait for that arrival can be sent again now
    const lastGo = (o?.auth?.gos || []).at(-1)?.to ?? null;
    const again = settled && lastGo && lastGo !== before.scene.at && reached(lastGo) ? '; jetzt erneut senden' : '';
    for (const r of (o?.resolutions || []).filter((x) => x.status === 'refused' && HALT[x.reason])) {
        const what = `${STEP[r.type] || 'Nicht ausgeführt'}: ${quoteOf(r) || r.type}`;
        if (!unconfirmed(r)) add('note', 'warn', `${what} – ${HALT[r.reason]}${AGAIN.has(r.reason) ? again : ''}`);
        // with the roll passed: a step at the destination waits for the arrival; a later walk is told above; any other step
        // is a condition that did not come
        else if (AFTER_TRAVEL_TYPES.includes(r.type) || r.type === 'party') add('note', 'warn', `${what} – ${HALT['arrival pending']}${again}`);
        else if (r.type !== 'go') add('note', 'warn', `${STEP[r.type] || `Schritt ${r.seq} nicht ausgeführt`} (Bedingung nicht eingetreten)`);
    }
    // E7 (GPR5): a system action that was refused says so in plain words (there is no story to tell it)
    if (native) for (const r of (o?.resolutions || []).filter((x) => x.status === 'refused' && !HALT[x.reason])) add('note', 'warn', `${VERB[r.type] || 'Nicht ausgeführt'}: ${refusalText(r)}`);
    // .276 (review B3): a step of the planned turn that the engine refused, could not place or left open, in plain German.
    // A step after a journey of the same message waits for that arrival: it is told as a condition that did not come, the
    // same as when a hidden trap's stop holds it back (GPR1: nothing tells the two apart before the reply reaches the room)
    if (!native) {
        for (const r of (o?.resolutions || []).filter((x) => STEP[x.type] && !HALT[x.reason] && (x.status === 'refused' || x.status === 'clarify' || (x.status === 'pending' && OPEN.has(x.type))))) {
            if (r.type === 'go' && Number.isInteger(r.seq) && r.seq > firstGo) continue; // a later walk: told above
            if (Number.isInteger(r.seq) && r.seq > firstGo) { add('note', 'warn', `${STEP[r.type]} (Bedingung nicht eingetreten)`); continue; }
            const reason = r.status === 'clarify' && !why(r) ? 'unklar, was gemeint ist' : why(r);
            add('note', 'warn', `${r.type === 'go' ? 'Weg nicht genommen' : STEP[r.type]}${quoteOf(r) ? `: ${quoteOf(r)}` : ''}${reason ? ` – ${reason}` : ''}`);
        }
    }
    // the world reading of the answer (a reading closed late by the next turn is not booked either)
    const world = reading === 'pending' ? 'pending' : incomplete ? 'incomplete' : reading === 'failed' || reading === 'late' ? 'failed' : null;
    if (world === 'pending') add('note', 'warn', 'Weltabgleich läuft');
    if (world === 'failed') add('note', 'bad', 'Weltabgleich fehlgeschlagen – die Welt dieser Antwort ist noch nicht gebucht');
    // Arch-Paket 4 (§13.7.5): the hints under the answer, each with the swipe (overreach, coupled journey contradicted,
    // incomplete world takeover with "erneut übernehmen", a P booking left open for an unclear identity)
    if (world !== 'pending') for (const i of hintCardItems(answer)) add('note', i.tone, i.text);
    // refusals of the answer: the ones that matter in plain text, the rest as details
    for (const e of (answer?.events || []).filter((x) => x.t === 'delta.rejected')) {
        const t = e.d.item?.type, rule = e.d.rule;
        if (rule === 'past_stop') add('note', 'dim', 'Erzählte Zeit jenseits des Halts nicht gebucht');
        // .279 (K2.1): a share like 60:40 is a discussion, never booked as another share
        else if (t === 'party' && rule === 'party_share') add('note', 'warn', 'Partyabsprache: Anteil wie 60:40 ist nicht buchbar – nichts vereinbart, das Gespräch bleibt offen');
        // User28 U28-15: a bid the engine did not record is said in plain words (before only "bid abgelehnt (offer)")
        else if (t === 'bid' && rule === 'offer') {
            const why = /is not his/.test(e.d.reason || '') ? ' (es nannte Ware, die Alaric nicht gehört)' : /held quantity/.test(e.d.reason || '') ? ' (mehr Stück, als Alaric hat)' : '';
            add('note', 'warn', `Gebot nicht übernommen${why} – nichts verkauft, Ware und Gold unverändert; erneut nach einem Gebot fragen`);
        }
        // .276 (review B3): the former line for payments asked for report types V4 does not have (pay, buy, transaction,
        // coin); a payment, purchase or sale not done is told from its own step above
        // the rule only: a rejection's own words can name a hidden feature, a hidden way or the room of a rolled trap
        // User29 P26: the engine's own bookkeeping without consequence stays in #audit and the export, not in the details
        if (rejectionLevel({ rule, item: e.d.item }, { state: before, after }) !== 'audit') details.push(`${t || '?'} abgelehnt (${rule})`);
    }
    return { items, details, world };
}
