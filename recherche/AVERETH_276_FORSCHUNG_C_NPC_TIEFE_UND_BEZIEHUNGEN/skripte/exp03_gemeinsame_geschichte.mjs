// Forschung C · Experiment 03 – Prototyp: deterministischer Rückblick „gemeinsame Geschichte“ und Begleiterzeile.
// Isolierter Prototyp, KEIN Produktcode. Liest den gefalteten Zustand und die Events eines archivierten Chats mit dem
// Produktcode .276 und erzeugt für jede bekannte Person (a) die heutige Kompaktkarte aus dem rekonstruierten
// Engine-Block, (b) einen Vorschlag: Kartenkopf + „shared:“-Rückblick aus gebuchten Tatsachen + „last personal:“
// (jüngste erzählte bedeutsame Erinnerung, nicht der Kampfbericht) + bereinigtes „knows“; ohne Modellaufruf,
// ohne neue Zustandsbank, ohne Zahlen über Gefühle. Vergleicht geschätzte Tokens (util.estimateTokens).
//   ENGINE=<d2a4ba58>/avereth-engine CHAT=<chat.jsonl> LABEL=User21 [AT=<user-index>] node exp03_gemeinsame_geschichte.mjs
import fs from 'node:fs';
const E = process.env.ENGINE, CHAT = process.env.CHAT, LABEL = process.env.LABEL || 'run';
const { turnBlock, rec, messageEvents } = await import(E + '/src/host.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { sharedMoments } = await import(E + '/src/context.js');
const { pcIdentityFor, knowledgeOf, memoryText, propText, entityLabel } = await import(E + '/src/knowledge.js');
const { estimateTokens, formatClock } = await import(E + '/src/util.js');
const content = await loadProductContent();
const lines = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const chat = lines[0].chat_metadata || lines[0].user_name ? lines.slice(1) : lines;
const userIdx = chat.map((m, i) => (m.is_user && rec(m) && !rec(m).command ? i : -1)).filter((i) => i >= 0);
const AT = process.env.AT ? Number(process.env.AT) : userIdx.at(-1);
const cap = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
const day = (minute) => formatClock(minute).split(' (')[0];

/** Events up to (excluding) chat index u, in order. */
const eventsUpTo = (u) => chat.slice(0, u).flatMap((m) => messageEvents(m) || []);

/** The deterministic shared-history line: only booked facts, no feelings, no numbers about regard. */
function sharedLine(state, id, evs) {
    const parts = [];
    const meet = (state.memories || []).find((m) => m.kind === 'meeting' && (m.who || []).includes(id));
    if (meet) parts.push(`met ${day(meet.minute).replace('Day ', 'D')} at ${String(meet.place || 'unknown').split(',')[0]}`);
    // party membership as the events tell it
    const joins = evs.filter((e) => e.t === 'party.member' && (e.d?.member?.id === id || e.d?.id === id || e.d?.who === id));
    const member = state.party?.members?.[id];
    if (joins.length || member) parts.push(member && member.mode !== 'left' ? 'in his party' : 'former party member');
    // fights together: combat memories with both as participants; the engine's own record
    const fights = (state.memories || []).filter((m) => m.kind === 'combat' && (m.who || []).includes(id) && (m.who || []).includes('pc'));
    if (fights.length) {
        const places = [...new Set(fights.map((m) => String(m.place || '').split(' › ')[0]).filter(Boolean))];
        const allLived = fights.every((m) => !new RegExp(`${entityLabel(state, id)} \\((?:died|killed)\\)`).test(m.text));
        const boss = fights.some((m) => /Queen|boss|Guardian/i.test(m.text) && /— killed/.test(m.text));
        parts.push(`${fights.length} fights side by side (${places.join(', ')}${boss ? ', boss down' : ''}${allLived ? ', all lived' : ''})`);
    }
    // contracts worked together and their settlement (party.claim)
    const worked = evs.filter((e) => e.t === 'quest.party_work' && JSON.stringify(e.d).includes(`"${id}"`));
    const qs = [...new Set(worked.map((e) => e.d.quest || e.d.id).filter(Boolean))];
    for (const q of qs) {
        const quest = state.quests?.[q];
        const paid = Object.values(state.party?.claims || {}).filter((c) => c.source === q && c.who === id).reduce((n, c) => n + (c.paid || 0), 0);
        const others = Object.values(state.party?.claims || {}).filter((c) => c.source === q && c.who !== id && c.paid > 0);
        parts.push(`contract ${quest?.status === 'completed' ? 'turned in' : 'worked'} together${quest?.status === 'completed' ? `, share paid: ${paid} cp${!paid && others.length ? ' (others were paid)' : ''}` : ''}`);
    }
    // visible injuries recorded since joining (free facts injury/status)
    const hurt = Object.values(state.facts || {}).filter((f) => f.s === id && !f.until && /injur|wound|bitten|burn/i.test(`${f.p} ${f.o}`)).map((f) => cap(String(f.o), 40));
    if (hurt.length) parts.push(`hurt: ${hurt.join('; ')}`);
    return parts.length ? `shared with Alaric: ${parts.join('; ')}` : '';
}

/** Proposed compact card: head as today, identity without the empty attitude label, shared line, last personal, knows. */
function proposedCard(state, id, headLine, evs) {
    const ident = pcIdentityFor(state, id);
    const idText = ident.level === 'name' ? 'knows him by name' : ident.level === 'seen' ? 'has seen him, does NOT know his name' : 'has never seen him';
    const rel = state.relations?.[`rel.${id}.attitude.pc`];
    const regard = rel ? `regard: ${rel.history?.slice(-2).map((h) => h.why).filter(Boolean).join(' / ') || 'changed'}` : '';
    const rows = [headLine, `  toward Alaric: ${idText}${regard ? '; ' + regard : ''}`];
    const sh = sharedLine(state, id, evs);
    if (sh) rows.push('  ' + cap(sh, 200));
    const personal = sharedMoments(state, id).filter((m) => (m.kind || 'narrated') === 'narrated').at(-1);
    if (personal) rows.push(`  last personal: [${day(personal.minute)}] ${cap(memoryText(state, personal, id), 150)}`);
    const knows = knowledgeOf(state, id).filter((r) => r.stance === 'knows' && !String(r.about || '').startsWith('f.pc.')
        && !/^(?:mon\.)/.test(String(r.s)) && !/\bstatus\b/.test(String(r.p))).slice(-3).map((r) => propText(state, r, content));
    if (knows.length) rows.push(`  knows: ${cap(knows.join('; '), 160)}`);
    return rows.join('\n');
}

/** A one-line party roster entry for companions who get no compact card today. */
function companionLine(state, id, evs) {
    const e = state.entities[id];
    const anchors = ['voice', 'manner', 'interest'].map((p) => Object.values(state.facts).find((f) => f.s === id && f.p === p && !f.until)?.o).filter(Boolean);
    const personal = sharedMoments(state, id).filter((m) => (m.kind || 'narrated') === 'narrated').at(-1);
    const sh = sharedLine(state, id, evs).replace('shared with Alaric: ', '');
    return `• ${e.known_name ?? e.name ?? id} [${id}] — ${[e.sheet?.class, ...anchors].filter(Boolean).join('; ')}; ${cap(sh, 140)}${personal ? `; last personal: ${cap(memoryText(state, personal, id), 90)}` : ''}`;
}

const out = { label: LABEL, at: AT, people: [] };
const { context, state } = turnBlock(chat, AT, content, { budget: 1400, rulesBudget: 800 });
const evs = eventsUpTo(AT + 1);
const text = context.text;
const block = (() => { const i = text.indexOf('CURRENT INTERLOCUTORS'); if (i < 0) return ''; const j = text.indexOf('\n\n', i); return text.slice(i, j < 0 ? undefined : j); })();
const present = state.scene.present.filter((id) => state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead');
const focus = context.diagnostics?.focusNpcIds || [];
let curTok = estimateTokens(block), newTok = 0;
const newCards = [];
for (const id of present) {
    const curCard = block.split('\n• ').find((c) => c.includes(`[${id}]`)) || '';
    const head = curCard ? '• ' + curCard.replace(/^• /, '').split('\n')[0] : `• ${entityLabel(state, id)} [${id}]`;
    const isFocus = focus.includes(id);
    const isMember = !!state.party?.members?.[id] && state.party.members[id].mode !== 'left';
    const formerMember = evs.some((e) => e.t === 'party.member' && JSON.stringify(e.d).includes(`"${id}"`));
    const prop = isFocus ? proposedCard(state, id, head, evs) : (isMember || formerMember) ? companionLine(state, id, evs) : '';
    if (prop) { newCards.push(prop); newTok += estimateTokens(prop); }
    out.people.push({ id, focus: isFocus, member: isMember, current: curCard ? '• ' + curCard.replace(/^• /, '') : '(keine Karte)', proposed: prop || '(unverändert: keine Karte)' });
}
out.tokens = { current_interlocutor_block: curTok, proposed_cards_total: newTok, delta: newTok - curTok };
fs.writeFileSync(new URL(`./exp03_${LABEL}_${AT}.json`, import.meta.url).pathname, JSON.stringify(out, null, 1));
console.log(`== ${LABEL} at chat index ${AT} (turn ${state.turn})`);
for (const p of out.people) console.log(`\n--- ${p.id} focus=${p.focus} member=${p.member}\nHEUTE:\n${p.current}\nVORSCHLAG:\n${p.proposed}`);
console.log('\nTOKENS', JSON.stringify(out.tokens));
