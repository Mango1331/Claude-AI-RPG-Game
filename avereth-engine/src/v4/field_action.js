import { Dice } from '../rng.js';
import { clone, hash32 } from '../util.js';
import { applyEvent } from '../state.js';
import { attemptEvents, check } from './features.js';
import { fieldOptions, occupation } from './field.js';
import { syncEvents, ruinPuzzleEvents } from './living.js';
import { ruinPuzzle } from './wild_dungeons.js';
import { watchWindows, windowEvents } from './objectives.js';
import { impossibleEvents, slipMarks } from './guild.js';

// AP-16 (I365–I369): what a player panel shows of an engine line written for the narrator: no internal id in brackets and
// no direction to the narrator ("Tell exactly this", "tell it as done"); the narrator's line itself stays as it is
const INTERNAL_ID = / \((?:feature|npc|mon|obj|item|loc|quest|place|anchor)\.[^()\s]*\)/g;
export function playerPanelLine(line) {
    return String(line ?? '')
        .replace(INTERNAL_ID, '')
        .replace(/;\s*(?:do not )?tell it as done(?:, no harm)?(?=\.)/gi, '')
        .replace(/\s*Tell exactly this(?:;[^.]*)?\./g, '')
        .replace(/\s*Only if the story has him [^.]*\./g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

/** The field choices of his active contracts here: the stage, #field and the planner's field command use exactly these. */
export function fieldChoices(state) {
    return Object.values(state.quests).flatMap(q => fieldOptions(state, q));
}
const flat = (x) => String(x ?? '').replace(/[#\s]+/g, ' ').trim().toLowerCase();
/**
 * AP-08: the choice the planner's field command names: act and target, the target being its id (FIELD WORK in the
 * catalog), the words of its command, or the name of its work. Only a choice of this act; one of two that read alike is none.
 */
export function fieldChoice(options, act, target) {
    const t = flat(target).replace(/^(?:the|a|an) /, '');
    const mine = options.filter(a => a.act === act);
    const exact = mine.filter(a => flat(a.id) === t || flat(a.command) === flat(`#field ${act} ${t}`) || flat(a.o.what).replace(/^(?:the|a|an) /, '') === t);
    if (exact.length === 1) return exact[0];
    if (exact.length > 1) return null;
    if (!t) return mine.length === 1 ? mine[0] : null;
    const near = mine.filter(a => flat(a.command).includes(t) || flat(a.o.what).includes(t));
    return near.length === 1 ? near[0] : null;
}
/**
 * The engine's judgement of one field choice as fold events (at most one check): its line and whether the work was done.
 * Review of .300 (GPT): a catch, drive or clear whose check failed is success false, as a failed attempt (features.js),
 * so a later step of the message that needs it does not happen (commands.js resolveCommands). Guide and stand roll nothing.
 */
export function fieldEvents(s, content, dice, emit, action) {
    const { act, id, label, o, minutes } = action;
    const advance = n => emit({ t: 'time.advanced', d: { minutes: n, why: 'field work' } });
    let text = label, success = true;
    if (act === 'guide') {
        emit({ t: 'party.member', d: { who: id, previous: 0, mode: 'follow', combat: false, at: s.scene.at, duty: o.work } });
    } else if (act === 'clear') {
        const r = attemptEvents(s, content, dice, emit, { seq: 1, feature: id, aim: 'disable', quote: label, fieldWork: o.block === 'DISABLE' });
        text = r.line;
        success = r.status === 'resolved' && r.success !== false;
    } else if (act === 'stand') {
        const work = occupation(s, o);
        const until = !work.sounded && work.alarm && work.alarm - s.clock.minute;
        // the watch's own judgement (objectives.js watchWindows) brings the alarm's animals into the scene
        const was = new Set(s.scene.present);
        advance(until > 0 ? Math.min(minutes, until) : minutes);
        text += s.scene.present.some(x => !was.has(x)) ? ` · Alarm! ${o.animal.species}` : ' · relief arrived';
    } else {
        const capture = act === 'catch';
        const roll = check(s, content, dice, emit, { seq: 1, label, stat: capture ? 'AGI' : 'WIL', difficulty: 'easy', feature: null, aim: act, target: capture ? id : null });
        text += ' · ' + roll.text;
        advance(minutes);
        success = !!roll.success;
        if (roll.success) {
            emit({ t: 'entity.updated', d: { id, set: capture ? { custody: 'pc' } : { fled: { turn: s.turn, at: s.scene.at } } } });
            emit({ t: 'scene.left', d: { id } });
        }
    }
    return { text, success };
}

// The stage and #field use exactly the same choices. An old button has no authority.
export function fieldAction(state, content, arg, panel, foes) {
    const puzzle = ruinPuzzle(state);
    const options = [...fieldChoices(state), ...(puzzle?.options || [])];
    const input = '#field ' + arg;
    const said = input.replace(/\s+/g, ' ').trim().toLowerCase();
    const action = options.find(a => a.command === input || a.legacy === input || a.command.toLowerCase() === said);
    if (!action) return panel(options.map(a => a.command + ' · ' + a.label).join('\n') || 'No field action here.');
    if (foes.some(id => action.act === 'rune' || !options.some(a => a.id === id && a.o.work === action.o.work)))
        return panel('Resolve the immediate threat first.');
    const s = clone(state), dice = Dice.from(s), events = [];
    const watch = watchWindows(s, content, e => emit(e));
    const emit = e => {
        if (dice.n !== s.rng.n) e.rng_to = dice.n;
        applyEvent(s, e);
        events.push(e);
        watch(e);
    };
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: hash32(input), input } });
    const { text } = action.act === 'rune' ? ruinPuzzleEvents(s, action, emit) : fieldEvents(s, content, dice, emit, action);
    syncEvents(s, content, emit);
    windowEvents(s, content, emit);
    impossibleEvents(s, content, emit);
    slipMarks(s, content, emit);
    return { ...panel(playerPanelLine(text)), events };
}
