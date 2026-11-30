// Reviewer probe (read-only): turn cards of archived turns the product tests do not cover (E4 point 8: PULSE halt,
// interrupted rest), and a scan of every archived turn for a card that shows nothing useful or leaks a die or chance.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, rec } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, turnCardHtml } = await mod('src/ui/view/turncard.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const SC = gz('tests/ui/fixtures/scenarios.json.gz').scenarios, U20 = gz('tests/v4/fixtures/user20_270.json.gz').chat;
const all = [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
const out = { turns: 0, withCard: 0, emptyModel: 0, chanceInVisibleChip: [], undefinedInText: [], pulse: [], rest: [], halts: {} };
for (const [name, chat] of all) {
    for (const [u, r] of turnPairs(chat, 1000)) {
        const pr = rec(chat[u]), ar = rec(chat[r]);
        const m = turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, pr || null, ar || null, content);
        out.turns++;
        const html = turnCardHtml(m);
        if (html) out.withCard++; else out.emptyModel++;
        const texts = m.items.map((i) => i.text);
        for (const t of texts) {
            if (/\d+ ?%|d100|chance/i.test(t)) out.chanceInVisibleChip.push(`${name} ${u}/${r}: ${t}`);
            if (/undefined|null|NaN|\[object/.test(t)) out.undefinedInText.push(`${name} ${u}/${r}: ${t}`);
        }
        for (const d of m.details) if (/undefined|NaN|\[object/.test(d)) out.undefinedInText.push(`${name} ${u}/${r} (detail): ${d}`);
        const o = (pr?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const pulse = o?.auth?.pulse;
        const evs = [...(pr?.events || []), ...(ar?.events || [])];
        if (evs.some((e) => /^pulse\./.test(e.t)) || pulse?.event || pulse?.halt) out.pulse.push({ turn: `${name} ${u}/${r}`, pulse: pulse ? { reason: pulse.reason ?? null, rolled: pulse.rolled ?? null, event: pulse.event ?? null } : null, pulseEvents: [...new Set(evs.filter((e) => /^pulse\./.test(e.t)).map((e) => e.t))], card: texts });
        for (const res of o?.resolutions || []) if (res.status === 'refused') out.halts[res.reason] = (out.halts[res.reason] || 0) + 1;
        if ((o?.resolutions || []).some((x) => x.reason === 'rest interrupted') || evs.some((e) => e.t === 'rest.interrupted' || (e.t === 'cmd.interpreted' && /rest/.test(JSON.stringify(e.d?.commands || []))))) out.rest.push({ turn: `${name} ${u}/${r}`, input: String(chat[u].mes).slice(0, 60), card: texts });
    }
}
out.pulse = out.pulse.slice(0, 8); out.rest = out.rest.slice(0, 6);
console.log(JSON.stringify(out, null, 1));
