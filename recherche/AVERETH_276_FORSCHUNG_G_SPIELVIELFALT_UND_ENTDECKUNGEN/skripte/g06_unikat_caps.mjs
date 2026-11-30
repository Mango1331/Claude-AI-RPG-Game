// Forschung G · Prototyp G06 – Einzigartige Ausrüstung unter den gemeinsamen Effektgrenzen der Engine.
// Frage: Kann ein besonderes Stück („Unikat“, z. B. aus einem Erstsieg, einem Hort oder einer Anfertigung) ein kleines
// eigenes Merkmal tragen, ohne eine parallele Bonusengine (Kanon §8) und ohne frei erfundene Modellwirkung?
// Methode: Die .276-Funktionen effectErrors (geschlossenes Effektvokabular, gemeinsam von Passiven und Klassenmerkmalen
// genutzt) und passiveTotals (gemeinsame Gesamtgrenzen) werden unverändert aufgerufen. Ein Unikatmerkmal wird als dritte
// Effektquelle neben Passiven und Klassenmerkmal nachgebildet (Kopie im Prüfbogen, keine Produktänderung).
import { content, engine, versionOf } from './g_lib.mjs';

const c = await content();
const { effectErrors, passiveTotals, qualityBudget, passiveRules } = await engine('src/passives.js');
const out = { version: await versionOf(), frage: 'Unikatmerkmale im geschlossenen Effektvokabular und unter gemeinsamen Caps', fälle: [] };

// Hypothese: ein Unikat erhält höchstens EIN Merkmal mit dem Budget „ordinary“ (F) bzw. „rare“ (außergewöhnliche
// Herkunft); kein eigenes Budget über Passiven hinaus. Nur 'always' (dauerhaft getragen) oder 'combat'.
const budgets = {
    unikat_gewoehnlich: { per: qualityBudget(c, 'ordinary').per, effects: [1, 1] },
    unikat_aussergewoehnlich: { per: qualityBudget(c, 'rare').per, effects: [1, 1] },
};
const candidates = [
    ['Schildbuckel der Glimmer-Königin (Erstsieg-Trophäe verarbeitet)', 'unikat_gewoehnlich', { scope: 'always', effects: [{ kind: 'resist', damage_type: 'magical', pct: 5 }] }],
    ['Stab mit Kristallkern (Anfertigung aus Glimmer-Kristall)', 'unikat_gewoehnlich', { scope: 'always', effects: [{ kind: 'cost_reduction', resource: 'mp', pct: 5 }] }],
    ['Klinge des Palisadenhäuptlings, „in Not geschärft“', 'unikat_gewoehnlich', { scope: 'combat', condition: { kind: 'hp_at_most_pct', pct: 50 }, effects: [{ kind: 'stat_bonus', stat: 'ATK', value: 2 }] }],
    ['Ossuarkönig-Reif (Hortfund, außergewöhnlich)', 'unikat_aussergewoehnlich', { scope: 'always', effects: [{ kind: 'max_bonus', resource: 'mp', value: 25 }] }],
    // absichtlich ungültig: zu stark, zwei Merkmale, freie Erfindung, Kernwert für Kampf-Scope
    ['UNGÜLTIG: ATK +8 an gewöhnlichem Unikat', 'unikat_gewoehnlich', { scope: 'always', effects: [{ kind: 'stat_bonus', stat: 'ATK', value: 8 }] }],
    ['UNGÜLTIG: zwei Merkmale', 'unikat_gewoehnlich', { scope: 'always', effects: [{ kind: 'resist', damage_type: 'physical', pct: 5 }, { kind: 'max_bonus', resource: 'hp', value: 10 }] }],
    ['UNGÜLTIG: „verleiht eine Extraaktion“ (Modellerfindung)', 'unikat_aussergewoehnlich', { scope: 'combat', effects: [{ kind: 'extra_action', value: 1 }] }],
    ['UNGÜLTIG: Kernwert nur im Kampf', 'unikat_aussergewoehnlich', { scope: 'combat', effects: [{ kind: 'core_stat_bonus', stat: 'STR', value: 2 }] }],
];
for (const [name, b, def] of candidates) {
    const errors = effectErrors(def, c, budgets[b]);
    out.fälle.push({ name, budget: b, gültig: errors.length === 0, fehler: errors });
}

// Gemeinsame Grenzen: Ein Mage mit vier Passiven, die ATK/MATK bereits ausreizen, legt ein Unikat mit MATK +2 an.
const total = passiveRules(c).total;
const passive = (id, quality, effects) => ({ id, name: id, quality, scope: 'always', effects });
const sheet = {
    passives: {
        a: passive('a', 'legendary', [{ kind: 'stat_bonus', stat: 'MATK', value: 6 }]),
        b: passive('b', 'rare', [{ kind: 'stat_bonus', stat: 'MATK', value: 4 }]),
        c: passive('c', 'rare', [{ kind: 'resist', damage_type: 'magical', pct: 10 }]),
        d: passive('d', 'ordinary', [{ kind: 'max_bonus', resource: 'mp', value: 10 }]),
    },
};
const before = passiveTotals(sheet, c);
const withItem = { passives: { ...sheet.passives, unikat: passive('unikat', 'item', [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }, { kind: 'resist', damage_type: 'magical', pct: 5 }]) } };
const after = passiveTotals(withItem, c);
out.gemeinsame_grenzen = {
    gesamtgrenzen: total,
    vorher: { MATK: before.stat.MATK, resist_magical: before.resist.magical, max_mp: before.max.mp },
    mit_unikat: { MATK: after.stat.MATK, resist_magical: after.resist.magical, max_mp: after.max.mp },
    lesart: 'Liegt das Unikatmerkmal in derselben Quelle wie Passive/Klassenmerkmal (effectSources), kann es die Gesamtgrenze nicht überschreiten: MATK bleibt bei der Grenze, nur ungenutzter Spielraum (Resistenz) wirkt.',
};

// Vergleich mit der heutigen Qualitätsstufe: was „exceptional“ an reinem Zahlenwert bereits gibt.
const q = c.gear.instances.quality.map((x) => ({ stufe: x.tier, faktor: x.power, wörter: x.words.slice(0, 4) }));
out.qualitätsstufen_heute = q;
out.befund = [
    'Das vorhandene geschlossene Effektvokabular (core_stat_bonus, stat_bonus, max_bonus, cost_reduction, resist; Bedingungen hp_at_most_pct/foe_engaged) reicht für kleine, nachvollziehbare Unikatmerkmale.',
    'effectErrors lehnt zu starke, mehrfache, unbekannte oder falsch gescopte Merkmale ab – die Prüfung existiert bereits und wird heute schon von Klassenmerkmalen mitbenutzt.',
    'Unter passiveTotals bleiben Gesamtgrenzen gewahrt; ein Unikat ist dann eine Wahl (welche Quelle füllt den Spielraum), keine Stapelung.',
    'Heute unterscheiden sich „exceptional“, „runed“, „ancient“ und „legendary“ nur durch einen Zahlenfaktor (1,85); Name und Herkunft geben keine Eigenart.',
];
console.log(JSON.stringify(out, null, 1));
