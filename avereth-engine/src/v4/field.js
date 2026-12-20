// Individuals, custody and occupations in the open world. All changes are ordinary fold events.
// The scheduler observes moves and world time, including jumps. Nothing is rolled on reload.
import { hash32 } from '../util.js';
import { truth } from '../knowledge.js';
import { takeOver } from './population.js';
import { featureEvent } from './features.js';
import { lineage } from './domain.js';

export const dead = (s, id) => s.entities[id]?.status === 'dead' || truth(s, id, 'status')[0]?.o === 'dead';
export const resolved = (s, id) => dead(s, id) || !!s.entities[id]?.fled || !!s.entities[id]?.surrendered_to;
export const ward = (s, q, o) => s.anchors[q.anchors[o.anchor]]?.bound?.self?.ref;
export const here = (s, site) => lineage(s, s.scene.at).includes(site);
export const occupation = (s, o) => s.places[o.site]?.occupation?.id === o.work ? s.places[o.site].occupation : null;

function enter(s, emit, id) {
    if (!s.scene.present.includes(id)) emit({ t: 'scene.entered', d: { id, band: 'MEDIUM' } });
}
function individual(s, content, emit, work, animal, name) {
    const id = (animal ? 'mon.' : 'npc.') + work;
    const at = s.scene.at;
    if (!s.entities[id]) {
        const profile = animal ? { ...animal, ...takeOver(s, at, animal, content) } : { role: name };
        emit({ t: 'entity.created', d: { entity: { id, kind: animal ? 'creature' : 'npc', name: animal ? null : name,
            ...profile, traits: '', descriptors: [], card: {}, status: 'alive', at, met_at: at, location: s.scene.location,
            created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'engine', why: 'field' } } } });
    }
    enter(s, emit, id);
    return id;
}
export function bringEvents(s, content, q, o, emit, event) {
    const id = ward(s, q, o);
    const e = s.entities[id];
    const m = s.party?.members[id];
    if (event.t === 'quest.objective' || event.t === 'quest.status' && event.d.to !== 'active') {
        if (event.d.id !== q.id || event.t === 'quest.objective' && event.d.objective !== o.id) return;
        if (m?.duty === o.work && m.mode !== 'left') {
            const at = s.scene.present.includes(id) ? s.scene.at : e.at;
            emit({ t: 'entity.updated', d: { id, set: { at } } });
            emit({ t: 'party.member', d: { ...m, previous: m.revision, mode: 'left', at } });
        }
        if (e?.custody === 'pc')
            emit({ t: 'entity.updated', d: { id, set: { custody: q.latched?.[o.id] ? 'guild' : null, at: s.scene.at } } });
        return;
    }
    if (q.latched?.[o.id] || (event.t !== 'scene.moved' && event.t !== 'quest.status')) return;
    if (!id && here(s, o.from)) {
        const ref = individual(s, content, emit, o.work, o.animal, o.what);
        emit({ t: 'anchor.bound', d: { id: q.anchors[o.anchor], key: 'self', ref, at: s.scene.at, turn: s.turn, how: 'arrival' } });
    } else if (e && !dead(s, id)) {
        if (e.custody === 'pc') emit({ t: 'entity.updated', d: { id, set: { at: s.scene.at, location: s.scene.location } } });
        else if (here(s, m?.mode === 'wait' ? m.at : e.at) && m?.mode !== 'follow') enter(s, emit, id);
    }
}

export function dutyEvents(s, content, q, o, emit, event, end) {
    if (q.latched?.[o.id] || q.impossible?.[o.id] || !['scene.moved', 'time.advanced', 'quest.status'].includes(event.t)) return;
    const present = here(s, o.site);
    const now = s.clock.minute;
    let work = occupation(s, o);
    const update = set => {
        work = { ...work, ...set };
        emit({ t: 'place.updated', d: { id: o.site, set: { occupation: work } } });
    };
    if (!work) {
        if (event.t !== 'quest.status' || event.d.id !== q.id || event.d.to !== 'active') return;
        const roll = parseInt(hash32(`${s.rng.seed}|${o.work}`), 16);
        const alarm = end && roll % 4 !== 0 ? end - 30 - roll % 60 : null;
        update({ id: o.work, alarm, members: [], started: false });
    }
    if (present && !work.started) update({ started: true });
    const alarm = work.alarm && now >= work.alarm && !work.sounded;
    if (alarm) {
        update({ sounded: true });
        for (const id of work.members) if (s.entities[id]?.fled && !dead(s, id) && !s.entities[id].surrendered_to)
            emit({ t: 'entity.updated', d: { id, set: { fled: null } } });
    }
    if (present && !work.members.length && (!o.presence || work.sounded)) {
        const members = Array.from({ length: o.count || 1 }, (_, i) => individual(s, content, emit, `${o.work}.${i}`, o.animal));
        if (members.length > 1) for (const id of members)
            emit({t:'entity.updated',d:{id,set:{group:o.work,dangerBirth:members[0]}}});
        update({ members });
    } else if (present && (alarm || event.t === 'scene.moved')) {
        for (const id of work.members) if (!resolved(s, id)) enter(s, emit, id);
    }
    if (o.presence && now >= end && work.sounded && (!work.members.length || work.members.some(id => !resolved(s, id)))) {
        const f = s.features[o.feature];
        if (f && f.status !== 'destroyed') emit(featureEvent({ ...f, status: 'destroyed' }));
    }
}

/** Only actionable, currently visible targets. The command handler re-derives this list at execution. */
export function fieldOptions(s, q) {
    const out = [];
    if (q.status !== 'active' || (q.taker || 'pc') !== 'pc') return out;
    for (const o of q.objectives || []) {
        if (!o.work || q.latched?.[o.id] || q.impossible?.[o.id]) continue;
        const add = (act, label, id = o.work, minutes = 10) => out.push({ act, label, id, minutes, o, command: `#field ${act} ${id}`, legacy: `#field ${act} ${id}` });
        if (o.from) {
            const id = ward(s, q, o);
            if (!id || !s.scene.present.includes(id) || dead(s, id) || s.entities[id].custody) continue;
            if (o.animal) add('catch', `Capture alive · ${o.what}`, id);
            else if (!s.party?.members[id]) add('guide', `Take along · ${o.what}`, id, 0);
        } else if (here(s, o.site)) {
            if (o.block === 'DISABLE' && ['active', 'passed'].includes(s.features[o.feature]?.status) && s.scene.at === o.site)
                add('clear', `Remove · ${o.what}`, o.feature);
            const work = occupation(s, o);
            if (!work) continue;
            const threats = work.members.filter(id => !resolved(s, id));
            for (const id of threats) if (s.scene.present.includes(id)) add('drive', `Drive away · ${o.animal.species} ${work.members.indexOf(id) + 1}`, id);
            if (o.window && !threats.length) {
                const end = q.history.filter(h => h.status === 'active').at(-1).minute + o.window.end;
                if (end > s.clock.minute) add('stand', 'Keep watch', o.work, end - s.clock.minute);
            }
        }
    }
    // AP-16 (I365–I369): the command in his message reads as words, not as the engine's id ("#field clear the jammed
    // logs"); the id form stays a valid input for the same choice (chats and buttons from before), and where two choices
    // would read alike, they keep the id form
    const words = (a) => `#field ${a.act} ${(a.act === 'stand' ? a.o.what || 'watch' : a.label.split(' · ').slice(1).join(' · ') || a.o.what || a.id).replace(/[#\s]+/g, ' ').trim().toLowerCase()}`;
    const said = out.map(words);
    out.forEach((a, i) => { if (said.indexOf(said[i]) === said.lastIndexOf(said[i])) a.command = said[i]; });
    return out;
}
