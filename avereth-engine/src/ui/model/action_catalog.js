// One action catalog for every surface of the standalone client (Now bar, Ctrl+K palette, keyboard) and for headless
// players (tests, the offline loop): what he can do now, from the engine's own checks, as typed selections.
//
// Pure: reads the folded state and the content, never the DOM, never the transcript. Each entry names how it is
// played:
//   {kind: 'selection', selection, guildRoutine?}  a typed HUD selection (validateActionSelection is the gate; the host
//                                                  plays it through the composer or inputFor below, as hud_roleplay)
//   {kind: 'command', text}                         a '#' system command (a receipt, no narration)
//   {kind: 'view', pane}                            opens a pane; never a turn (look-ups are no story)
// Entries that the engine would refuse are listed disabled with its reason, never enabled. A free-text-only action
// (talk, teach, invite) is needsModel and disabled offline.
import { travelOptions } from '../../v4/travel_options.js';
import { validateActionSelection, registrationClerks, availableActions, actionPrefix } from '../../action_input.js';
import { naturalText } from '../../action_text.js';
import { huntSearchChoice } from '../../v4/quarry.js';
import { feeOf } from '../../v4/guild.js';
import { contracts, hallOf, listedToday, membership } from '../../v4/domain.js';
import { formatGold } from '../../economy.js';
import { deriveCharacter } from '../../derived.js';

const RANK = { attention: 0, combat: 0, guild: 1, quest: 2, hunt: 3, rest: 4, travel: 5, view: 6 };

function check(selection, s, content) {
    try { return validateActionSelection({ id: 'catalog', ...selection }, s, content); } catch (e) { return { ok: false, reason: e.message }; }
}
function typed(id, group, selection, label, s, content, { detail = '', guildRoutine = false, attention = false } = {}) {
    const v = check(selection, s, content);
    return { id, group, label, detail, attention, play: { kind: 'selection', selection, ...(guildRoutine ? { guildRoutine: true } : {}) },
        ...(v.ok ? { preview: v.preview || null } : { disabled: true, reason: v.reason || 'Not possible now.' }) };
}

function fightEntries(s, content) {
    const out = [];
    const menu = availableActions(s, content);
    // a foe, or the quarry of a hunt in sight (attacking it opens the fight)
    const foes = menu.targets.filter((t) => (t.hostile || t.quarry) && !t.surrendered);
    for (const a of menu.actions) {
        if (a.kind === 'attack') {
            for (const t of foes.slice(0, 4)) {
                // in reach, or with the step closer the composer offers ("Move closer")
                let sel = { kind: 'attack', skill: a.skill, target: t.id };
                let v = check(sel, s, content);
                if (!v.ok) { const near = { ...sel, approach: true }; const w = check(near, s, content); if (w.ok) { sel = near; v = w; } }
                out.push({ id: `fight:${a.key}:${t.id}`, group: 'combat', label: `${a.label} → ${t.label}`, detail: sel.approach ? 'moves closer first' : '',
                    play: { kind: 'selection', selection: sel }, ...(v.ok ? {} : { disabled: true, reason: v.reason }) });
            }
        } else if (['hold', 'sidestep', 'flee'].includes(a.kind)) {
            const sel = { kind: a.kind, ...(a.together ? { together: true } : {}) };
            const v = check(sel, s, content);
            out.push({ id: `fight:${a.key}`, group: 'combat', label: a.label, play: { kind: 'selection', selection: sel }, ...(v.ok ? {} : { disabled: true, reason: v.reason }) });
        }
    }
    return out;
}

/**
 * @param {object} s the folded state
 * @param {object} content
 * @param {{offline?: boolean}} [o]
 * @returns {object[]} entries (see the module comment), in no particular order (rank() orders them)
 */
export function catalog(s, content, { offline = false } = {}) {
    if (!s?.entities?.pc?.sheet || s.mode === 'creation' || s.entities.pc.status === 'dead') return [];
    if (s.encounter || s.mode === 'combat') return fightEntries(s, content);
    const out = [];
    // in sight and attackable before any fight: a hostile one or a hunt's quarry
    for (const e of fightEntries(s, content)) if (e.play.selection.kind === 'attack') out.push({ ...e, attention: !e.disabled });
    const hall = hallOf(s, s.scene?.at);
    const member = membership(s);
    // the Guild desk
    if (hall && !member) {
        const clerks = registrationClerks(s, content);
        const fee = feeOf(content);
        out.push(clerks.length
            ? typed('guild:register', 'guild', { kind: 'guild.register', clerk: clerks[0], fee }, `Register at the Guild · ${formatGold(fee)}`, s, content, { guildRoutine: true, detail: 'Guild plate, rank and the board' })
            : { id: 'guild:register', group: 'guild', label: `Register at the Guild · ${formatGold(fee)}`, disabled: true, reason: 'No guild clerk in sight.', play: null });
    }
    if (hall) {
        const listed = contracts(s).filter((q) => q.shown && q.status === 'listed' && listedToday(s, q) && q.source?.board === hall);
        if (!listed.length) out.push(typed('guild:board', 'guild', { kind: 'board.read' }, 'Read the guild board', s, content, { guildRoutine: true, detail: 'Today’s notices' }));
        for (const q of listed.slice(0, 6)) out.push(typed(`guild:accept:${q.id}`, 'guild', { kind: 'quest.accept', quest: q.id }, `Accept · ${q.title}`, s, content,
            { guildRoutine: true, detail: [q.rank, Number.isFinite(q.payout_gold) && formatGold(q.payout_gold)].filter(Boolean).join(' · ') }));
    }
    for (const q of contracts(s).filter((x) => x.status === 'active')) {
        if (hall) {
            const t = typed(`guild:turnin:${q.id}`, 'guild', { kind: 'quest.turn_in', quest: q.id }, `Turn in · ${q.title}`, s, content, { guildRoutine: true });
            if (!t.disabled) { t.attention = true; t.detail = [t.preview?.net != null && formatGold(t.preview.net), t.preview?.xp && `${t.preview.xp} XP`].filter(Boolean).join(' · '); out.push(t); }
        }
        const search = huntSearchChoice(s, content, q);
        if (search) out.push(typed(`hunt:${q.id}`, 'hunt', { kind: 'hunt.search', quest: q.id, species: search.species }, `Search for ${search.species}`, s, content, { detail: q.title }));
    }
    // ways: quest-directed first (travelOptions tags them)
    for (const o of travelOptions(s, content).options || []) {
        if (o.kind !== 'go' && o.kind !== 'continue') continue;
        const quest = (o.tags || []).some((t) => t === 'Quest' || t === 'Turn-in' || t === 'Target');
        const sel = { kind: 'go', move: o.kind, to: o.to, ...(o.gate ? { gate: o.gate } : {}), ...(o.enter ? { enter: o.enter } : {}) };
        out.push({ id: `go:${o.key}`, group: quest ? 'quest' : 'travel', label: /^(to|into|back|up|down|out)\b/i.test(o.label) ? o.label.replace(/^\w/, (c) => c.toUpperCase()) : `${o.kind === 'continue' ? 'Continue to' : 'Go to'} ${o.label}`,
            detail: [o.sub, ...(o.tags || [])].filter(Boolean).join(' · '), play: { kind: 'selection', selection: sel },
            ...(o.disabled ? { disabled: true, reason: o.why || o.sub || 'Not reachable now.' } : {}) });
    }
    // rest when worn
    const pc = s.entities.pc.sheet;
    let worn = false;
    try { const d = deriveCharacter(pc, content); worn = pc.hp < d.maxHp * 0.5 || pc.sta < d.maxSta * 0.5; } catch { worn = false; }
    out.push({ id: 'rest:60', group: worn ? 'attention' : 'rest', attention: worn, label: 'Rest for an hour', detail: worn ? 'HP or stamina below half' : '', play: { kind: 'command', text: '#rest 60' } });
    // open decisions (growth offers, choices): the sheet
    const offers = (s.decisions || []).filter((d) => ['skill', 'passive', 'class', 'development'].includes(d.kind) && !d.resolved && !d.declined);
    if (offers.length) out.push({ id: 'view:offers', group: 'attention', attention: true, label: `${offers.length} development offer${offers.length === 1 ? '' : 's'}`, detail: 'Character sheet', play: { kind: 'view', pane: 'sheet' } });
    // people here: talk needs a language model
    for (const id of (s.scene?.present || []).filter((x) => x !== 'pc' && s.entities[x]?.kind === 'npc').slice(0, 3)) {
        out.push({ id: `talk:${id}`, group: 'view', label: `Talk to ${s.entities[id].name || (s.entities[id].descriptors || [])[0] || 'someone'}`, needsModel: true,
            play: { kind: 'draft', text: `I speak to ${s.entities[id].name || 'them'}: ` }, ...(offline ? { disabled: true, reason: 'needs a language model' } : {}) });
    }
    return out;
}

/** The order of the Now bar: attention, guild, quest ways, hunting, rest, other ways; enabled before disabled. */
export function rank(entries, limit = 7) {
    return [...entries].map((e, i) => [e, i])
        .sort((a, b) => (!!a[0].disabled - !!b[0].disabled) || ((a[0].attention ? -1 : RANK[a[0].group] ?? 9) - (b[0].attention ? -1 : RANK[b[0].group] ?? 9)) || a[1] - b[1])
        .map(([e]) => e).slice(0, limit);
}

let seq = 0;
/**
 * The player's input for a selection entry, as the composer would reserve it (hud_roleplay, the generated sentence):
 * for hosts and tests that play without the composer. Returns {text, actionInput} or a {text} command.
 */
export function inputFor(entry, s, content, chat) {
    if (!entry?.play || entry.disabled) return null;
    if (entry.play.kind === 'command' || entry.play.kind === 'draft') return { text: entry.play.text };
    if (entry.play.kind !== 'selection') return null;
    const id = `cat-${Date.now().toString(36)}-${++seq}`;
    const selection = { id: `${id}-s`, ...entry.play.selection };
    const text = naturalText(selection, s, content) || entry.label;
    return { text, actionInput: { v: 1, id, revision: 1, base_revision: actionPrefix(chat), encounter: s.encounter?.id || null, mode: 'hud_roleplay',
        selection, text, label: entry.label, generated: true, ...(entry.play.guildRoutine ? { guildRoutine: true } : {}) } };
}

// Typed text -> catalog entry (deterministic). A command's first word is a verb (with its synonyms: "walk" is go, "hit" is
// attack); it is compared with the KIND of each entry, never with the words of a title ("Recover a surveyor's compass"
// is no rest). The other words count as they are written.
const SYN = [['go', 'walk', 'head', 'travel', 'return', 'visit'], ['attack', 'hit', 'strike', 'shoot', 'slash', 'fight'],
    ['rest', 'sleep', 'wait'], ['search', 'hunt', 'track', 'look'], ['turn', 'hand', 'deliver'], ['accept', 'take'],
    ['register', 'join', 'sign'], ['board', 'notices', 'read']];
const STOP = new Set(['the', 'a', 'an', 'at', 'for', 'of', 'i', 'my', 'to', 'in', 'on', 'and', 'back', 'some', 'while', 'with']);
const plain = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const verbOf = (w) => SYN.find((l) => l.includes(w))?.[0] || null;
const words = (t) => String(t || '').split(/\s+/).map(plain).filter((w) => w.length > 1 && !STOP.has(w));
const GUILD_VERB = { register: 'register', board: 'board', accept: 'accept', turnin: 'turn' };
const KIND_VERB = { go: 'go', fight: 'attack', hunt: 'search', rest: 'rest' };
/** The verb an entry answers to, from its kind (its id), or null. */
const entryVerb = (e) => { const [a, b] = String(e.id).split(':'); return a === 'guild' ? GUILD_VERB[b] || null : KIND_VERB[a] || null; };

export function matchText(text, entries) {
    return matchAction(text, entries)?.entry || null;
}
/**
 * Typed text -> {entry, score, imperative}, or null. `imperative`: the text starts with a verb that names the entry's
 * kind ("go back to the guild hall", "rest a while", "attack the mouse") or with the entry's own first word ("heavy
 * slash"): a command, not a sentence that merely shares a word with an action ("I ask the guard about the road").
 */
export function matchAction(text, entries) {
    const said = words(text);
    if (!said.length) return null;
    const verb = verbOf(said[0]);
    const rest = new Set(verb ? said.slice(1) : said);
    let best = null, bestScore = 0, bestImperative = false, bestLength = Infinity;
    for (const e of entries) {
        if (e.disabled || !e.play) continue;
        const own = words(`${e.label} ${e.detail || ''}`);
        const w = new Set(own);
        const byVerb = !!verb && entryVerb(e) === verb;
        const byName = !verb && said[0] === words(e.label)[0];
        // the verb itself in the entry's words ("attack" -> Basic Attack) settles between two of a kind
        let score = byVerb ? 3 + (w.has(said[0]) ? 1 : 0) : 0;
        for (const x of rest) if (w.has(x)) score += x.length > 3 ? 2 : 1;
        // equal scores: a command over a guess, then the entry with fewer words of its own (the more exact one)
        const better = score > bestScore || (score === bestScore && score > 0 && ((byVerb || byName) && !bestImperative
            || (byVerb || byName) === bestImperative && own.length < bestLength));
        if (better) { best = e; bestScore = score; bestImperative = byVerb || byName; bestLength = own.length; }
    }
    if (bestScore < 2) return null;
    return { entry: best, score: bestScore, imperative: bestImperative };
}
