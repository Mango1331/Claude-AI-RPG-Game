// Offline mode: the world author and the chronicle without any language model.
//
// Everything mechanical in Avereth is resolved by the engine; a model is needed only to *understand* free text (the
// planner) and to *tell* and *read* a reply (narrator, extractor). Offline the two last roles are played by the engine
// itself, from the same booked facts:
//   extractor (the world author) -> answers every step the turn owes (extractionRequest(...).expectedKeys) with the
//      engine's default result: an activity took its planned time, a take was taken, nobody priced a payment, the desk
//      was handled by whoever keeps it. A go needs no answer (ways arrive by default). An open PULSE danger window with
//      a drawn group brings exactly that group (creature lines inside fitsDanger). Nothing else: no prose fact.
//   narrator -> the chronicle (chronicle.js): a few sentences built from the turn's outcome and from the very turn end the
//      world reading will book (the same applyWorld with the same answers), so it can never tell what the engine did not.
//   planner, forge, party, comment, negotiation -> refused at once with a coded error (LLM_OFFLINE): every caller has its
//      deterministic fallback, and no repair round waits on an answer that cannot come.
import { rec } from '../host.js';
import { foldChat } from '../host.js';
import { engineMinutes } from '../v4/commands.js';
import { deskStaff } from '../v4/guild.js';
import { takeOver } from '../v4/population.js';
import { scriptedGateway, roleOf } from './gateway.js';
import { chronicle } from './chronicle.js';

export const NOTHING = '{"type":"nothing"}';

const coded = (message, code) => Object.assign(new Error(message), { code });

/** The player record's commands of this turn (cmd.interpreted), by step. */
function commandsOf(record) {
    const list = (record?.events || []).findLast((e) => e.t === 'cmd.interpreted')?.d?.commands || [];
    return new Map(list.map((c) => [String(c.seq), c]));
}

/**
 * The default answer of every step the turn owes, as the extractor's answer lines would carry it.
 * @param {object} state the state after the player message (its outcome is state.last.outcome)
 * @returns {Record<string, object>} step -> answer fields (no `type`/`step`)
 */
export function defaultAnswers(state, content, record) {
    const o = state?.last?.outcome || {};
    const keys = o.expected_keys || {};
    const commands = commandsOf(record);
    const cap = Number(o.auth?.timeCap) || content.rules?.time?.default_cap_min || 60;
    const out = {};
    for (const [k, type] of Object.entries(keys)) {
        if (type === 'go' || type === 'card') continue; // a way arrives by default; a payment card's answer is optional
        if (type === 'activity') {
            const c = commands.get(k) || {};
            const planned = engineMinutes(content, state, c);
            out[k] = { minutes: Math.max(1, Math.min(cap, planned || Math.min(60, cap))), done: true };
        } else if (type === 'take') out[k] = { taken: true };
        else if (type === 'pay') out[k] = { priced: false, taken_anyway: false };
        else if (type === 'desk') out[k] = { handled_by: deskStaff(state)[0] || null };
        else out[k] = { done: true };
    }
    return out;
}

/** The drawn hostile group of an open PULSE danger window that only a reply can bring (pulse_encounter.js fitsDanger). */
export function dangerGroup(state, content = null) {
    const p = state?.last?.outcome?.auth?.pulse;
    const g = p?.open && p.kind === 'danger' ? p.encounter?.group : null;
    if (!g || g.npc || !g.anchor || !(g.count > 0)) return null;
    // a drawn population (a named group) is cast only where the world takes a creature of that species over into
    // exactly that population (fitsDanger); elsewhere a cast would be a stand-in of another strength: then nobody
    if (!g.anonymous && g.population) {
        const t = takeOver(state, state.scene?.at, { species: speciesOf(g), anchor: g.anchor }, content);
        if (t.population?.key !== g.population) return null;
    }
    return g;
}

const SHAPE = {
    slime: 'ooze', arthropod: 'giant insect', aquatic: 'water predator', wolf: 'wolf', bear: 'bear', feline: 'hunting cat',
    serpent: 'snake', raptor: 'bird of prey', boar: 'wild boar', armored_beast: 'plated beast', ghoul: 'ghoul',
    skeleton: 'skeleton', spirit: 'spirit', goblin: 'goblin', goblin_shaman: 'goblin shaman', ogre: 'ogre', rat: 'giant rat',
    deer: 'deer', horse: 'wild horse',
};
export const speciesOf = (g) => g.species || SHAPE[g.anchor] || 'beast';

/**
 * The offline world author: the extractor's JSONL for reply `id` (the answers it owes, a drawn danger group).
 * @param {{chat: object[], id: number, content: object}} world
 */
export function offlineAuthor({ chat, id, content }) {
    const u = chat.slice(0, id).findLastIndex((m) => m?.is_user && !m.is_system);
    if (u < 0) return NOTHING;
    const { state } = foldChat(chat, u + 1);
    if (!state) return NOTHING;
    const lines = Object.entries(defaultAnswers(state, content, rec(chat[u]))).map(([step, a]) => JSON.stringify({ type: 'answer', step, ...a }));
    const g = dangerGroup(state, content);
    if (g) lines.push(JSON.stringify({ type: 'creature', ref: 'pulse-danger', species: speciesOf(g), anchor: g.anchor, count: g.count, here: true, threat: true }));
    return lines.length ? lines.join('\n') : NOTHING;
}

/**
 * The gateway of offline mode (no network, no model). The session hands the world reading its transcript position
 * (req.world = {chat, id}); without it the extractor answers "nothing" (a caller outside the session).
 */
export function offlineGateway({ delayMs = 0, content = null } = {}) {
    const g = scriptedGateway({
        name: 'offline', offline: true, delayMs,
        structured: (req) => {
            const role = roleOf(req.purpose);
            if (role === 'extractor') return req.world && (req.world.content || content) ? offlineAuthor({ ...req.world, content: req.world.content || content }) : NOTHING;
            throw coded(`offline: no language model for ${req.purpose}`, 'LLM_OFFLINE');
        },
        narrator: (req) => chronicle(req.context || {}),
    });
    g.chronicle = true;
    return g;
}
