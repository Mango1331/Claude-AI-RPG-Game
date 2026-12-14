// Display projections for the stage books. The command handler and the event reducer
// also drive the points preview. Neither the projection nor its events are persisted.
import { runCommands } from '../../commands.js';
import { applyEvent } from '../../state.js';
import { deriveCharacter } from '../../derived.js';
import { clone, formatClock, hash32 } from '../../util.js';
import { rec } from '../../host.js';
import { knowledgeOf, propText, memoriesOf, momentsWith } from '../../knowledge.js';
import { knownPlace } from '../../v4/place_book.js';
import { placeName } from '../../v4/domain.js';
import { knownHandle, knownRole } from '../model/visibility.js';
import { peopleModel } from '../model/people.js';

export function pointPreview(s, content, picks) {
    const pairs = content.rules.stats.filter(k => Number.isSafeInteger(picks[k]) && picks[k] > 0);
    const command = '#assign ' + pairs.map(k => k + ' ' + picks[k]).join(' ');
    const before = deriveCharacter(s.entities.pc.sheet, content);
    const current = { before, after: before, command: null, left: s.entities.pc.sheet.free_points || 0 };
    if (!pairs.length || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') return current;
    const { events } = runCommands(s, content, command);
    if (events.length !== pairs.length || events.some(e => e.t !== 'stat.assigned')) return current;
    const copy = clone(s);
    for (const e of events) applyEvent(copy, e);
    return { before, after: deriveCharacter(copy.entities.pc.sheet, content), command, left: copy.entities.pc.sheet.free_points };
}

// Read the active answer only. No swipes, player commands, extracted data, HUD,
// hidden context, system answers, unplayed messages or stale narrative records.
export function storyPages(chat) {
    const pages = [];
    for (const m of chat || []) {
        const r = rec(m);
        if (!m?.mes || m.is_user || m.is_system || m.avereth_inactive || m.avereth_unplayed ||
            !r?.narration || r.system_answer || r.text_hash !== hash32(m.mes)) continue;
        pages.push({ number: pages.length + 1, text: m.mes });
    }
    return pages.reverse();
}

export const when = minute => minute == null ? '' : formatClock(minute).split(' (')[0];

// Only a belief of the PC is shown here. Do not copy truth, expiry or the source's
// private record. In particular a rumour remains a rumour after a world-state change.
export function journal(s, content) {
    const hide = new Set(s.scene?.concealed || []);
    const label = id => {
        if (id === 'pc') return s.entities.pc.name;
        if (hide.has(id)) return null;
        if (s.entities[id]) return knownHandle(s, content, id);
        if (s.places[id]) return knownPlace(s, id) ? placeName(s, id) : null;
        if (s.quests[id] || s.objects[id] || /^(npc|mon|item|loc|room|obj|quest|contract|anchor)\./i.test(id)) return null;
        return String(id);
    };
    return knowledgeOf(s, 'pc').flatMap(row => {
        if (!label(row.s) || !label(row.o)) return [];
        const text = propText(s, row, content, label);
        return [{ subject: row.s, other: row.o, text, when: when(row.minute),
            stance: ({ knows: 'Bekannt', believes: 'Vermutung', doubts: 'Zweifel' })[row.stance] || 'Bericht' }];
    }).reverse();
}

export function personIndex(s, content, entries) {
    const here = peopleModel(s, content);
    const skip = new Set(['pc', ...here.map(p => p.id), ...(s.scene?.concealed || [])]);
    const refs = new Set(entries.flatMap(e => [e.subject, e.other]));
    for (const m of memoriesOf(s, 'pc')) for (const id of m.who || []) refs.add(id);
    for (const m of Object.values(s.party?.members || {})) if (m.lastSeen) refs.add(m.who);
    const remembered = [];
    for (const id of refs) {
        if (skip.has(id) || s.entities[id]?.kind !== 'npc') continue;
        const label = knownHandle(s, content, id);
        if (!label) continue;
        const moments = momentsWith(s, id).slice(-5).map(m => ({ when: when(m.minute), text: m.text }));
        remembered.push({ id, label, kind: 'npc', role: knownRole(s, id), remembered: true, moments, agreements: [], actions: {} });
    }
    return [...here, ...remembered];
}
