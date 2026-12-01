// F1: Die Erkennung eines "nicht buchbaren Anteils" (party.js UNSUPPORTED_SHARE) liest jede Zahl mit Prozent, jedes
// Zahlenpaar und "a quarter of / one third of" als Anteil, auch wenn der Satz von etwas anderem spricht. Ein gültiges
// Angebot (halbe Auszahlung, fester Betrag) wird dann als party_share abgelehnt.
import { mod, user22 } from './_engine.mjs';
const { loadProductContent } = await mod('tests/helpers.js');
const { foldChat } = await mod('src/host.js');
const { applyWorld } = await mod('src/v4/world.js');
const { unsupportedShare } = await mod('src/party.js');

console.log('--- unsupportedShare(text) ---');
for (const w of [
    "I'm 100 percent with you. Half the pay and I fight with you",
    'Give me a quarter of an hour to fetch my gear, then half the pay and I fight with you',
    'Ten copper and I fight with you; odds are 3:1 against us',
    'Meet me around 6:30 at the gate',
    'A quarter of the Warrens is flooded. Ten copper and I fight with you',
]) console.log(JSON.stringify(unsupportedShare(w)), '<=', w);

const content = await loadProductContent();
const chat = user22();
const at = (end) => structuredClone(foldChat(chat, end).state);
const Q = 'quest.clear_mossback_warrens_level_1', DOLE = 'npc.dole';
const PARTY = { object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null };
const offer = (quote, extra = {}) => ({ seq: 1, type: 'party', act: 'offer', who: DOLE, ...PARTY, quest: Q, combat: true, quote, ...extra });
const world = (s, prose, deltas) => applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas }, { msg: 99, prose });
const terms = (s) => Object.values(s.party?.agreements || {}).filter((a) => a.who === DOLE).map((a) => a.terms);

console.log('--- Produktpfad applyWorld (Stand User22 M16) ---');
for (const [quote, extra] of [
    ['Half the pay and I fight with you,', { share: 'half' }],
    ["I'm 100 percent with you. Half the pay and I fight with you,", { share: 'half' }],
    ['Ten copper and I fight with you,', { amount: 10, money: 'Ten copper' }],
    ['Give me a quarter of an hour to fetch my gear. Ten copper and I fight with you,', { amount: 10, money: 'Ten copper' }],
]) {
    const r = world(at(17), `"${quote}" Dole said.`, [offer(quote, extra)]);
    console.log(`gebucht: ${JSON.stringify(terms(r.state))} | abgelehnt: ${JSON.stringify(r.rejected.map((x) => x.rule))} | Korrektur: ${JSON.stringify(r.corrections.map((c) => c.slice(0, 70)))}\n   <= ${quote}`);
}
