// Fachplan C – Prototyp für Kontextbeispiele (isoliert, KEIN Produktcode, keine Providerrequests).
// Rechnet auf dem Code des laufenden .277-Stands (nur lesend) für ausgewählte Spielereingaben des vollständigen
// User21-Verlaufs (Fixture tests/v4/fixtures/user21_276_full.jsonl.gz des .277-Branches):
//   1. den heutigen Gesprächspartnerblock und die Budgetdiagnose (turnBlock, 1400/800),
//   2. eine perspektivgebundene gemeinsame Geschichte je anwesender Person (Fachplan §4.2): Kämpfe nur mit tatsächlicher
//      Seite „ally“ aus encounter.started, Teilnahme aus xp_shares, Boss nur aus fixed.type, eigenes Schicksal aus dem
//      Status, eigene Zahlung aus party.claim, Abgaben nur selbst bezeugt (witnessed), persönliche Momente nur erzählt,
//   3. die vorgeschlagene Kompaktkarte (C1, C3, C10) und Begleiterzeilen (C4) mit eigenem Sozialbudget (§5.3).
//   ENGINE=<checkout 27bd6846>/avereth-engine node fc_prototyp.mjs [index,index,...]
import fs from 'node:fs'; import zlib from 'node:zlib';
const E = process.env.ENGINE;
if (!E) throw new Error('ENGINE setzen');
const { turnBlock, rec, messageEvents } = await import(E + '/src/host.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { knowledgeOf, memoryText, statusOf, pcIdentityFor, propText, entityLabel, truth } = await import(E + '/src/knowledge.js');
const { estimateTokens, formatClock } = await import(E + '/src/util.js');
const content = await loadProductContent();
const raw = zlib.gunzipSync(fs.readFileSync(E + '/tests/v4/fixtures/user21_276_full.jsonl.gz')).toString('utf8');
const lines = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l));
const chat = lines[0].chat_metadata || lines[0].user_name ? lines.slice(1) : lines;
const AT = (process.argv[2] || '35,41,47,77').split(',').map(Number);
const cap = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
const day = (m) => formatClock(m).split(' (')[0].replace('Day ', 'D');
const SOCIAL_CAP = 180, SOCIAL_SHARE = 0.13;

/** Gemeinsame Geschichte aus Sicht von `id` (nur Gebuchtes, das diese Person selbst erlebt hat). */
function history(state, evs, id) {
    const h = { met: null, party: null, fights: [], contracts: [], hurt: [], moments: [] };
    const meet = (state.memories || []).find((m) => m.kind === 'meeting' && (m.who || []).includes(id));
    if (meet) h.met = { minute: meet.minute, place: String(meet.place || '').split(',')[0] };
    const joins = evs.filter((e) => e.t === 'party.member' && e.d.who === id);
    if (joins.length) h.party = { since: joins.find((e) => e.d.mode !== 'left')?.d.source?.turn ?? null, now: state.party?.members?.[id]?.mode !== 'left' };
    const started = new Map(evs.filter((e) => e.t === 'encounter.started').map((e) => [e.d.encounter.id, e.d.encounter]));
    for (const e of evs.filter((x) => x.t === 'encounter.ended')) {
        const enc = started.get(e.d.id); const c = enc?.combatants?.[id];
        if (!c || c.side !== 'ally' || !(id in (e.d.summary?.xp_shares || {}))) continue; // nur tatsächlich mitkämpfend auf seiner Seite
        const foes = Object.values(enc.combatants).filter((x) => x.side === 'hostile');
        h.fights.push({ id: e.d.id, boss: foes.some((f) => ['boss', 'guardian'].includes(f.fixed?.type) && (e.d.summary.defeated || []).includes(f.id)),
            place: String(state.memories.find((m) => m.id === `m.${e.d.id}`)?.place || '').split(' › ')[0] });
    }
    for (const [qid, q] of Object.entries(state.quests || {})) {
        const worked = evs.some((e) => e.t === 'quest.party_work' && e.d.quest === qid && JSON.stringify(e.d).includes(`"${id}"`));
        const saw = state.knowledge?.[id]?.[`f.pc.completed.${qid}`]?.source === 'witnessed';
        if (!worked && !saw) continue;
        const paid = Object.values(state.party?.claims || {}).filter((c) => c.source === qid && c.who === id).reduce((n, c) => n + (c.paid || 0), 0);
        h.contracts.push({ title: q.title, worked, saw_turn_in: saw, paid: worked && q.status === 'completed' ? paid : null });
    }
    h.hurt = Object.values(state.facts || {}).filter((f) => f.s === id && !f.until && ['injury', 'wound', 'status'].includes(f.p) && f.o !== 'alive').map((f) => cap(String(f.o), 40));
    h.moments = (state.memories || []).filter((m) => (m.kind || 'narrated') === 'narrated' && (m.importance ?? 5) >= 6
        && [...(m.who || []), ...(m.witnesses || [])].includes(id) && [...(m.who || []), ...(m.witnesses || [])].includes('pc'));
    h.dead = statusOf(state, id) === 'dead';
    return h;
}

function historyLine(state, id, h) {
    const p = [];
    if (h.met) p.push(`met ${day(h.met.minute)}, ${h.met.place}`);
    if (h.party) p.push(h.party.now ? 'in his party' : 'travelled in his party');
    if (h.fights.length) {
        const places = [...new Set(h.fights.map((f) => f.place).filter(Boolean))];
        p.push(`${h.fights.length} fight${h.fights.length > 1 ? 's' : ''} at his side${places.length ? ` (${places.join(', ')})` : ''}${h.fights.some((f) => f.boss) ? ', the boss among them' : ''}`);
    }
    for (const c of h.contracts) p.push(`${c.title}: ${c.worked ? 'worked' : 'saw his turn-in'}${c.paid != null ? `, own share ${c.paid} cp` : ''}`);
    if (h.hurt.length) p.push(`own wounds: ${h.hurt.join('; ')}`);
    return p.length ? `shared with Alaric: ${p.join('; ')}` : '';
}

const out = [];
for (const u of AT) {
    if (!chat[u]?.is_user) continue;
    const { context, state } = turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800 });
    const evs = chat.slice(0, u + 1).flatMap((m) => messageEvents(m) || []);
    const d = context.diagnostics || {};
    const t = context.text;
    const block = (() => { const i = t.indexOf('CURRENT INTERLOCUTORS'); if (i < 0) return ''; const j = t.indexOf('\n\n', i); return t.slice(i, j < 0 ? undefined : j); })();
    const present = state.scene.present.filter((id) => state.entities[id]?.kind === 'npc' && statusOf(state, id) !== 'dead');
    const focus = d.focusNpcIds || [];
    const cards = [], companions = [];
    for (const id of present) {
        const h = history(state, evs, id);
        const line = historyLine(state, id, h);
        const ident = pcIdentityFor(state, id);
        const idText = ident.partial === 'surname' ? `knows him only as "${ident.label}"` : ident.level === 'name' ? 'knows him by name' : ident.level === 'seen' ? 'has seen him, does NOT know his name' : 'has never seen him';
        const last = h.moments.at(-1);
        const anchors = ['voice', 'manner', 'interest'].map((k) => truth(state, id, k)[0]?.o).filter(Boolean);
        if (focus.includes(id)) {
            const real = block.split('\n• ').find((c) => c.includes(`[${id}]`)) || '';
            const head = '• ' + real.replace(/^• /, '').split('\n')[0];
            const knows = knowledgeOf(state, id).filter((r) => r.stance === 'knows' && !String(r.about || '').startsWith('f.pc.name')
                && !/^mon\./.test(String(r.s)) && r.visibility !== 'secret').slice(-2).map((r) => propText(state, r, content));
            const card = [head, `  toward Alaric: ${idText}`, ...(line ? ['  ' + cap(line, 210)] : []),
                ...(last ? [`  last personal: [${day(last.minute)}] ${cap(memoryText(state, last, id), 150)}`] : []),
                ...(knows.length ? [`  knows: ${cap(knows.join('; '), 150)}`] : [])].join('\n');
            cards.push({ id, current: real ? '• ' + real.replace(/^• /, '') : '', proposed: card });
        } else if (line && (h.party || h.fights.length || h.moments.length)) {
            companions.push({ id, text: `• ${state.entities[id].known_name ?? state.entities[id].name ?? entityLabel(state, id)} [${id}] — ${[state.entities[id].sheet?.class, ...anchors].filter(Boolean).join('; ')}; ${cap(line.replace('shared with Alaric: ', ''), 140)}${last ? `; last personal: ${cap(memoryText(state, last, id), 80)}` : ''}` });
        }
    }
    // Variante „Begleiterzeile ersetzt Kopfeintrag und Rosterzeile“ (§5.3): je anwesendem Partymitglied eine Zeile mit
    // den bisherigen Pflichtangaben (Klasse, Waffe, Modus, Bereitschaft, Band, Awareness) plus kurzer eigener Geschichte;
    // Personen mit Kompaktkarte ohne Geschichte (die Karte trägt sie)
    const headerLine = (t.match(/Present companions[^\n]*/) || [''])[0];
    const rosterLine = (t.match(/HERE NOW — [^\n]*/) || [''])[0];
    const members = present.filter((id) => state.party?.members?.[id] && state.party.members[id].mode !== 'left' && state.entities[id]?.sheet);
    const merged = members.map((id) => {
        const e = state.entities[id], m = state.party.members[id], h = history(state, evs, id);
        const short = focus.includes(id) ? '' : [h.fights.length ? `${h.fights.length} fights at his side` : '', h.moments.at(-1) ? cap(memoryText(state, h.moments.at(-1), id), 60) : ''].filter(Boolean).join('; ');
        const anchor = ['voice', 'manner', 'interest'].map((k) => truth(state, id, k)[0]?.o).find(Boolean);
        return `${e.known_name ?? e.name ?? id} [${id}] · ${e.sheet.class} · ${e.sheet.equipment?.weapon?.name || 'unarmed'} · ${m.mode}${m.combat ? ' · combat ready' : ''} · ${state.scene.positions?.[id]?.band || '?'}, ${state.scene.awareness?.[id] || 'awareness unknown'}${anchor ? ` · ${cap(anchor, 40)}` : ''}${short ? ` · ${short}` : ''}`;
    });
    const others = rosterLine ? rosterLine.replace('HERE NOW — ', '').split(' · ').filter((x) => !members.some((id) => x.includes(`[${id}]`))) : [];
    const mergedText = members.length ? `COMPANIONS HERE (his party; their own records):\n${merged.join('\n')}${others.length ? `\nHERE NOW — ${others.join(' · ')}` : ''}` : '';
    const mergeNow = estimateTokens(headerLine) + estimateTokens(rosterLine), mergeNew = estimateTokens(mergedText);
    const used = d.budgetedTokens ?? 0;
    const allowance = Math.max(0, Math.min(SOCIAL_CAP, Math.floor(1400 * SOCIAL_SHARE), 1400 - used));
    let socialTokens = 0; const kept = [];
    for (const c of companions) { const n = estimateTokens(c.text) + 1; if (socialTokens + n <= allowance) { kept.push(c); socialTokens += n; } }
    const curTok = estimateTokens(block), propTok = cards.reduce((n, c) => n + estimateTokens(c.proposed), 0);
    out.push({ u, turn: state.turn, at: state.scene.at, input: String(chat[u].mes).slice(0, 70), budget_used: used, dropped: (d.dropped || []).map((x) => x.name),
        interlocutor_tokens_now: curTok, interlocutor_tokens_proposed: propTok, social_allowance: allowance, social_used: socialTokens,
        companions_kept: kept.length, companions_total: companions.length, cards, companions: kept,
        merged_variant: { tokens_now_header_plus_roster: mergeNow, tokens_merged: mergeNew, text: mergedText } });
}
fs.writeFileSync(new URL('./fc_prototyp_ausgabe.json', import.meta.url).pathname, JSON.stringify(out, null, 1));
for (const r of out) {
    console.log(`\n=== Index ${r.u} (Zug ${r.turn}, ${r.at}) „${r.input}“ · Budget belegt ${r.budget_used}/1400 · entfallen: ${r.dropped.join(', ') || '–'}`);
    console.log(`Gesprächspartnerblock heute ${r.interlocutor_tokens_now} → Vorschlag ${r.interlocutor_tokens_proposed} Tokens; Sozialbudget ${r.social_allowance}, genutzt ${r.social_used} (${r.companions_kept}/${r.companions_total} Begleiterzeilen)`);
    for (const c of r.cards) console.log(`--- ${c.id} HEUTE:\n${c.current}\n--- ${c.id} VORSCHLAG:\n${c.proposed}`);
    for (const c of r.companions) console.log(c.text);
    if (r.merged_variant.text) console.log(`--- Variante Begleiterblock (Kopf+Roster heute ${r.merged_variant.tokens_now_header_plus_roster} → ${r.merged_variant.tokens_merged} Tokens):\n${r.merged_variant.text}`);
}
