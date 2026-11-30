// Forschung C · Experiment 05 – Lassen sich passende NPC-Initiativen aus vorhandenen Informationen ableiten?
// Isolierter Prototyp, KEIN Produktcode, keine Modellaufrufe. Für jede Spielereingabe eines archivierten Chats wird der
// gefaltete Zustand (.276) gelesen; deterministische Muster über vorhandene Erinnerungen, Absprachen, Fakten und
// Partygeschichte schlagen höchstens EINEN optionalen Anlass je Zug vor (Erzählhinweis, nie gebucht). Gezählt werden
// Kandidaten, Musterarten, Wiederholungen ohne Sperre und mit Sperre „einmal je Anwesenheitsspanne und Person“.
//   ENGINE=<d2a4ba58>/avereth-engine CHAT=<chat.jsonl[.gz]> LABEL=x node exp05_initiative_anlaesse.mjs
import fs from 'node:fs'; import zlib from 'node:zlib';
const E = process.env.ENGINE, CHAT = process.env.CHAT, LABEL = process.env.LABEL || 'run';
const { foldChat, rec, messageEvents } = await import(E + '/src/host.js');
const { sharedMoments } = await import(E + '/src/context.js');
const { memoriesOf } = await import(E + '/src/knowledge.js');
const raw = CHAT.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(CHAT)).toString('utf8') : fs.readFileSync(CHAT, 'utf8');
const lines = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l));
const chat = lines[0].chat_metadata || lines[0].user_name ? lines.slice(1) : lines;
const H = 60; // minutes
const THANKS = /\b(thank\w*|grateful|gratitude|won't forget|will not forget|owes? (?:him|{pc})|saved|rescued|pulled \w+ out|bread|fed {pc})\b/i;
const WARN = /^(?:warned|warns|warning|advice|advises|advised)$/i;

function candidates(state, evsSoFar) {
    const here = state.scene.at;
    const present = state.scene.present.filter((id) => state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead');
    const out = [];
    for (const id of present) {
        const since = state.scene.since?.[id];
        const mems = memoriesOf(state, id).filter((m) => ((m.who || []).includes('pc') || (m.witnesses || []).includes('pc')) && (m.turn ?? 0) < (since ?? Infinity));
        const before = mems.filter((m) => m.kind !== 'episode');
        if (!before.length) continue; // only people with a history BEFORE this presence span (a re-encounter)
        const lastBefore = before.at(-1);
        const gap = state.clock.minute - (lastBefore.minute ?? state.clock.minute);
        // P1: an open personal agreement with Alaric (promise/debt, both parties) while the NPC is present
        const open = Object.values(state.threads || {}).filter((t) => t.status === 'open' && ['promise', 'debt'].includes(t.kind) && (t.who || []).includes('pc') && (t.who || []).includes(id));
        if (open.length) out.push({ id, p: 'P1_absprache', hint: `open between them: ${String(open[0].text).slice(0, 80)}` });
        // P2: re-encounter after shared undertaking (former/current companion, a fight or a meaningful narrated moment together)
        const fought = before.some((m) => m.kind === 'combat');
        const member = evsSoFar.some((e) => e.t === 'party.member' && JSON.stringify(e.d).includes(`"${id}"`));
        const meaningful = before.some((m) => (m.kind || 'narrated') === 'narrated' && (m.importance ?? 5) >= 6);
        if ((fought || member || meaningful) && gap >= 6 * H) out.push({ id, p: 'P2_wiedersehen', hint: `${Math.round(gap / H)} h since they last shared ${fought ? 'a fight' : member ? 'the road' : 'a moment'}` });
        // P3: the NPC warned/advised about a place Alaric has since visited
        const warn = Object.values(state.facts || {}).find((f) => f.s === id && WARN.test(String(f.p)) && !f.until);
        if (warn) {
            const words = String(warn.o).toLowerCase();
            const visited = Object.values(state.places || {}).some((p) => p.name && words.includes(String(p.name).toLowerCase().split(',')[0]) && (state.visited || []).includes?.(p.id));
            const went = evsSoFar.some((e) => e.t === 'scene.moved' && JSON.stringify(e.d).toLowerCase().includes(words.split(/\W+/).filter((w) => w.length > 6)[0] || '§'));
            if (visited || went) out.push({ id, p: 'P3_warnung_eingetreten', hint: `warned: ${String(warn.o).slice(0, 70)}` });
        }
        // P4: gratitude-like moment before this span
        if (before.some((m) => THANKS.test(String(m.text)))) out.push({ id, p: 'P4_dankbarkeit', hint: 'earlier gratitude/hospitality' });
        // P5: own agenda on record
        const agenda = Object.values(state.facts || {}).find((f) => f.s === id && f.p === 'agenda' && !f.until && f.o !== 'none');
        if (agenda) out.push({ id, p: 'P5_eigenes_anliegen', hint: `agenda: ${String(agenda.o).slice(0, 70)}` });
    }
    return out;
}

const per = []; const counts = {}; let turns = 0, turnsWith = 0, raw0 = 0, afterLock = 0;
const lock = new Set(); // id|since|pattern: once per presence span
let evs = [];
for (let u = 0; u < chat.length; u++) {
    const m = chat[u];
    if (!(m.is_user && rec(m) && !rec(m).command)) { evs = evs.concat(messageEvents(m) || []); continue; }
    let state;
    try { state = foldChat(chat, u + 1).state; } catch { continue; }
    if (state.mode === 'creation') { evs = evs.concat(messageEvents(m) || []); continue; }
    turns++;
    const c = candidates(state, evs);
    raw0 += c.length;
    const fresh = c.filter((x) => !lock.has(`${x.id}|${state.scene.since?.[x.id]}|${x.p}`));
    const pick = fresh[0]; // at most one hint per turn (priority order P1..P5)
    if (pick) { lock.add(`${pick.id}|${state.scene.since?.[pick.id]}|${pick.p}`); afterLock++; counts[pick.p] = (counts[pick.p] || 0) + 1; turnsWith++; }
    per.push({ u, turn: state.turn, at: state.scene.at, candidates: c.map((x) => `${x.p}:${x.id}`), hint: pick ? `${pick.p} ${pick.id}: ${pick.hint}` : null });
    evs = evs.concat(messageEvents(m) || []);
}
const summary = { label: LABEL, turns, turns_with_hint: turnsWith, raw_candidates_without_lock: raw0, hints_after_lock: afterLock, by_pattern: counts };
fs.writeFileSync(new URL(`./exp05_${LABEL}.json`, import.meta.url).pathname, JSON.stringify({ summary, per }, null, 1));
console.log(JSON.stringify(summary));
for (const r of per.filter((x) => x.hint)) console.log(`  u${r.u} T${r.turn} ${r.at}: ${r.hint}`);
