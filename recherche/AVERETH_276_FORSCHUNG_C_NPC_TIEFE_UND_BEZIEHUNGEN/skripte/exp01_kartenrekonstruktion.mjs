// Forschung C · Experiment 01 – Was erreicht den Narrator über bekannte NPCs und Begleiter?
// Rekonstruiert mit dem Produktcode .276 (d2a4ba58) für jede Spielereingabe eines archivierten Chats den Engine-Block
// (turnBlock, Budget 1400/800 wie im Produkt) und klassifiziert die NPC-Anteile. Nur lesend; keine Providerrequests.
//   ENGINE=<checkout d2a4ba58>/avereth-engine CHAT=<chat.jsonl> LABEL=User21 node exp01_kartenrekonstruktion.mjs
import fs from 'node:fs';
const E = process.env.ENGINE, CHAT = process.env.CHAT, LABEL = process.env.LABEL || 'run';
if (!E || !CHAT) throw new Error('ENGINE und CHAT setzen');
const { turnBlock, rec } = await import(E + '/src/host.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { sharedMoments } = await import(E + '/src/context.js');
const { pcIdentityFor, knowledgeOf, memoriesOf, isMeaningful } = await import(E + '/src/knowledge.js');
const content = await loadProductContent();
const lines = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const chat = lines[0].chat_metadata || lines[0].user_name ? lines.slice(1) : lines;

const rows = [];
const lastMeaningfulKinds = {};
const repeats = new Map();
for (let u = 0; u < chat.length; u++) {
    const m = chat[u];
    if (!m.is_user || !rec(m) || rec(m).command) continue;
    let tb;
    try { tb = turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800 }); } catch (e) { rows.push({ u, error: String(e).slice(0, 160) }); continue; }
    const { context, state } = tb;
    if (state.mode === 'creation') continue;
    const d = context.diagnostics || {};
    const t = context.text || '';
    const present = state.scene.present.filter((id) => state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead');
    const party = present.filter((id) => state.party?.members?.[id] && state.party.members[id].mode !== 'left');
    const compactIds = d.focusNpcIds || [];
    // which present NPCs have any card text at all (compact, detail, roster-only)
    const cardOf = (id) => (t.includes(`[${id}] —`) || t.includes(`[${id}]  —`) ? 'card' : t.includes(`[${id}] additional recall`) ? 'detail' : t.includes(`[${id}]`) ? 'roster' : 'none');
    const npcRows = present.map((id) => {
        const rel = state.relations?.[`rel.${id}.attitude.pc`];
        const moments = sharedMoments(state, id);
        const last = moments.at(-1);
        const kinds = moments.map((x) => x.kind || 'narrated');
        const knowsRows = knowledgeOf(state, id).filter((r) => r.stance === 'knows' && !String(r.about || '').startsWith('f.pc.'));
        const mech = knowsRows.filter((r) => /^(?:mon\.|obj\.|quest\.)/.test(String(r.s)) || /\bstatus\b/.test(String(r.p)) && /dead|killed|defeated/.test(String(r.o)));
        const key = `${id}|${last?.id || '-'}`;
        repeats.set(key, (repeats.get(key) || 0) + 1);
        if (last) lastMeaningfulKinds[last.kind || 'narrated'] = (lastMeaningfulKinds[last.kind || 'narrated'] || 0) + 1;
        return { id, party: party.includes(id), card: cardOf(id), compact: compactIds.includes(id), attitude: rel?.value ?? null,
            identity: pcIdentityFor(state, id).level, moments: moments.length, last_kind: last?.kind || null, last_id: last?.id || null,
            kinds: [...new Set(kinds)], knows_total: knowsRows.length, knows_mechanical: mech.length,
            anchors: ['voice', 'manner', 'interest'].filter((p) => Object.values(state.facts).some((f) => f.s === id && f.p === p && !f.until)) };
    });
    rows.push({ u, turn: state.turn, at: state.scene.at, input: String(m.mes).slice(0, 80), budgeted: d.budgetedTokens,
        delivered: (d.delivered || []).map((x) => `${x.name}:${x.tokens}`), dropped: (d.dropped || []).map((x) => `${x.name}:${x.tokens}`),
        compact: compactIds, npcs: npcRows });
}
// summary
const s = { label: LABEL, turns: rows.filter((r) => !r.error).length, errors: rows.filter((r) => r.error).length,
    turns_with_present_npc: 0, npc_turn_slots: 0, party_turn_slots: 0, party_without_card: 0, party_roster_only: 0,
    slots_with_attitude: 0, slots_without_attitude: 0, compact_slots: 0, compact_without_attitude: 0, compact_last_combat: 0,
    compact_knows_mech_dominant: 0, present_dropped_turns: 0, last_meaningful_kinds: lastMeaningfulKinds, max_repeat_same_last: 0 };
for (const r of rows.filter((x) => !x.error)) {
    if (r.npcs.length) s.turns_with_present_npc++;
    if (r.dropped.some((x) => x.startsWith('present:'))) s.present_dropped_turns++;
    for (const n of r.npcs) {
        s.npc_turn_slots++;
        if (n.party) { s.party_turn_slots++; if (n.card === 'none' || n.card === 'roster') s.party_without_card++; if (n.card === 'roster') s.party_roster_only++; }
        if (n.attitude === null) s.slots_without_attitude++; else s.slots_with_attitude++;
        if (n.compact) { s.compact_slots++; if (n.attitude === null) s.compact_without_attitude++; if (n.last_kind === 'combat') s.compact_last_combat++; if (n.knows_total && n.knows_mechanical / n.knows_total >= 0.5) s.compact_knows_mech_dominant++; }
    }
}
s.max_repeat_same_last = Math.max(0, ...repeats.values());
const out = { summary: s, rows };
const file = new URL(`./exp01_${LABEL}.json`, import.meta.url).pathname;
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log(JSON.stringify(s, null, 1));
