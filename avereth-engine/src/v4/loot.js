import { equipmentEvent, gearRoll, floorKey, mintGear } from '../gear.js';
import { coinMove } from './cash.js';
import { sharedFight } from '../combat_roles.js';
// Prototype C (4.3.0-c.6.6.4): automatic loot at the end of a fight Alaric won. A video-game comfort the engine owns:
// no "I loot the corpse", no SEARCH check, no time spent. What each foe killed in the fight leaves is credited once, in
// the events of the turn that ended the fight (event-sourced: a reload or a swipe replays those events and draws
// nothing again), deterministically from the fight and the foe (the same fight always yields the same things).
//
// - creatures: the materials of their body plan (content monsters.json loot.anchors), named after their own species,
//   carrying their Power Rank as data (object.rank) and a guide value that rises with the Rank; no coin
// - humanoid creatures (goblin, ogre): a little coin and crude gear by chance; people: the weapon and armour their sheet
//   carries, what their pack holds, and a purse that fits their station (template)
// - stacks: the same material of the same Rank is one stack (object.added); another Rank is another stack
// - never: a foe that fled, surrendered or survived, a fight Alaric fled or died in, a foe already looted, equipping
import { splitPool } from '../progression.js';
import { hash32, slug, normText } from '../util.js';
import { kindShown } from './domain.js';
import { gearProfile, gearBases, gearOfferProfile, gearOfferName, gearText } from './items.js';
import { specialReward } from './special_rewards.js';
import { lootArrows, sortOf } from './ammo.js';

const ORDER = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
/** A draw in [min, max] fixed by the fight, the foe and what is drawn. */
const roll = (key) => parseInt(hash32(key), 16);
function draw(key, [min, max]) {
    if (max <= min) return min;
    return min + (roll(key) % (max - min + 1));
}
const chance = (key, p) => (roll(key) % 1000) < Math.round(p * 1000);
const titled = (t) => String(t || '').split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
/**
 * The species a material is named after: the creature's own kind, at most its last three words ("Road Beast").
 * Build .184 (Monster A1, plan §3.1 Nr. 9 / K2): a place it is "of" is no part of its kind ("feral dog of the millpond"
 * is a Feral Dog, not "Of The Millpond"). This is an identity change of its stack (obj.loot.<species>.<material>.<rank>):
 * the same kind from two places is one stack, two kinds "of the millpond" are two; a stack held from before keeps its
 * id. With nothing left before "of the" ("of the deep") the old rule stands.
 */
export function speciesName(e, anchor) {
    const kind = String(e.species || anchor?.name?.split('/')[0] || 'creature');
    const own = kind.replace(/\s+of\s+the\s+.*$/i, '');
    const words = (own.replace(/[^A-Za-z' -]/g, ' ').trim() ? own : kind).replace(/[^A-Za-z' -]/g, ' ').trim().split(/\s+/);
    return titled(words.slice(-3).join(' '));
}
/**
 * User28 U28-15: the loot stack a world object descends from, by the ids lootEvents gives (below): a stack of one kind
 * is obj.loot.<kind>; while another holder has that id, a new one is obj.loot.<kind>.<its encounter>. The wolf pelts of
 * a second fight (obj.loot.wolf.pelt.f.enc_t61) are of the stack of the first (obj.loot.wolf.pelt.f), whoever holds
 * which. Null for anything that is no such loot stack (a thing of the story is never one, whatever its name).
 */
export function lootStackOf(o) {
    if (o?.source?.how !== 'loot' || typeof o.id !== 'string' || !o.id.startsWith('obj.loot.') || o.stack !== true) return null;
    const suffix = o.source.encounter ? `.${slug(String(o.source.encounter).replace(/\./g, '_'))}` : null;
    return suffix && o.id.endsWith(suffix) ? o.id.slice(0, -suffix.length) : o.id;
}
const valueOf = (base, rank, factor) => Math.max(1, Math.round((base || 1) * factor ** Math.max(0, ORDER.indexOf(rank))));
/**
 * Patch 7.1 / .281 Etappe 6: a looted piece of gear keeps the values it was fought with: its profile through the one
 * profile path (its own Rank, never its carrier's), named "<its Rank>-Rank <its name>", or null when it is no gear.
 */
function piece(content, label, worn, from) {
    const profile = gearProfile(content, worn);
    return profile ? { name: profile.gear_version ? worn.name : `${profile.rank}-Rank ${label}`, profile, from } : null;
}

/**
 * The events that credit Alaric the loot of this ended encounter (empty when nothing is his to take).
 * @param {object} s the state after the fight's deaths (entity.status dead) were applied
 * @param {object} content the content pack
 * @param {object} enc the terminal encounter
 * @returns {{events: object[], lines: string[]}}
 */
export function lootEvents(s, content, enc) {
    const table = content.monsters?.loot;
    const pc = enc.combatants.pc;
    if (!table || !pc || pc.current.hp===0) return {events:[],lines:[]};
    let carrier='pc';
    if (pc.current.escaped) {
        const final=enc.combatants[enc.defeated?.at(-1)]?.current.resolution;
        const actor=enc.combatants[final?.actor];
        if (!final?.observedAfterFlight || !actor || actor.current.escaped || actor.current.defeated ||
            Object.values(enc.combatants).some(c=>c.side==='hostile' && !c.current.escaped && !c.current.defeated && !c.current.surrendered))
            return {events:[],lines:[]};
        carrier=actor.id;
    }
    const factor = table.rank_value_factor || 3;
    const events = [];
    const lines = [];
    const rewards = [], rewardLines = [], seen = new Set();
    const agreements = Object.keys(enc.participation || {}).flatMap(id => {
        const member = s.party?.members[id];
        const a = s.party?.agreements[member?.agreement];
        return a?.phase === 'accepted' && a.terms.loot && (member.mode === 'follow' || pc.current.escaped && member.lastContact?.encounter===enc.id) &&
            !enc.combatants[id].current.defeated && !enc.combatants[id].current.escaped ? [a] : [];
    });
    const allocated = name => agreements.find(a => [name, name.replace(/^[A-S]-Rank /i,'')].some(n => n.toLowerCase() === a.terms.loot.goods));
    const stacks = new Map(); // stack key -> {id, name, qty, ...} gathered over all foes of this fight
    const add = (key, item, qty) => {
        if (qty <= 0) return;
        const k = `${key}.${String(item.rank || 'f').toLowerCase()}`;
        const have = stacks.get(k);
        if (have) have.qty += qty;
        else stacks.set(k, { ...item, qty });
    };
    let coin = 0;
    const items = [], finds = new Map(); // non-stacking gear
    const arrows = new Map(); // .318: bundles of arrows by sort
    for (const c of Object.values(enc.combatants)) {
        if (c.id === 'pc' || enc.participation?.[c.id] || (sharedFight(enc) && c.side !== 'hostile') || c.current.escaped || c.current.surrendered) continue;
        if (pc.current.escaped && !c.current.resolution?.observedAfterFlight) continue;
        const e = s.entities[c.id];
        if (!e || e.status !== 'dead' || e.looted) continue;
        const seed = e.special ? s.meta.seed+'|'+e.special : `${enc.id}|${c.id}`;
        if (e.kind === 'creature') {
            const prof = e.profile || {};
            const slot = e.slot;
            if (slot?.role === 'minion' && content.gear.equipment_effects.ranks.includes(prof.rank)) {
                const dungeon = s.dungeons?.[slot.dungeon];
                const floor = dungeon?.run.floors[slot.floor];
                const group = floor?.slots.find(g => g.id === slot.id);
                // Mixed boss escorts are also stamped "minion". Check the original group.
                if (group?.role === 'minion' && !group.taken && group.entities.includes(c.id) &&
                    floor.instance === slot.instance && !dungeon.gear_checks?.[slot.floor]) {
                    const key = floorKey(slot.dungeon,slot.floor);
                    const order = JSON.stringify([slot.id,c.id]);
                    if (!finds.has(key) || order < finds.get(key).order) finds.set(key,{order,e});
                }
            }
            const anchorId = prof.anchor || e.anchor;
            const anchor = content.anchors.get(anchorId);
            const rank = prof.rank || 'F';
            const level = prof.level || 1;
            const spec = table.anchors?.[anchorId];
            const species = speciesName(e, anchor);
            // User30 .289 (B3, C30-06): the material is named after one of the kind ("F-Rank Boar Hide", "Crude Goblin
            // Spear"); its stack id and species keep the recorded words (a stack held from before keeps its id)
            const one = titled(kindShown(content, species));
            const materials = Array.isArray(spec) ? spec : spec?.materials || [];
            // 4.3.0-c.6.6.5: a special organ only from a creature whose own kind or description shows it. Build .184
            // (Monster A1, plan §3.1 Nr. 7, K1): its anchor's attack is no evidence of this creature (arthropod "Bite/Sting"
            // made every beetle venomous); its full reported description (traits) is; and its own words denying the organ
            // ("hornless goat", "doe without antlers", "non-venomous grass snake") win over its kind's word (unless)
            const traits = normText([e.species, e.name, ...(e.descriptors || []), e.traits].filter(Boolean).join(' '));
            for (const m of materials) {
                if (m.unless && new RegExp(`\\b(?:${m.unless})\\b`, 'i').test(traits)) continue;
                if (m.only_if && !new RegExp(`\\b(?:${m.only_if})\\b`, 'i').test(traits)) continue;
                const name = `${rank}-Rank ${m.name.replace('{species}', one)}`;
                add(`${slug(species)}.${slug(m.key)}`, { name, rank, level, material: m.key, species, anchor: anchorId, value_gold: valueOf(m.value_gold, rank, factor) }, draw(`${seed}|${m.key}`, m.qty));
            }
            if (spec && !Array.isArray(spec) && spec.humanoid) {
                if (spec.purse_gold) coin += draw(`${seed}|purse`, spec.purse_gold);
                // Monster A2 (.186, plan §2.3, K6/D5): a profile fixed with its weapon (profile.gear) leaves that weapon when it
                // is still worth taking (salvage, D4), else a broken one and no object; whether it was used does not matter.
                // A profile fixed before A2 (no gear) keeps the old chance of its anchor's gear table
                // .281 Etappe 6 (B7; ENT-364): the piece's own Rank (gearProfile: stated with it, else F, the values of
                // its anchor's table), never the Rank of the creature that carried it
                if (prof.gear) {
                    const w = prof.gear.weapon;
                    if (w && chance(`${seed}|gear|salvage`, spec.loadout?.salvage ?? 1)) items.push(...[piece(content, w.item, { name: w.item, slot: w.slot || 'weapon', family: w.family, atk: w.atk || 0, matk: w.matk || 0 }, c.id)].filter(Boolean));
                    else if (w) lines.push(`${w.item} — broken, nothing worth taking`);
                } else for (const g of spec.gear || []) {
                    if (!chance(`${seed}|gear|${g.name}`, g.chance ?? 1)) continue;
                    const name = g.name.replace('{species}', one);
                    items.push(...[piece(content, name, { name, slot: g.slot, atk: g.atk || 0, def: g.def || 0 }, c.id)].filter(Boolean));
                }
            }
        } else if (e.kind === 'npc' && e.sheet) {
            // .281 Etappe 6 (Wirtschaftsreview B7, S3; ENT-364): what a person wore is looted as the piece it is, through
            // the one profile path (src/v4/items.js gearProfile): its own snapshot, Rank, quality and values, never the
            // Rank of the one who wore it (until .280: generated.rank, an F starter sword of a Level 16 person "E-Rank",
            // 200 cp). A piece an object stands behind is that object: it changes hands, it is not copied.
            for (const slot of ['weapon', 'armor', 'offhand', 'clothing']) {
                const g = e.sheet.equipment?.[slot];
                const name = typeof g === 'string' ? content.items.get(g)?.name : g?.name;
                if (!g || /improvised|unarmed|fists?/i.test(name || '')) continue;
                const own = typeof g === 'object' && g.object ? s.objects?.[g.object] : null;
                if (own) {
                    if (own.holder?.entity !== c.id) continue;
                    events.push(equipmentEvent(s,content,c.id,slot,null));
                    events.push({ t: 'object.moved', d: { id: own.id, to: { entity: carrier } } });
                    lines.push(own.name);
                    continue;
                }
                const p = piece(content, titled(name), g, c.id);
                if (p) items.push(p);
            }
            for (const [item, qty] of Object.entries(e.sheet.inventory || {})) {
                if (qty > 0 && content.items.get(item)) events.push({ t: 'item.changed', d: { id: carrier, item, qty, why: `loot: ${e.name || 'the fallen'}` } });
            }
            const purse = e.sheet.gold > 0 ? [e.sheet.gold, e.sheet.gold] : table.purse_cp_by_template?.[e.template] || [0, 5];
            coin += draw(`${seed}|purse`, purse);
        }
        // Patch 8: a Dungeon's guardian or boss may leave a Return Stone (src/v4/living.js), by its role's chance
        const stone = content.rules.living?.return_stone;
        const p = e.slot && stone ? stone[e.slot.role] : 0;
        if (p && chance(`${seed}|return_stone`, p)) {
            const id = `obj.loot.return_stone.${slug(enc.id.replace(/\./g, '_'))}.${slug(c.id.replace(/\./g, '_'))}`;
            if (!s.objects?.[id]) {
                events.push({ t: 'object.created', d: { object: { id, name: stone.name, kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: carrier }, marks: [], for_quests: [], source: { turn: s.turn, how: 'loot', encounter: enc.id },
                    return_stone: true, use: 'consumable', value_gold: stone.value_gold, text: stone.text } } });
                lines.push(stone.name);
            }
        }
        // .318 (Munition): one that fought with a bow may leave a bundle of better arrows of its Rank beside its pack
        const bundle = c.fixed?.weapon_family === 'bow' ? lootArrows(content, s, { seed, rank: c.fixed.rank || e.profile?.rank || 'F', type: c.fixed.type }) : null;
        if (bundle) { const have = arrows.get(bundle.key); if (have) have.qty += bundle.qty; else arrows.set(bundle.key, { ...bundle }); }
        const reward = specialReward(s, content, enc, e, seen, carrier);
        if (reward) {
            events.push(...reward.events);
            rewards.push({foe: c.id, ...reward.meta, objects: reward.objects.map(o => o.id)});
            rewardLines.push(...reward.lines);
        }
        events.push({ t: 'entity.updated', d: { id: c.id, set: { looted: enc.id, ...(reward ? {reward: reward.meta} : {}) } } });
    }
    // Resolve only after the usual eligibility and ownership checks. A miss is a booked result too.
    for (const [key,{e}] of finds) {
        const {dungeon:id,floor} = e.slot;
        // A pre-upgrade looted group is already spent. No retrospective bonus in a continued campaign.
        const groups = s.dungeons[id].floors[floor].slots;
        const prior = Object.values(s.entities).some(old=>old.looted && old.slot?.dungeon===id
            && Number(old.slot.floor)===Number(floor) && groups.some(g=>g.id===old.slot.id && g.role==='minion'));
        const unique = content.equipment.anchors.get(key);
        let piece = null;
        if (!prior && (unique || gearRoll(s.rng?.seed,key,'floor.v1') < content.gear.equipment_effects.floor_chance)) {
            const all = gearBases(content).map(x => x.id);
            const themed = content.monsters.loot.special.theme_pool[e.profile.anchor]?.filter(x => all.includes(x));
            const pool = (themed?.length ? themed : all).slice().sort();
            const base = unique?.base || pool[Math.floor(gearRoll(s.rng?.seed,key,'base.v1')*pool.length)];
            const p = gearOfferProfile(content,{base,rank:unique?.rank || e.profile.rank,quality:unique?.quality || 'superior'});
            const profile = mintGear(content,s,p,{kind:'dungeon',key,base,unique,label:`${s.dungeons[id].name} · level ${floor}`});
            piece = profile.piece_id;
            items.push({name:unique?.name || gearOfferName(profile),profile,from:e.id});
        }
        events.push({t:'dungeon.gear_checked',d:{id,floor,turn:s.turn,piece}});
    }
    for (const [k, m] of stacks) {
        const a = allocated(m.name);
        const base = `obj.loot.${k}` + (a ? '.'+a.id : '');

        const held = s.objects?.[base];
        const source = { turn: s.turn, how: 'loot', encounter: enc.id };
        if (held && held.holder?.entity === (a?.terms.loot.kind === 'item' ? a.who : carrier)) events.push({ t: 'object.added', d: { id: base, qty: m.qty } });
        else {
            const id = held ? `${base}.${slug(enc.id.replace(/\./g, '_'))}` : base;
            events.push({ t: 'object.created', d: { object: { id, name: m.name, kind: 'resource', stack: true, qty: m.qty, unit: null, holder: { entity: carrier }, marks: [], for_quests: [], source,
                rank: m.rank, level: m.level, material: m.material, species: m.species, anchor: m.anchor, value_gold: m.value_gold } } });
        }
        lines.push(`${m.name} ×${m.qty}`);
    }
    for (const [i, g] of items.entries()) {
        const id = `obj.loot.${slug(enc.id.replace(/\./g, '_'))}.${slug(g.from.replace(/\./g, '_'))}.${i + 1}`;
        if (s.objects?.[id]) continue;
        const p = g.profile;
        events.push({ t: 'object.created', d: { object: { id, name: g.name, kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: carrier }, marks: [], for_quests: [], source: { turn: s.turn, how: 'loot', encounter: enc.id },
            rank: p.rank, gear: { slot: p.slot, atk: p.atk || 0, matk: p.matk || 0, def: p.def || 0, mdef: p.mdef || 0 },
            // Patch 7.1: the piece's own values as its profile (what it is worth, what it needs), fixed now
            use: 'equipment', profile: p } } });
        lines.push(p.gear_version ? g.name + " · " + gearText(p) : g.name);
    }
    for (const [key, b] of arrows) {
        // the plain arrow is the sheet's template (its line comes with the other template items below)
        if (!b.profile) { events.push({ t: 'item.changed', d: { id: carrier, item: key, qty: b.qty, why: 'loot: arrows' } }); continue; }
        const same = Object.values(s.objects || {}).find((o) => o.holder?.entity === carrier && o.profile?.kind === 'ammo' && sortOf(content, o.profile) === key);
        if (same) events.push({ t: 'object.added', d: { id: same.id, qty: b.qty } });
        else {
            const id = `obj.loot.${slug(enc.id.replace(/\./g, '_'))}.arrows.${slug(key.replace(/[:+]/g, '_'))}`;
            if (s.objects?.[id]) continue;
            events.push({ t: 'object.created', d: { object: { id, name: b.name, kind: 'item', stack: true, qty: b.qty, unit: null, holder: { entity: carrier }, marks: [], for_quests: [],
                source: { turn: s.turn, how: 'loot', encounter: enc.id }, use: 'consumable', profile: b.profile, value_gold: b.profile.value_gold } } });
        }
        lines.push(`${b.name} ×${b.qty}`);
    }
    if (coin > 0) {
        const present=Object.keys(enc.participation || {}).filter(id=>{
            const c=enc.combatants[id], interval=enc.participation[id];
            return !c.current.defeated && !c.current.escaped && (interval.qualified || (interval.to ?? enc.pending_xp)>interval.from);
        });
        const recipients=present.some(id=>s.party?.members[id]?.standard) && present.includes(carrier) ? present : [carrier];
        for(const [id,amount] of Object.entries(splitPool(coin,recipients))) if(amount) {
            events.push(coinMove(s,{id,delta:amount,why:'loot',base:s.entities[id].sheet.gold || 0}));
            lines.push(recipients.length===1 ? amount+' gold' : amount+' gold → '+s.entities[id].name);
        }
    }
    for (const e of events) {
        const obj = e.d.object;
        if (e.t === 'object.created') {
            const a = allocated(obj.name);
            if (a?.terms.loot.kind === 'item') {
                obj.holder = {entity:a.who};
                lines.push(obj.name+' → '+s.entities[a.who].name);
            }
            if (a?.terms.loot.kind === 'proceeds') obj.source = {...obj.source, proceeds:a.id};
        } else if (e.t === 'item.changed') {
            const a = allocated(content.items.get(e.d.item)?.name || e.d.item);
            if (a?.terms.loot.kind === 'item') e.d.id = a.who;
            if (a?.terms.loot.kind === 'proceeds') {
                const {item,qty}=e.d;
                const id='obj.loot.'+slug(enc.id)+'.'+item+'.'+events.indexOf(e);
                e.t='object.created';
                e.d={object:{id,kind:'item',name:content.items.get(item).name,stack:qty>1,qty,holder:{entity:carrier},
                    source:{how:'loot',item,encounter:enc.id,proceeds:a.id}}};
                lines.push(e.d.object.name+' ×'+qty);
            }
        } else if (e.t === 'object.moved' && e.d.to?.entity === carrier) {
            // .281 Etappe 6: a worn piece an object stands behind goes where an agreement on that item gives it
            const a = allocated(s.objects[e.d.id].name);
            if (a?.terms.loot.kind === 'item') {
                e.d.to = {entity:a.who};
                lines.push(s.objects[e.d.id].name+' → '+s.entities[a.who].name);
            }
            // .282 K7 (GPT-281-E6-04): the sale of a worn piece under a proceeds agreement is that agreement's, as for loot
            // made anew (its source names it: trade.js reads source.proceeds)
            if (a?.terms.loot.kind === 'proceeds') e.d.proceeds = a.id;
        }
    }
    for (const e of events.filter((x) => x.t === 'item.changed')) lines.push(`${content.items.get(e.d.item)?.name || e.d.item} ×${e.d.qty}`);
    // Names come from actual inventory writes, never headers, comparisons, broken gear or coin text.
    const grantNames = [...new Set(events.flatMap(e => e.t === 'object.created' ? [e.d.object.name]
        : e.t === 'object.added' || e.t === 'object.moved' ? [s.objects[e.d.id].name]
        : e.t === 'item.changed' ? [content.items.get(e.d.item)?.name || e.d.item] : []))];
    if (carrier!=='pc' && lines.length) lines.unshift('Collected by '+s.entities[carrier].name);
    return { events, lines, grantNames, rewards, rewardLines };
}

/** "loot the beast", "search the bodies", "skin the wolf": what the engine already credited at the fight's end. */
export const LOOT_WORDS = /\b(?:loot\w*|plunder\w*|corpses?|bod(?:y|ies)|carcass(?:es)?|remains|skin(?:s|ning)?|pelts?|hides?|fangs?|claws?|harvest\w*|dead (?:beast|wolf|wolves|creature|bandits?|goblins?))\b/i;
/** The foes here whose loot the engine credited already (their remains hold nothing more for him). */
export const lootedHere = (s) => (s.scene?.present || []).filter((id) => s.entities?.[id]?.looted);

/**
 * User29 P33 (#136: two Stamina Tonics of the special reward in his pack, and "two small stoppered vials" the story laid
 * beside the dead chief made a second object on the ground): the things the engine's fight end created this turn, its
 * special reward and its loot objects, with id, name, units and holder. Read from the state, nothing new is stored.
 * @param untold the grants of local fight ends since the last told reply (combat_director.js untoldGrants)
 * @returns {{id: string, name: string, qty: number, holder: object|null, kind: string, use: string|null, gone?: true}[]}
 */
export function engineGrants(s, untold = []) {
    const o = s?.last?.outcome;
    if (!o?.ended && !untold.length) return [];
    const ids = new Set(o?.ended ? (o.rewards || []).flatMap((r) => r.objects || []) : []);
    if (o?.ended) for (const x of Object.values(s.objects || {})) if (x?.source?.how === 'loot' && x.source.turn === s.turn) ids.add(x.id);
    const now = [...ids].map((id) => s.objects?.[id]).filter((x) => x && !x.holder?.consumed)
        .map((x) => ({ id: x.id, name: x.name, qty: x.qty ?? 1, holder: x.holder, kind: x.kind || 'item', use: x.use || null }));
    // Kampfregie (.303): what the fight ends of local rounds since the last told reply granted (combat_director.js
    // untoldGrants), as each booked it (grantSnapshot), counts as this turn's grant: the reply that tells them books none
    // again. Spent, sold or handed on since (gone: used up, or no longer with the one it was granted to), it is still
    // that grant: the reply's telling of it is no new find either
    const past = untold.filter((g) => g?.id && !ids.has(g.id)).map((g) => {
        const x = s.objects?.[g.id];
        const gone = !x || !!x.holder?.consumed || (!!g.holder?.entity && x.holder?.entity !== g.holder.entity);
        return { id: g.id, name: g.name ?? x?.name ?? g.id, qty: g.qty ?? 1, holder: gone ? null : x.holder, kind: g.kind || 'item', use: g.use ?? null, ...(gone ? { gone: true } : {}) };
    });
    return [...now, ...past];
}

/** The engine's grants of this turn by name: "2× fine F-Rank Stamina Tonic (obj.a, obj.b)". */
export function engineGrantGroups(grants) {
    const by = new Map();
    for (const g of grants) {
        const k = normText(g.name);
        const x = by.get(k) || { name: g.name, qty: 0, ids: [], kind: g.kind, use: g.use };
        x.qty += g.qty;
        x.ids.push(g.id);
        by.set(k, x);
    }
    // Kampfregie: a group whose every grant was spent, sold or handed on since its fight end says so (gone)
    return [...by.values()].map((x) => (x.ids.every((id) => grants.find((g) => g.id === id)?.gone) ? { ...x, gone: true } : x));
}
