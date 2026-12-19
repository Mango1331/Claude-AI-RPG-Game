// Offline mode: the game without any language model.
//
// Everything mechanical in Avereth is resolved by the engine, so a campaign can be played without a model as long as
// nothing has to be *understood* (free text needs the planner) or *told* at length. The offline gateway covers the two
// remaining roles deterministically:
//   narrator  -> the chronicle: a few plain sentences built only from what the engine block states as binding for this
//                turn (destination, arrival time, the settlement's established descriptor, the scene's people). It never
//                invents a fact, so the world reading that follows has nothing to book from it but the arrival.
//   extractor -> "nothing" (no world delta); planner/forge/comment -> no answer (the session never asks the planner
//                offline: free text is refused before anything is booked, src/session/session.js needsPlanner).
// The result is the GUI-and-command game: creation, travel, the guild, trade, quests, rest, equipment and every fight
// the combat director resolves locally. Each chronicle reply is marked (extra.avereth_chronicle) so a client can show it
// as such.
import { scriptedGateway } from './gateway.js';

export const NOTHING = '{"type":"nothing"}';

const line = (block, re) => block.match(re)?.[1]?.trim() || null;
const sentence = (s) => {
    const t = String(s).trim().replace(/\s+/g, ' ');
    const u = t.charAt(0).toUpperCase() + t.slice(1);
    return u && !/[.!?…]$/.test(u) ? `${u}.` : u;
};
const clean = (s) => String(s || '').replace(/\*\*/g, '').replace(/`/g, '').trim();

/**
 * Chronicle prose for one narrated turn.
 * @param {{engineBlock: string, input?: string, name?: string}} turn
 * @returns {string}
 */
export function chronicle({ engineBlock = '', input = '', name = 'The traveller' } = {}) {
    const b = String(engineBlock);
    const out = [];
    const goes = line(b, /^TRAVEL THIS TURN — GOES — to ([^:\n]+):/m);
    const arrive = b.match(/arrives (?:there )?at about (\d{1,2}:\d{2}) \(([^)]+)\)/);
    const booked = line(b, /books ([^.;\n]+?) on the road/);
    if (goes) {
        out.push(`${name} sets out for ${clean(goes)}.`);
        if (arrive) out.push(booked ? `After ${clean(booked)} on the way, ${name} arrives at about ${arrive[1]} (${arrive[2]}).` : `${name} arrives at about ${arrive[1]} (${arrive[2]}).`);
    } else if (input) {
        out.push(sentence(`${name}: ${clean(input).replace(/^\s*["„“]|["“”]\s*$/g, '')}`));
    }
    const settlement = line(b, /^SETTLEMENT — [^:\n]+: ([^\n]+)/m);
    if (settlement) {
        const known = settlement.match(/known for ([^.]+)\./)?.[1];
        const landmark = settlement.match(/Landmark: ([^.]+)\./)?.[1];
        if (known) out.push(`The place is known for ${clean(known)}.`);
        if (landmark) out.push(`Above it all: ${clean(landmark)}.`);
    }
    const life = b.match(/^SETTLEMENT LIFE — [^\n]*\n([^\n]+)/m)?.[1];
    if (life) {
        const first = clean(life).split(/(?<=[.:])\s/).find((x) => x.split(/\s+/).length >= 4 && !/^Everyday trades/.test(x));
        if (first) out.push(sentence(first.replace(/:$/, '.')));
    }
    const scene = line(b, /^ACTIVE SCENE:? ([^\n]+)/m);
    if (scene && !/^nobody/i.test(scene)) out.push(sentence(`Present: ${clean(scene).replace(/\s*\(.*$/, '')}`));
    if (!out.length) out.push('The moment passes.');
    return out.join(' ');
}

/** The gateway of offline mode (no network, no model). */
export function offlineGateway({ delayMs = 0 } = {}) {
    const g = scriptedGateway({
        name: 'offline', offline: true, delayMs,
        structured: (req) => (String(req.purpose).startsWith('extract') ? NOTHING : null),
        narrator: (req) => chronicle(req.context || {}),
    });
    g.chronicle = true;
    return g;
}
