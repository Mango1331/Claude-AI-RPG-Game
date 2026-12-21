// E3 (UI masterplan §6.4): the permanent status bar above the input, as a pure function of the projected state. Only
// what the HUD already shows the player: name, level, class, ranks, resources, coin, place, clock, free points, open
// offers, and his companions' marks (F4). No DOM, no write, nothing hidden.
import { deriveCharacter } from '../../derived.js';
import { className } from '../../v4/class_growth.js';
import { guildRankOf } from '../../hud.js';
import { formatGold } from '../../economy.js';
import { formatClock } from '../../util.js';
import { dayPart } from '../../v4/settlement.js';
import { placeName, placeTrail } from '../../v4/domain.js';
import { separationNote } from '../../v4/party_return.js';
import { membersOf } from '../../party.js';
import { knownHandle, visibleHere } from './visibility.js';

const PART = { day: 'Day', evening: 'Evening', night: 'Night' };

export function statusModel(s, content) {
    const pc = s?.entities?.pc, sh = pc?.sheet;
    if (!sh || !s.meta?.started) return null;
    const dv = deriveCharacter(sh, content);
    const per = content.rules.progression.xp_to_next_per_level;
    const at = s.scene?.at;
    const clock = formatClock(s.clock?.minute ?? 0);
    const offers = (s.decisions || []).filter((d) => ['passive', 'skill', 'class'].includes(d.kind) && d.state !== 'closed').length;
    const party = membersOf(s).filter(m => m.mode !== 'left').flatMap(m => {
        const id = m.who, here = visibleHere(s, id);
        const observed = here ? s.entities[id] : m.lastSeen;
        if (observed?.status === 'dead') return [];
        const fight = here && s.encounter?.combatants?.[id];
        const sheet = observed?.sheet, stats = sheet && deriveCharacter(sheet, content);
        return [{
            id, label: knownHandle(s, content, id), mode: m.mode, here, separated: separationNote(s,m), lastSeen: here ? null : m.lastSeen?.minute ?? null,
            hp: fight?.current?.hp ?? sheet?.hp ?? null, max: fight?.fixed?.max_hp ?? stats?.maxHp ?? null,
            mp: fight?.current?.mp ?? sheet?.mp ?? null, maxMp: fight?.fixed?.max_mp ?? stats?.maxMp ?? null,
            sta: fight?.current?.sta ?? sheet?.sta ?? null, maxSta: fight?.fixed?.max_sta ?? stats?.maxSta ?? null,
        }];
    });
    return {
        name: pc.name || 'Alaric', level: sh.level, cls: sh.class ? className(sh, content) : 'No class', power: dv.rank, guild: guildRankOf(s),
        hp: { v: sh.hp, max: dv.maxHp }, mp: { v: sh.mp, max: dv.maxMp }, sta: { v: sh.sta, max: dv.maxSta }, xp: { v: sh.xp, max: sh.level * per },
        coin: formatGold(sh.gold), gold: sh.gold,
        // User29 P28: the readable chain (Umland or town · place); the town is part of it, not a second label
        place: at && s.places[at] ? (placeTrail(s, at).join(' · ') || placeName(s, at)) : '—', town: null,
        clock: clock.split(' (')[0], dayPart: PART[dayPart(s)] || '',
        freePoints: sh.free_points || 0, offers, party, combat: !!s.encounter, dead: pc.status === 'dead', creation: s.mode === 'creation',
    };
}
