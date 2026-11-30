// User22 Gegenreview · R3: Partyverhandlung über den echten Weltpfad (applyWorld → partyDecision/termsFrom).
// Der archivierte User22-Chat wird bis M16 gefaltet (Dole anwesend, Quest aktiv); danach werden die Original-Antworten
// M16/M18 und gezielte Varianten angewendet. Aufruf: node probe_r3_partyangebot.mjs <engine-root> <originals/chat.jsonl>
// Keine Provideranfrage.
import fs from 'node:fs';
const [E, CHAT] = process.argv.slice(2);
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { applyWorld } = await import(E + '/src/v4/world.js');
const { partyDecision } = await import(E + '/src/party.js');
const { applyEvent } = await import(E + '/src/state.js');
const { completeContract } = await import(E + '/src/v4/guild.js');
const { contractReady } = await import(E + '/src/v4/guild.js').catch(() => ({}));
const content = await loadProductContent();
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const Q = 'quest.clear_mossback_warrens_level_1', DOLE = 'npc.dole';
const at = (end) => { const f = foldChat(chat, end); if (f.failures?.length) throw new Error(JSON.stringify(f.failures)); return f.state; };
const M16 = chat[16].mes, M18 = chat[18].mes;
const offer = (quote, extra = {}) => ({ seq: 1, type: 'party', act: 'offer', who: DOLE, object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: Q, combat: true, share: null, amount: null, money: null, quote, ...extra });
const accept = (quote, extra = {}) => ({ seq: 1, type: 'party', act: 'accept', who: DOLE, share: 'half', amount: null, agreement: null, quote, object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, quest: null, combat: null, money: null, ...extra });
function run(state, prose, delta) {
    const r = applyWorld(state, content, { scene: state.scene.at, expected: {}, deltas: [delta] }, { msg: 99, prose });
    const ag = Object.values(r.state.party?.agreements || {}).filter((a) => a.who === DOLE);
    return { state: r.state, rejected: r.rejected.map((x) => `${x.rule}: ${x.why}`), agreements: ag.map((a) => ({ phase: a.phase, proposer: a.proposer, terms: a.terms })), events: r.events.filter((e) => e.t.startsWith('party')).map((e) => e.t) };
}
const s16 = at(17); // nach M16: Dole erschaffen und anwesend, Quest aktiv
const s18 = at(18); // vor M18 (nach M17-Eingabe)
const cases = [
    { id: 'M16_original', why: 'Originalantwort M16 und Original-Delta (60:40, share/amount null)', state: s16, prose: M16, delta: offer("Sixty-forty, my share's the sixty, and I'll have you at the door by midday.") },
    { id: 'M16_sprecher_markiert', why: 'gleicher Inhalt, Sprecher im selben Absatz markiert, gemeinsame Arbeit genannt',
      state: s16, prose: '"Sixty-forty, my share\'s the sixty, and we work the warrens together," Dole said.', delta: offer("Sixty-forty, my share's the sixty, and we work the warrens together,") },
    { id: 'M16_sprecher_markiert_kampf', why: 'wie oben, mit Kampfwort (fight together)',
      state: s16, prose: '"Sixty-forty, my share\'s the sixty, and we fight the goblins together," Dole said.', delta: offer("Sixty-forty, my share's the sixty, and we fight the goblins together,") },
    { id: 'M18_original', why: 'Originalantwort M18, accept half ohne offenes Agreement, zusammengezogenes Zitat', state: s18, prose: M18, delta: accept('Fifty-fifty. For a mage, all right. You light things up, I swing the axe.') },
    { id: 'M18_einzelzitat', why: 'Originalantwort M18, nur das erste Redestück zitiert', state: s18, prose: M18, delta: accept('Fifty-fifty.') },
    { id: 'M18_markiert_ohne_offer', why: 'Annahme markiert, aber kein offenes PC-Angebot gebucht (M17 Planner commands=[])',
      state: s18, prose: '"Fifty-fifty, we fight together. Agreed," Dole said.', delta: accept('Fifty-fifty, we fight together. Agreed,') },
];
const out = [];
const booked = {};
for (const k of cases) { const { state, ...r } = run(structuredClone(k.state), k.prose, k.delta); booked[k.id] = state; out.push({ case: k.id, why: k.why, ...r }); }
// Folge des korrekt markierten 60:40-Angebots: Alaric nimmt es über den Party-Tab an ("Annehmen · Dole · …",
// party_actions accept = partyDecision nativeAccept), dann wird die echte Abgabe M53 mit diesem Vertrag statt des
// #party-invite-Standardvertrags gebucht (completeContract auf dem gefalteten Stand vor M53).
{
    const s = structuredClone(booked.M16_sprecher_markiert_kampf);
    const a = Object.values(s.party.agreements).find((x) => x.who === DOLE && x.phase === 'open');
    const ev = []; const r = partyDecision(s, content, { act: 'accept', who: DOLE, agreement: a.id, quote: 'Annehmen' }, 'Annehmen', 'pc', (e) => { applyEvent(s, e); ev.push(e); }, contractReady || (() => ({ ok: true })), true);
    const accepted = Object.values(s.party.agreements).find((x) => x.id === a.id);
    const s53 = at(53);
    const std = Object.values(s53.party.agreements).find((x) => x.who === DOLE);
    const terms6040 = structuredClone(accepted.terms);
    const pay = (terms) => { const t = structuredClone(s53); Object.values(t.party.agreements).find((x) => x.who === DOLE).terms = terms; const before = t.entities[DOLE].sheet.coin_cp; const e = []; completeContract(t, content, t.quests[Q], (x) => { applyEvent(t, x); e.push(x); }, { c: true }); return { dole_paid: t.entities[DOLE].sheet.coin_cp - before, alaric_kept: e.filter((x) => x.t === 'coin.changed' && x.d.id === 'pc').reduce((n, x) => n + x.d.delta, 0) }; };
    out.push({ case: 'Folge_6040_angenommen_und_abgegeben', why: 'markiertes 60:40-Angebot angenommen; Auszahlung bei der echten Abgabe (Lohn 160 cp)',
        accept_done: !!r.done, accept_line: r.line, accepted_phase: accepted.phase, accepted_terms: accepted.terms,
        payout_standard_invite: pay(std.terms), payout_6040_vertrag: pay(terms6040), erwartet_bei_6040: { dole: 96, alaric: 64 } });
}
// Der gewünschte natürliche Weg: M17 als PC-Angebot (wenn der Planner es geliefert hätte; er gab commands=[]), dann M18.
{
    const s = structuredClone(s18); const ev = [];
    const M17 = chat[17].mes;
    const r = partyDecision(s, content, { type: 'party', act: 'offer', who: DOLE, share: 'half', quest: Q, combat: true, quote: 'split fifty-fifty and we can team up' }, M17, 'pc', (e) => { applyEvent(s, e); ev.push(e); }, contractReady || (() => ({ ok: true })));
    const open = Object.values(s.party?.agreements || {}).filter((a) => a.who === DOLE && a.phase === 'open');
    const rOrig = run(structuredClone(s), M18, accept('Fifty-fifty. For a mage, all right. You light things up, I swing the axe.', { agreement: open[0]?.id || null }));
    const rOne = run(structuredClone(s), M18, accept('Fifty-fifty.', { agreement: open[0]?.id || null }));
    const rTag = run(structuredClone(s), '"Fifty-fifty," Dole said. "All right, we fight together."', accept('Fifty-fifty,', { agreement: open[0]?.id || null }));
    const rYes = run(structuredClone(s), '"Agreed, fifty-fifty," Dole said, and shook his hand.', accept('Agreed, fifty-fifty,', { agreement: open[0]?.id || null }));
    const rPron = run(structuredClone(s), 'Dole\'s jaw shifted.\n\n"Agreed, fifty-fifty," he said, and shook his hand.', accept('Agreed, fifty-fifty,', { agreement: open[0]?.id || null }));
    out.push({ case: 'M17_als_PC_angebot', why: 'M17-Eingabe als party offer half (Planner hätte das liefern müssen)', done: !!r.done, line: r.line, reason: r.reason || null, open_terms: open.map((a) => a.terms) });
    out.push({ case: 'M18_original_nach_PC_angebot', why: 'Original-M18 mit Original-Zitat, offenes PC-Angebot vorhanden', rejected: rOrig.rejected, agreements: rOrig.agreements });
    out.push({ case: 'M18_einzelzitat_nach_PC_angebot', why: 'Original-M18, nur "Fifty-fifty." zitiert', rejected: rOne.rejected, agreements: rOne.agreements });
    out.push({ case: 'M18_markiert_nach_PC_angebot', why: 'Sprechermarke, aber nur "Fifty-fifty," zitiert (keine eindeutige Annahme)', rejected: rTag.rejected, agreements: rTag.agreements });
    out.push({ case: 'M18_eindeutig_nach_PC_angebot', why: 'eindeutige Annahme mit Sprechermarke im selben Absatz', rejected: rYes.rejected, agreements: rYes.agreements });
    out.push({ case: 'M18_pronomen_nach_PC_angebot', why: 'eindeutige Annahme, Sprecher nur per Pronomen, Name im vorigen Absatz (Stil von M16/M18)', rejected: rPron.rejected, agreements: rPron.agreements });
}
console.log(JSON.stringify(out, null, 1));
