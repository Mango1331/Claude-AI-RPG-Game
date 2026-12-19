// The chronicle: the offline narrator. A few plain sentences for a told turn, built only from booked facts:
//   - the turn's outcome on the player record (what was resolved: a way, an activity, a PULSE window);
//   - the turn end the world reading is about to book: the same applyWorld an offline reply runs (localTurnEnd with the
//     offline author's own answers, offline.js), so an arrival is told only when the engine books it, its minutes are the
//     booked minutes, and the people it names are the ones who enter;
//   - the settlement's own character line (content, English) on a first visit.
// It never reads the engine block's prose (written before booking) and never invents a fact: the reading that follows
// has nothing to take from it but what the engine already decided. The text is final before processReplyAny (the
// reply's text_hash guards it). Each reply is marked extra.avereth_chronicle by the session.
import { foldChat, rec } from '../host.js';
import { hash32, formatClock } from '../util.js';
import { localTurnEnd } from '../v4/combat_director.js';
import { settlementOf, hallOf, placeName } from '../v4/domain.js';
import { settlementCharacter } from '../v4/settlement.js';
import { knownHandle } from '../ui/model/visibility.js';
import { defaultAnswers, dangerGroup, speciesOf } from './offline.js';

const clean = (s) => String(s || '').replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim();
const sentence = (s) => {
    const t = clean(s);
    const u = t.charAt(0).toUpperCase() + t.slice(1);
    return u && !/[.!?…]$/.test(u) ? `${u}.` : u;
};
/** One of a few phrasings, chosen by the turn (stable for a turn: a swipe tells it the same way). */
const pick = (seed, key, list) => list[(hash32(`${seed}|${key}`) >>> 0) % list.length];
const minutesText = (m) => (m >= 120 && m % 60 === 0 ? `${m / 60} hours` : m >= 90 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} minute${m === 1 ? '' : 's'}`);
const partOfDay = (minute) => formatClock(minute).match(/\(([^)]+)\)/)?.[1] || '';
const ACT = {
    practice: 'practising', train: 'training', rest: 'resting', sleep: 'sleeping', search: 'searching', gather: 'gathering',
    forage: 'foraging', hunt: 'hunting', craft: 'working at a craft', work: 'working', study: 'studying', wait: 'waiting',
    pray: 'praying', meditate: 'meditating', repair: 'repairing gear', cook: 'cooking', fish: 'fishing', read: 'reading',
};
const plural = (n, word) => (n > 1 ? `${n} ${word}${/s$/.test(word) ? '' : 's'}` : `A ${word}`);

function settlementLine(s, content, to, seed) {
    const town = settlementOf(s, to);
    const c = town ? settlementCharacter(content, town) : null;
    if (!c) return null;
    const out = [`${placeName(s, town)} is known for ${clean(c.specialty).replace(/\.$/, '')}.`];
    if (c.landmark) out.push(pick(seed, 'landmark', [`Over the roofs rises ${clean(c.landmark).replace(/\.$/, '')}.`, `The eye goes first to ${clean(c.landmark).replace(/\.$/, '')}.`]));
    return out.join(' ');
}

/**
 * Chronicle prose for one told turn.
 * @param {object} turn the session's narrator context
 * @param {object[]} turn.chat the transcript (the reply being told may already stand empty after the player message)
 * @param {number} turn.u the player message's index
 * @param {object} turn.content
 * @param {string} [turn.input] the player's words (fallback only)
 * @param {string} [turn.name] the hero's name (fallback: the state's)
 * @returns {string}
 */
export function chronicle({ chat = null, u = -1, content = null, input = '', name = null } = {}) {
    if (!Array.isArray(chat) || u < 0 || !content) return input ? sentence(input) : 'The moment passes.';
    const { state: s } = foldChat(chat, u + 1);
    if (!s) return 'The moment passes.';
    const record = rec(chat[u]);
    const o = s.last?.outcome || {};
    const hero = clean(s.entities?.pc?.name || name || 'The traveller');
    const seed = `${s.turn}|${s.clock?.minute}|${hash32(chat[u]?.mes || '')}`;
    // the turn end the world reading will book (the same answers the offline author gives)
    let end = null;
    try { end = localTurnEnd(s, content, defaultAnswers(s, content, record)); } catch { end = null; }
    const events = end?.events || [];
    const out = [];
    const go = o.auth?.go;
    const moved = events.find((e) => e.t === 'scene.moved');
    const minutes = events.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + (Number(e.d?.minutes) || 0), 0);
    const pulse = o.auth?.pulse;
    if (go) {
        const to = clean(go.name || placeName(s, go.to));
        const first = !(s.scene?.history || []).includes(go.to) && s.places?.[go.to]?.known !== 'visited';
        if (moved && end?.state?.scene?.at === go.to) {
            const clock = end.state.clock?.minute;
            const when = Number.isFinite(clock) ? formatClock(clock).replace(/^Day \d+, /, '') : '';
            out.push(first
                ? pick(seed, 'first', [`${hero} makes for ${to}, a place still new.`, `${hero} sets out for ${to}.`, `${hero} takes the way to ${to} for the first time.`])
                : pick(seed, 'back', [`${hero} heads back to ${to}.`, `${hero} returns to ${to}, a way already known.`, `${hero} walks the known way to ${to}.`]));
            if (minutes) out.push(pick(seed, 'took', [`It takes ${minutesText(minutes)}; the arrival is at about ${when}.`, `${minutesText(minutes)} later the way is done, at about ${when}.`]));
            else if (when) out.push(`The arrival is at about ${when}.`);
            const town = first && settlementOf(s, go.to) !== settlementOf(s, s.scene.at) ? settlementLine(s, content, go.to, seed) : null;
            if (town) out.push(town);
        } else if (pulse?.open && pulse.halt) {
            out.push(`${hero} sets out for ${to}, but the way does not stay clear.`);
        } else {
            out.push(`${hero} sets out for ${to}.`);
            if (minutes) out.push(`${minutesText(minutes)} pass on the way.`);
        }
    } else {
        for (const r of o.resolutions || []) {
            if (r.type !== 'activity' || !['resolved', 'authorized'].includes(r.status)) continue;
            const c = (record?.events || []).findLast((e) => e.t === 'cmd.interpreted')?.d?.commands?.find((x) => x.seq === r.seq) || {};
            const doing = ACT[c.kind] || (c.kind ? String(c.kind).replace(/_/g, ' ') : 'busy');
            out.push(minutes ? `${hero} spends ${minutesText(minutes)} ${doing}.` : `${hero} is ${doing}.`);
        }
        // what the engine booked with his message (a settlement at the desk, a purchase, a level): told plainly
        const mine = record?.events || [];
        for (const e of mine) if (e.t === 'quest.status' && ['completed', 'done', 'partial'].includes(e.d?.to)) out.push(`${hero} settles “${clean(s.quests?.[e.d.id]?.title || 'the contract')}” at the desk.`);
        for (const e of mine) if (e.t === 'level.up') out.push(`${hero} reaches level ${e.d?.level ?? e.d?.to ?? 'a new level'}.`);
        const coin = mine.filter((e) => e.t === 'coin.changed' && e.d?.id === 'pc').reduce((n, e) => n + (Number(e.d.delta) || 0), 0);
        if (coin > 0) out.push(`${coin} gold change${coin === 1 ? 's' : ''} hands, into ${hero}’s purse.`);
        else if (coin < 0) out.push(`${hero} pays ${-coin} gold.`);
        if (!out.length) {
            const said = clean(input || chat[u]?.mes || '').replace(/^\s*["„“]|["“”]\s*$/g, '');
            out.push(said ? sentence(`${hero}: ${said}`) : `${hero} takes a moment.`);
        }
    }
    // a PULSE window: what it brought (an open danger brings its drawn group: offline.js dangerGroup)
    // (only what the engine books: no hostile without a cast, no block on a passing window such as hard footing)
    const g = dangerGroup(s, content);
    if (g) out.push(`${plural(g.count, speciesOf(g))} ${g.count > 1 ? 'come' : 'comes'} on with hostile intent.`);
    else if (pulse?.open && pulse.halt && pulse.kind === 'danger') out.push('Something on the road forces a halt; nobody is in sight.');
    else if (pulse?.open && pulse.halt) out.push('Something blocks the way ahead.');
    else if (pulse?.open && pulse.passing && pulse.cue === 'footing') out.push('The footing is hard going on the way.');
    // who is there now (the people the turn end brings in, by the handle the hero knows them by)
    const at = end?.state || s;
    const entered = events.filter((e) => e.t === 'scene.entered').map((e) => e.d.id).filter((id) => id !== 'pc' && at.entities?.[id]);
    if (entered.length) {
        const who = [...new Set(entered.map((id) => { try { return knownHandle(at, content, id); } catch { return null; } }).filter(Boolean))].slice(0, 3);
        if (who.length) out.push(pick(seed, 'who', [`Here: ${who.join(', ')}.`, `${sentence(who.join(', ')).replace(/\.$/, '')} ${who.length > 1 ? 'are' : 'is'} here.`]));
    }
    if (moved && hallOf(at, at.scene?.at) && events.some((e) => e.t === 'board.shown')) out.push('The guild board holds fresh notices.');
    if (Number.isFinite(at.clock?.minute) && !go && minutes >= 60) out.push(`It is ${partOfDay(at.clock.minute)} now.`);
    return out.slice(0, 5).join(' ');
}

export { offlineGateway, NOTHING } from './offline.js';
