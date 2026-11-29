// E3 (UI masterplan §6.4): the display panes "Aufträge", "Anwesende", "Inventar" and "Charakter" as pure functions of
// the projected state: only what the HUD, #quests, #bag and #npc already show the player. The actions they offer are the
// existing ones (a travel draft to a goal, "Benutzen" of an item the combat composer offers, #equip, the "Take…" draft
// for the ground); the typed actions of E6–E8 come on top later. No DOM, no write, nothing hidden.
import { contracts, placeName } from '../../v4/domain.js';
import { questVisible } from '../../content.js';
import { contractReady, readyText, goalText } from '../../v4/guild.js';
import { sceneHandle, sideOf } from '../../v4/scene_handles.js';
import { statusOf, truth } from '../../knowledge.js';
import { groundAccess, featuresAt } from '../../v4/features.js';
import { carriedObjects, heldUnits } from '../../v4/trade.js';
import { useOf, profileOf, equipmentComparison } from '../../v4/items.js';
import { characterRows } from '../../hud.js';
// the HUD's own reading of awareness (src/hud.js): one of the three the engine records, else unknown
const awarenessOf = (s, id) => (['aware', 'unaware', 'suspicious'].includes(s.scene.awareness?.[id]) ? s.scene.awareness[id] : 'unknown');

/** Active contracts and quests: title, state, the goal and whether it is ready (the engine's own count). */
export function questsModel(s, content) {
    const out = [];
    for (const q of Object.values(s.quests || {}).filter((x) => questVisible(s, x) && ['active', 'offered'].includes(x.status))) {
        const guild = q.kind === 'guild_contract';
        const ready = guild && q.status === 'active' ? contractReady(s, content, q, { c: true }) : null;
        const target = q.hunt?.at || q.clear?.dungeon || null;
        out.push({ id: q.id, title: q.title, status: q.status, rank: q.rank || null, guild, ready: !!ready?.ok,
            readyText: guild && q.status === 'active' ? readyText(s, content, q, { c: true }) : null,
            goal: guild ? goalText(s, content, q, { danger: true }).replace(/^ — /, '') : (q.desired_end_state || ''),
            reward: Number.isInteger(q.payout_cp) ? q.payout_cp : null, target: target && s.places[target] ? target : null,
            targetName: target && s.places[target] ? placeName(s, target) : null });
    }
    return out;
}

/** People and creatures of the scene as the HUD shows them; the ground's free objects; the known features here. */
export function presentModel(s, content) {
    const people = (s.scene?.present || []).filter((id) => id !== 'pc' && s.entities[id]).map((id) => {
        const e = s.entities[id];
        const dead = statusOf(s, id) === 'dead';
        const role = e.kind === 'npc' ? truth(s, id, 'occupation')[0]?.o || null : null;
        const member = s.party?.members?.[id];
        return { id, label: sceneHandle(s, content, id), kind: e.kind, role, dead, hostile: !dead && sideOf(s, id) === 'hostile',
            band: dead ? null : s.scene.positions?.[id]?.band || null, awareness: dead ? null : awarenessOf(s, id),
            party: member && member.mode !== 'left' ? member.mode : null };
    });
    const ground = Object.values(s.objects || {}).filter((o) => groundAccess(s, o).ok)
        .map((o) => ({ id: o.id, name: o.name, qty: o.qty ?? 1, unit: o.unit || null }));
    const features = featuresAt(s, s.scene?.at).filter((f) => !f.hidden).map((f) => ({ id: f.id, name: f.name, kind: f.kind, status: f.status }));
    return { people, ground, features };
}

const CATEGORY = [['equipment', 'Ausrüstung'], ['consumable', 'Verbrauchsgüter'], ['food', 'Nahrung'], ['tool', 'Werkzeug und Sonstiges']];

/** What he carries, by kind, with the units he holds; what he wears; his coin. Actions: the existing ones only. */
export function inventoryModel(s, content, { usable = [] } = {}) {
    const sh = s.entities.pc.sheet;
    const worn = Object.entries(sh.equipment || {}).map(([slot, r]) => ({ slot, name: typeof r === 'string' ? content.items.get(r)?.name || r : r?.name || String(r) }));
    const can = new Set(usable);
    const items = carriedObjects(s, content).map((o) => {
        const units = heldUnits(s, o.id);
        const use = useOf(content, o);
        const quest = !!o.for_quests?.length;
        const p = profileOf(content, o);
        return { id: o.id, name: o.name, units, use, quest, usable: can.has(o.id), equippable: use === 'equipment' && !!p,
            compare: use === 'equipment' && p ? equipmentComparison(s, content, p) || null : null };
    }).filter((x) => x.units > 0);
    const groups = CATEGORY.map(([key, label]) => ({ key, label, items: items.filter((x) => (key === 'tool' ? !['equipment', 'consumable', 'food'].includes(x.use) : x.use === key)) }))
        .filter((g) => g.items.length);
    return { worn, groups, coin_cp: sh.coin_cp, count: items.length };
}

const SHEET_LABEL = { Level: 'Stufe', Resources: 'Ressourcen', Stats: 'Werte', Combat: 'Kampfwerte', Skills: 'Fähigkeiten', Passives: 'Passive', Equipped: 'Ausgerüstet', Carried: 'Mitgeführt', Coin: 'Münzen', Quests: 'Aufträge', Effects: 'Effekte' };
/** The character sheet as the HUD's own rows, with German labels. */
export function sheetModel(s, content) {
    const rows = characterRows(s, content, { showFreePoints: true }).map(([k, v]) => ({ key: k, label: SHEET_LABEL[k] || k, value: v }));
    return { rows, freePoints: s.entities.pc.sheet.free_points || 0 };
}
