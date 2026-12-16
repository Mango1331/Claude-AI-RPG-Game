import { Dice } from '../rng.js';
import { clone, hash32 } from '../util.js';
import { applyEvent } from '../state.js';
import { attemptEvents, check } from './features.js';
import { fieldOptions, occupation } from './field.js';
import { syncEvents } from './living.js';
import { watchWindows, windowEvents } from './objectives.js';
import { impossibleEvents, slipMarks } from './guild.js';

// The stage and #field use exactly the same choices. An old button has no authority.
export function fieldAction(state, content, arg, panel, foes) {
    const options = Object.values(state.quests).flatMap(q => fieldOptions(state, q));
    const input = '#field ' + arg;
    const action = options.find(a => a.command === input);
    if (!action) return panel(options.map(a => a.command + ' · ' + a.label).join('\n') || 'No field action here.');
    if (foes.some(id => !options.some(a => a.id === id && a.o.work === action.o.work)))
        return panel('Resolve the immediate threat first.');
    const { act, id, label, o, minutes } = action;
    const s = clone(state), dice = Dice.from(s), events = [];
    const watch = watchWindows(s, content, e => emit(e));
    const emit = e => {
        if (dice.n !== s.rng.n) e.rng_to = dice.n;
        applyEvent(s, e);
        events.push(e);
        watch(e);
    };
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: hash32(input), input } });
    const advance = n => emit({ t: 'time.advanced', d: { minutes: n, why: 'field work' } });
    let text = label;
    if (act === 'guide') {
        emit({ t: 'party.member', d: { who: id, previous: 0, mode: 'follow', combat: false, at: s.scene.at, duty: o.work } });
    } else if (act === 'clear') {
        text = attemptEvents(s, content, dice, emit, { seq: 1, feature: id, aim: 'disable', quote: label }).line;
    } else if (act === 'stand') {
        const work = occupation(s, o);
        const until = !work.sounded && work.alarm && work.alarm - s.clock.minute;
        advance(until > 0 ? Math.min(minutes, until) : minutes);
        text += events.some(e => e.t === 'scene.entered') ? ` · Alarm! ${o.animal.species}` : ' · Ablösung erreicht';
    } else {
        const capture = act === 'catch';
        const roll = check(s, content, dice, emit, { seq: 1, label, stat: capture ? 'AGI' : 'WIL', difficulty: 'easy', feature: null, aim: act });
        text += ' · ' + roll.text;
        advance(minutes);
        if (roll.success) {
            emit({ t: 'entity.updated', d: { id, set: capture ? { custody: 'pc' } : { fled: { turn: s.turn, at: s.scene.at } } } });
            emit({ t: 'scene.left', d: { id } });
        }
    }
    syncEvents(s, content, emit);
    windowEvents(s, content, emit);
    impossibleEvents(s, content, emit);
    slipMarks(s, content, emit);
    return { ...panel(text), events };
}
