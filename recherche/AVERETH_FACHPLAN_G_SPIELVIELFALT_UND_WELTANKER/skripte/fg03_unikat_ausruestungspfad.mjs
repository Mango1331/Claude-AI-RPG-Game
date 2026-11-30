// Fachplan G · Probe FG03 – Unikatmerkmal am tatsächlichen Ausrüstungspfad (GPT-G-04), Rot/Grün.
// Läuft zweimal: gegen das unveränderte Produkt .277 (cd5a9536) und gegen eine isolierte Probekopie mit dem
// 7-Zeilen-Patch ausgaben/fg03_probe.patch (passives.js effectSources + commands.js equip übernimmt profile.trait).
// Aufruf: node skripte/fg03_unikat_ausruestungspfad.mjs <checkout>   (Produkt bzw. Probekopie)
// Geprüft mit echten Engine-Funktionen: Ausrüsten per Befehl (playerTurnV4), abgeleitete Werte (deriveCharacter),
// Kampfschnappschuss (characterCombatant/passiveSnapshot/combatPassive), Gesamtgrenzen, Ablegen, Tragen ohne Ausrüsten.
// Keine Produktänderung: die Probekopie ist ein Wegwerf-Worktree außerhalb des Repositorys.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.argv[2];
const E = (rel) => import(pathToFileURL(path.join(ROOT, 'avereth-engine', rel)).href);
const { loadProductContent, Game } = await E('tests/helpers.js');
const { applyEvent } = await E('src/state.js');
const { playerTurnV4 } = await E('src/v4/turn.js');
const { deriveCharacter } = await E('src/derived.js');
const { characterCombatant } = await E('src/combat.js');
const { combatPassive, effectErrors, qualityBudget } = await E('src/passives.js');
const { itemProfile } = await E('src/v4/items.js');
const c = await loadProductContent();

const out = { checkout: (await E('src/passives.js')).gearTraits ? 'Probekopie mit fg03_probe.patch' : 'Produkt .277 unverändert', faelle: {} };
function campaign() {
    const s = new Game(c, { seed: 11, ruleset: 2 }).state;
    s.entities.pc.sheet.class = 'mage';
    s.entities.pc.sheet.equipment = {};
    return s;
}
function giveObject(s, id, name, trait) {
    const profile = { ...itemProfile(c, { name, balance: true }), ...(trait ? { trait } : {}) };
    applyEvent(s, { t: 'object.created', d: { object: { id, name, kind: 'item', qty: 1, holder: { entity: 'pc' }, use: 'equipment', profile, rank: 'F',
        provenance: { origin: 'commission', from: 'obj.trophy', place: 'loc.glassmere', turn: 1 } } } });
}
const equip = (s, id, seq = 1) => playerTurnV4(s, c, 'I equip it', { c: true, commands: [{ seq, type: 'equip', object: id, quote: 'I equip it' }], msg: 50 + seq });
const unequip = (s, id, seq = 9) => playerTurnV4(s, c, 'I take it off', { c: true, commands: [{ seq, type: 'unequip', object: id, quote: 'I take it off' }], msg: 60 + seq });
const apply = (s, r) => { for (const e of r.events) applyEvent(s, e); };

// Merkmal nach Forschung G: ein Effekt, Budget „ordinary“
const trait = { scope: 'always', condition: null, effects: [{ kind: 'resist', damage_type: 'magical', pct: 5 }] };
out.merkmal_gueltig = effectErrors(trait, c, { per: qualityBudget(c, 'ordinary').per, effects: [1, 1] }).length === 0;

// 1 Ausrüsten per Befehl: trägt das gebuchte Ausrüstungsobjekt das Merkmal?
{
    const s = campaign();
    giveObject(s, 'obj.buckler', 'superior F-Rank shield', trait);
    const r = equip(s, 'obj.buckler');
    const ev = r.events.find((e) => e.t === 'item.equipped');
    apply(s, r);
    const snap = characterCombatant(s, 'pc', c, 'pc').fixed.passive || null;
    out.faelle.ausruesten = { equipped: !!ev, merkmal_im_event: !!ev?.d?.item?.trait, kampf_resist_magisch: snap?.resist?.magical ?? 0 };
    // 2 Ablegen: Wirkung endet
    const r2 = unequip(s, 'obj.buckler');
    apply(s, r2);
    const snap2 = characterCombatant(s, 'pc', c, 'pc').fixed.passive || null;
    out.faelle.ablegen = { unequipped: r2.events.some((e) => e.t === 'item.equipped' && e.d.item === null), kampf_resist_magisch: snap2?.resist?.magical ?? 0, objekt_behaelt_merkmal: !!s.objects['obj.buckler']?.profile?.trait };
}
// 3 Getragen im Gepäck, nicht ausgerüstet: keine Wirkung
{
    const s = campaign();
    giveObject(s, 'obj.staff', 'superior F-Rank staff', { scope: 'always', condition: null, effects: [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }] });
    out.faelle.nur_im_gepaeck = { matk: deriveCharacter(s.entities.pc.sheet, c).matk };
}
// 4 Gesamtgrenze: vier Passive reizen MATK 10 aus, Unikat +2 bleibt wirkungslos; ungenutzter Spielraum wirkt
{
    const s = campaign();
    s.entities.pc.sheet.passives = {
        a: { id: 'a', name: 'A', quality: 'legendary', scope: 'always', effects: [{ kind: 'stat_bonus', stat: 'MATK', value: 6 }] },
        b: { id: 'b', name: 'B', quality: 'rare', scope: 'always', effects: [{ kind: 'stat_bonus', stat: 'MATK', value: 4 }] },
    };
    const before = deriveCharacter(s.entities.pc.sheet, c).matk;
    giveObject(s, 'obj.staff', 'superior F-Rank staff', { scope: 'always', condition: null, effects: [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }] });
    apply(s, equip(s, 'obj.staff'));
    const withPlain = (() => { const t = campaign(); t.entities.pc.sheet.passives = s.entities.pc.sheet.passives; giveObject(t, 'obj.staff', 'superior F-Rank staff', null); apply(t, equip(t, 'obj.staff')); return deriveCharacter(t.entities.pc.sheet, c).matk; })();
    out.faelle.gesamtgrenze = { matk_ohne_stab: before, matk_stab_ohne_merkmal: withPlain, matk_stab_mit_merkmal: deriveCharacter(s.entities.pc.sheet, c).matk, lesart: 'gleich = Merkmal durch Gesamtgrenze gedeckelt' };
}
// 5 Kampfbedingtes Merkmal: wirkt nur bei erfüllter Bedingung (hp ≤ 50 %)
{
    const s = campaign();
    giveObject(s, 'obj.blade', 'superior F-Rank sword', { scope: 'combat', condition: { kind: 'hp_at_most_pct', pct: 50 }, effects: [{ kind: 'stat_bonus', stat: 'ATK', value: 2 }] });
    apply(s, equip(s, 'obj.blade'));
    const cb = characterCombatant(s, 'pc', c, 'pc');
    const full = combatPassive(c, { ...cb, current: { ...cb.current, hp: cb.fixed.max_hp } }, () => false).stat.ATK;
    const low = combatPassive(c, { ...cb, current: { ...cb.current, hp: Math.floor(cb.fixed.max_hp / 3) } }, () => false).stat.ATK;
    out.faelle.kampfbedingung = { atk_bonus_volle_lp: full, atk_bonus_unter_50: low };
}
console.log(JSON.stringify(out, null, 1));
