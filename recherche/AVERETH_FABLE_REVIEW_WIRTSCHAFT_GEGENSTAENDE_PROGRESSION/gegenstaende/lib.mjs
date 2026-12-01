import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import zlib from 'node:zlib';
const ENGINE = process.env.AVERETH_ENGINE;
if (!ENGINE) { console.error('AVERETH_ENGINE muss auf das Verzeichnis avereth-engine eines Checkouts von eddeb001 zeigen.'); process.exit(2); }
export const P = ENGINE;
export const imp = (rel) => import(pathToFileURL(`${P}/${rel}`).href);
export const fixture = (name) => { const b = fs.readFileSync(`${P}/tests/v4/fixtures/${name}`); return JSON.parse(name.endsWith('.gz') ? zlib.gunzipSync(b) : b); };
export const { loadProductContent, loadContent } = await imp('tests/helpers.js');
export const { foldChat, rec } = await imp('src/host.js');
export const { resolveCommands } = await imp('src/v4/commands.js');
export const { applyEvent } = await imp('src/state.js');
export const { validateState } = await imp('src/validate.js');
export function run(s, content, list, envx = { c: true, msg: 900, text: '' }) {
    const events = [];
    const r = resolveCommands(s, content, list.map((c, i) => ({ seq: i + 1, quote: '', ...c })), e => { events.push(e); applyEvent(s, e); }, envx);
    return { ...r, events };
}
export const inv = (s) => ({ inventory: s.entities.pc.sheet.inventory, equipment: s.entities.pc.sheet.equipment });
export const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
/** One player message through the product's host path, the planner answering `commands`. */
export async function say(chat, content, text, commands) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async (req) => (req.purpose.startsWith('plan') || req.purpose.startsWith('interpret') ? JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, quote: text, ...c })) }) : null) });
    if (r.action === 'panels') chat.push({ mes: r.panels.join('\n\n'), is_user: false, is_system: true, extra: { avereth_panel: true } });
    return { r, record: rec(chat.findLast((m) => m.is_user)) };
}
/** The narrator's reply through the product's host path, the extractor answering `answer`. */
export async function reply(chat, content, prose, answer = { expected: {}, deltas: [] }) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = chat.length - 1;
    const p = processReplyAny(chat, id, content, {});
    const x = p.extract ? await runExtraction(chat, id, content, async () => JSON.stringify({ scene: 'here', ...answer })) : { changed: false };
    return { id, p, x, record: rec(chat[id]) };
}
export const st = (chat) => foldChat(chat).state;
export const resolutions = (record) => { const o = record.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome; return (o?.actions || []).map((l, i) => `[${o.resolutions?.[i]?.status}] ${String(l).slice(0, 300)}`); };
export const outcomeOf = (record) => record.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const itemEvents = (record) => record.events.filter((e) => /^(object\.|item\.)/.test(e.t)).map((e) => `${e.t} ${JSON.stringify(e.d).slice(0, 330)}`);
export const rejected = (record) => record.events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${e.d.reason} :: ${JSON.stringify(e.d.item || {}).slice(0, 200)}`);
