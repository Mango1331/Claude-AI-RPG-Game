// Local Guild turns have the same player record, command handlers and PULSE as
// narrated ones. The choice of response happens only after those have run.
import { naturalText } from '../action_text.js';
import { applyEvent } from '../state.js';
import { previewCommand } from './commands.js';
import { hallOf, listedToday, listingsOf, membership, settlementOf } from './domain.js';
import { deskStaff, slipMarks } from './guild.js';

const ROUTINES = ['guild.register', 'guild.promote', 'quest.accept', 'quest.turn_in', 'board.read'];

// An edited message, a free-text supplement or a legacy button stays on its
// regular path. Registration needs fresh, explicit consent even after an edit.
export function guildRoutine(input, state, content) {
    if (!input || input.guildRoutine !== true || input.generated !== true || input.mode !== 'hud_roleplay'
        || !ROUTINES.includes(input.selection?.kind) || !hallOf(state, state.scene.at)
        || input.text !== naturalText(input.selection, state, content)) return null;
    if (input.selection.kind === 'quest.accept' && !state.quests?.[input.selection.quest]?.shown) return null;
    // A public board needs no attendant. Leave an empty or ambiguous
    // counter to narration, including a member asking for a promotion.
    if (['quest.accept','quest.turn_in','guild.promote'].includes(input.selection.kind) &&
        deskStaff(state).length !== 1) return null;
    return input.selection;
}

// Use the same handler as a reading on site. Nothing happens for a planned
// arrival, an interruption outside the hall or an unconfirmed day's board.
export function readArrivalBoard(before, result, content) {
    const s = result.state;
    const hall = hallOf(s, s.scene.at);
    if (!hall || s.encounter || s.pending_combat?.length || before.scene.at === s.scene.at
        || !result.events.some(e => e.t === 'scene.moved')) return;
    const rank = membership(s)?.rank || 'Novice';
    if (!listingsOf(s, settlementOf(s, hall), rank).some(q => listedToday(s, q) && !q.shown)) return;
    const read = previewCommand(s, content, { type: 'board.read', rank });
    if (read.status !== 'resolved' || !read.events.some(e => e.t === 'board.shown')) return;
    for (const e of read.events) applyEvent(s, e);
    // A local walk has no extraction marker. Keep all other events in order.
    const last = result.events.at(-1)?.t;
    const index = result.events.length - (last === 'extract.applied' || last === 'extract.failed' ? 1 : 0);
    result.events.splice(index, 0, ...read.events);
}

function receipt(selection, state, events) {
    const net = events.filter(e => e.t === 'coin.changed' && e.d.id === 'pc').reduce((n, e) => n + e.d.delta, 0);
    if (selection.kind === 'guild.register') {
        const r = events.find(e => e.t === 'guild.registered')?.d;
        return r && net === -selection.fee && 'Registered · ' + net + ' Gold · Guild rank ' + r.rank + ' · Power Rank ' + r.power_rank + ' · Guild Plate';
    }
    if (selection.kind === 'guild.promote') {
        const rank=events.find(e=>e.t==='guild.promoted')?.d;
        return rank && 'The clerk checks the ledger and holds out the Powerstone. “Confirmed.” · '+rank.need+' full contracts · '+rank.from+' → '+rank.rank;
    }
    if (selection.kind === 'board.read') {
        const board = events.find(e => e.t === 'board.shown')?.d;
        return board && 'Guild board · ' + board.rank + ' · ' + board.listings.length + ' notices in guild ledger';
    }
    const id = selection.quest;
    const status = events.find(e => e.t === 'quest.status' && e.d.id === id)?.d.to;
    const title = state.quests[id].title;
    if (selection.kind === 'quest.accept') return status === 'active' && 'Accepted · ' + title;
    const xp = events.filter(e => e.t === 'xp.changed' && e.d.id === 'pc' && e.d.quest === id).reduce((n, e) => n + e.d.amount, 0);
    const level = events.some(e => e.t === 'level.up' && e.d.id === 'pc') ? ' · Level ' + state.entities.pc.sheet.level : '';
    const partial = state.quests[id].result === 'partial';
    return status === 'completed' && (partial ? 'Partial payment' : 'Turned in') + ' · ' + title + ' · ' + net + ' Gold · ' + xp + ' XP' + level;
}

export function localGuildPanel(selection, turn, growth, content) {
    if (!selection || turn.command || !turn.outcome || !turn.state || growth.forge) return null;
    const { state: s, outcome } = turn;
    const pulse = outcome.auth?.pulse;
    // desk is the optional attribution of an already witnessed transaction.
    // Any actual answer owed to the world belongs to narration/extraction.
    if (!pulse || pulse.open || !(pulse.rolled || pulse.reason === 'board')
        || s.encounter || s.pending_combat?.length || outcome.resolutions.length !== 1
        || outcome.resolutions[0].status !== 'resolved' || outcome.conditionals.length
        || Object.values(outcome.expected_keys).some(kind => kind !== 'desk')) return null;
    const line = receipt(selection, s, growth.events);
    if (!line) return null;
    // The narrated reply normally updates the physical slips in applyWorld.
    // A local settlement has no reply. Put those same seals on its player turn.
    const marks = [];
    slipMarks(s, content, e => { applyEvent(s, e); marks.push(e); });
    const index = growth.events.findLastIndex(e => e.t === 'outcome.recorded');
    growth.events.splice(index, 0, ...marks);
    return { panels: ['[SYSTEM // GUILD]\n' + line], llm: null };
}
