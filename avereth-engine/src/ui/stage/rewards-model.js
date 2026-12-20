import {growthOffers} from '../model/growth.js';
import {gearFeature} from '../../gear.js';
import {equipmentComparison} from '../../v4/items.js';
// Display projections for the player, based on a single already committed message.
// No award tables, no dice, no use of narrative predictions or NPC inventories.
import { armorLine, itemOf, rankOf } from '../../derived.js';
import { skillOf, questVisible } from '../../content.js';
import { guildRankOf } from '../../hud.js';
import { knownPlace } from '../../v4/place_book.js';
import { membership, placeName } from '../../v4/domain.js';
import { carriedObjects, heldUnits } from '../../v4/trade.js';
import { visibleToPc } from '../../party_line.js';
import { adminBlocked } from '../../v4/native_actions.js';
import { portrait } from './portraits.js';

const gearSlots = ['weapon', 'armor', 'shield', 'offhand'];
function emblem(o, p = o.profile || o) {
    if (o.return_stone || /\bskill stone\b/i.test(o.name)) return 'stone';
    if (p.family === 'focus' || /staff|wand|focus/i.test(o.name)) return 'staff';
    if (p.slot === 'shield' || p.slot === 'offhand') return 'shield';
    if (p.slot === 'armor') return 'armor';
    if (p.slot === 'weapon') return 'blade';
    if (p.kind === 'skill_source') return 'book';
    return 'chest';
}
function values(p) {
    return ['atk', 'matk', 'def', 'mdef'].filter(k => Number.isFinite(p[k]) && p[k] !== 0)
        .map(k => k.toUpperCase() + ' ' + (p[k] > 0 ? '+' : '') + p[k]).join(' · ');
}

export function gearSummary(s, content) {
    if (!content || !s?.entities?.pc?.sheet) return [];
    const eq = s.entities.pc.sheet.equipment || {};
    return gearSlots.flatMap(slot => {
        if (!eq[slot] || (typeof eq[slot] === 'string' && !content.items.has(eq[slot]))) return [];
        const gear = itemOf(eq[slot], content);
        if (!gear.name || gear.hidden) return [];
        const armor=armorLine(gear,s.entities.pc.sheet,content,{compact:true});
        return [{ slot, name: gear.name, ...(armor?{brief:[values(gear),armor].filter(Boolean).join(' · ')}:{}), icon: emblem(gear, { ...gear, slot }), effects: [values(gear),armorLine(gear,s.entities.pc.sheet,content),gearFeature(gear.profile)].filter(Boolean).join(' · ') }];
    });
}

// A stack may be extended instead of a new object being created. Compare only
// the two carried inventories. A change of holder by itself proves no reward.
function gainedItems(before, after, events, content) {
    const created = new Set(events.filter(e => e.t === 'object.created' && e.d.object?.holder?.entity === 'pc')
        .map(e => e.d.object.id));
    return carriedObjects(after, content).flatMap(o => {
        if (!o.name || o.hidden) return [];
        const count = heldUnits(after, o.id) - heldUnits(before, o.id);
        if (count < 1) return [];
        const p = o.profile || {};
        const special = created.has(o.id) && (o.source?.how === 'special_reward' || !!p.origin?.unique_id);
        return [{ name: o.name, count, icon: emblem(o), special, quality: p.quality, rank: p.rank || o.rank,
            effects: p.gear_version ? equipmentComparison(after,content,p) : values(p), worth: p.value_gold ?? o.value_gold }];
    });
}

// A use alone earns nothing here. Match the combat receipt to the folded
// skill and keep the original threshold even when the gain crosses it.
function fightProgress(player, encounterId, skills) {
    const rows = new Map();
    for (const { t, d } of player) {
        if (t !== 'skill.progress' || !d.key?.startsWith(`fight:${encounterId}:`)) continue;
        const { skill, name, from, to, need } = d;
        const booked = skills?.[skill];
        if (!booked || booked.prof !== to?.prof || booked.pp !== to?.pp || !name ||
            ![need, from?.prof, from?.pp, to?.prof, to?.pp].every(Number.isInteger) ||
            need <= 0 || from.pp < 0 || from.pp >= need || to.pp < 0 || to.pp >= need) continue;
        rows.set(skill, { name, from, to, need });
    }
    return [...rows.values()];
}

export function rewardModel({ before, after, events = [] }, content) {
    const old = before?.entities?.pc?.sheet, sh = after?.entities?.pc?.sheet;
    if (!old || !sh || !events.length || after.entities.pc.status === 'dead') return null;
    const player = events.filter(e => e.d?.id === 'pc');
    const xp = player.filter(e => e.t === 'xp.changed').reduce((n, e) => n + (e.d.amount || 0), 0);
    const gold = player.some(e => e.t === 'coin.changed') ? sh.gold - old.gold : 0;
    const levels = player.filter(e => e.t === 'level.up').map(e => e.d.level);
    const rank = levels.length && rankOf(sh.level, content) !== rankOf(old.level, content) ? rankOf(sh.level, content) : null;
    const guild = guildRankOf(after) !== guildRankOf(before) ? guildRankOf(after) : null;
    const registered = !membership(before) && !!membership(after) && events.some(e => e.t === 'guild.registered');
    const learned = [];
    for (const e of events) if (e.t==='growth.noted') for (const note of e.d.links || []) {
        const entry=after.growth?.links?.[note.pairKey];
        if (entry?.earned && !before.growth?.links?.[note.pairKey]?.earned)
            learned.push(['Link earned · choose in Growth',note.definitionRefs.map(r=>skillOf(content,r.id,after)?.name).join(' ↔ ')]);
    }
    for (const { t, d } of player) {
        if (t === 'class.evolved' && sh.evolution?.name) learned.push(['Class progression', sh.evolution.name]);
        if (t === 'passive.gained' && sh.passives?.[d.passive]) learned.push(['New passive', sh.passives[d.passive].name]);
        if (t === 'skill.learned' || t === 'skill.evolved') {
            const id = d.skill || d.to;
            const name = sh.skills?.[id] && skillOf(content, id, after)?.name;
            if (name) learned.push([t === 'skill.evolved' ? 'Evolved' : 'New skill', name]);
        }
    }
    const offers = events.some(e => e.t === 'decision.opened' && ['class','skill','passive'].includes(e.d.decision?.kind));
    const quest = events.find(e => e.t === 'quest.status' && e.d.to === 'completed')?.d.id;
    const completed = quest && after.quests[quest] && questVisible(after, after.quests[quest]) ? after.quests[quest].title : null;
    const taken = events.find(e => e.t === 'quest.status' && e.d.to === 'active' && e.d.taker === 'pc')?.d.id;
    const job = taken && after.quests[taken];
    const accepted = job?.status === 'active' && questVisible(after, job) ? job.title : null;
    const slip = !!accepted && events.some(e => {
        const o = e.t === 'object.created' && after.objects[e.d.object.id];
        return o && !o.hidden && o.holder?.entity === 'pc' && o.source?.how === 'guild' && o.for_quests?.includes(taken);
    });
    const floor = events.find(e => e.t === 'dungeon.cleared' && e.d.credit === 'pc')?.d;
    const dungeon = floor && knownPlace(after, floor.id) ? { name: placeName(after, floor.id), floor: floor.floor } : null;
    const ended = events.find(e => e.t === 'encounter.ended')?.d;
    const end = ended?.summary;
    const victory = !!end && !end.pc_dead && !end.pc_escaped && end.reason !== 'negotiated' &&
        !end.escaped?.some(id => visibleToPc(after, id)) && !!end.defeated?.some(id => visibleToPc(after, id));
    // Same visibility and combatant evidence as boss music, restricted to defeated foes.
    const choices = offers || victory || levels.length ? growthOffers(after,content).flatMap(o=>o.options || [o]) : [];
    const encounter = victory && (events.find(e => e.t === 'encounter.started' && e.d.encounter.id === ended.id)?.d.encounter || before.encounter);
    const foes = encounter && encounter.id === ended.id ? end.defeated.filter(id =>
        visibleToPc(after, id) && encounter.combatants[id]?.side === 'hostile').map(id => encounter.combatants[id].fixed?.type) : [];
    const boss = foes.includes('boss'), elite = !boss && foes.includes('elite');
    // A handover can move only part of a stack into a new object. Don't turn
    // a drop on the ground, concealed holder or reverted move into a receipt.
    let transfer = false, received = false;
    for (const { t, d } of events) {
        if (t !== 'object.moved') continue;
        const from = before.objects?.[d.id], to = after.objects?.[d.split || d.id];
        const giver = from?.holder?.entity, taker = to?.holder?.entity;
        if (!giver || !taker || giver === taker || taker !== d.to?.entity || from.hidden || to.hidden) continue;
        if (giver === 'pc' && visibleToPc(after, taker)) transfer = true;
        if (taker === 'pc' && visibleToPc(before, giver)) received = true;
    }
    const loot = events.some(e => e.t === 'object.created' && e.d.object?.holder?.entity === 'pc' &&
        !e.d.object.hidden && ['special_reward', 'loot'].includes(e.d.object.source?.how));
    if (!victory && !levels.length && !completed && !accepted && !dungeon && !xp && !gold && !guild &&
        !registered && !learned.length && !offers && !transfer && !received && !loot) return null;
    const items = end || gold || loot || completed || received || registered ? gainedItems(before, after, events, content) : [];
    const special = items.find(o => o.special && o.effects) || items.find(o => o.special);
    const progress = victory ? fightProgress(player, ended.id, sh.skills) : [];
    // GV-08 (.317): a technique he used without PP, and the engine's reason (shown once, with this fight's card)
    const missed = victory ? (end.pp_missed || []).filter(m => typeof m?.name === 'string' && typeof m.why === 'string').map(m => ({ name: m.name, why: m.why })) : [];
    // .318 (Arrow Recovery): the arrows of this fight he may gather now (one action for all; gone once he leaves)
    // U38-06 (.321): also "0 of 3" (none came back), and why he cannot gather them yet while foes are at hand
    const back = events.find(e => e.t === 'ammo.recoverable')?.d;
    const lying = back && after.arrows_lying?.at === after.scene?.at ? after.arrows_lying.arrows : [];
    const got = (back?.arrows || []).reduce((n, a) => n + (a.qty || 0), 0);
    // gathered already or left behind: the plate offers nothing more (only "0 of N" stays a plain count)
    const arrows = back && (lying.length || !got) ? { n: lying.reduce((n, a) => n + (a.qty || 0), 0), got, fired: Math.max(back.fired ?? got, got),
        text: lying.map(a => `${a.qty} ${a.name}`).join(', '), blocked: adminBlocked(after) ? 'Not while foes are at hand' : null } : null;
    const hero = portrait(after, [], { id:'pc', kind:'pc', role:sh.class }, content);
    return { xp, gold, items, special, victory, boss, elite, hero, dungeon, completed, accepted, slip, learned, guild, registered, rank, choices, offers: choices.length > 0, transfer, received,
        progress, missed, levels, prior: old.level, free: sh.free_points || 0, arrows };
}

/**
 * U38-06 (.321): the short notice when he leaves a place where arrows of his last fight still lay ("3 arrows left
 * behind … gone"); null when he gathered them, stays, or none lay there. A toast only, never a dialog.
 */
export function arrowsLeft(before, after, events = []) {
    const l = before?.arrows_lying;
    if (!l?.arrows?.length || l.at !== before.scene?.at || after?.scene?.at === l.at || events.some(e => e.t === 'ammo.recovered')) return null;
    const n = l.arrows.reduce((k, a) => k + (a.qty || 0), 0);
    return `${n} ${n === 1 ? 'arrow' : 'arrows'} left behind (${l.arrows.map(a => `${a.qty} ${a.name}`).join(', ')}): lost.`;
}
