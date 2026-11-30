// User22 Gegenreview · R4: Welche Taktikanfragen bot der Party-Tab ("Taktik anfragen") in den Originalständen an?
// Aufruf: node probe_r4_taktik.mjs <engine-root> <originals/chat.jsonl>   (nur lesen, keine Provideranfrage)
import fs from 'node:fs';
const [E, CHAT] = process.argv.slice(2);
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { tacticOptions } = await import(E + '/src/v4/party_actions.js');
const content = await loadProductContent();
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const out = [];
for (const [end, why] of [[25, 'nach M24: Lookouts in Sicht, noch kein Kampf (vor M25)'], [26, 'nach M25/M26: Kampf läuft, Alarics Zug'], [43, 'nach M42: Chief in Sicht, noch kein Kampf (vor M43)'], [44, 'nach M43/M44: Kampf gegen den Chief, Alarics Zug']]) {
    const s = foldChat(chat, end).state;
    out.push({ stand: why, encounter: s.encounter?.id || null, current: s.encounter?.current || null, options: tacticOptions(s, 'npc.dole', content).map((o) => o.label) });
}
console.log(JSON.stringify(out, null, 1));
