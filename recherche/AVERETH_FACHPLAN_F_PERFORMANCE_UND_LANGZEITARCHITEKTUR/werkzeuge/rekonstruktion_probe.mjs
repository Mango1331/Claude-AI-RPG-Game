// Fachplan F · Gegenprobe F2/ENT-259/265: Lassen sich die gespeicherten abgeleiteten Anzeigen einer Antwort (Record-
// Felder `panel` und `hud`, `extra.display_text`) aus dem Eventlog rekonstruieren? Je Antwort mit Anzeige: Zustand vor
// und nach der Nachricht falten, die Produkt-Renderer (worldPanel, boardView, renderHud, showPanel) mit den im Record
// gespeicherten Antwortfeldern aufrufen und bytegenau vergleichen. Muss mit dem Build laufen, der den Chat schrieb.
//   node rekonstruktion_probe.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--every 1] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec, showPanel } = await imp('src/host.js');
const { worldPanel } = await imp('src/display.js');
const { boardView, renderHud } = await imp('src/hud.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const chat = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const every = Number(args.every || 1);
const rows = [];
let k = 0;
for (let i = 0; i < chat.length; i++) {
    const m = chat[i], r = rec(m);
    if (m.is_user || !r || (!r.panel && !r.hud)) continue;
    if (k++ % every) continue;
    const before = foldChat(chat, i).state, after = foldChat(chat, i + 1).state;
    const reply = { state: after, events: r.events || [], rejected: r.rejected || [], system: r.system || [], ...(r.extraction?.status === 'failed' ? { failed: r.extraction?.error || true } : {}) };
    let panel = null, hudBy = null, err = null;
    try { panel = worldPanel(before, content, reply) || undefined; } catch (e) { err = 'panel: ' + String(e.message).slice(0, 80); }
    for (const mode of ['closed', 'open', 'combat']) {
        try { const v = boardView(after, content, before.last?.outcome?.board) + renderHud(after, content, mode); if ((v || undefined) === r.hud) { hudBy = mode; break; } } catch (e) { err = err || 'hud: ' + String(e.message).slice(0, 80); }
    }
    const probe = { mes: m.mes, extra: {} };
    showPanel(probe, r.panel, r.hud, { playerFacing: true });
    rows.push({ msg: i, status: r.extraction?.status, panel_equal: panel === r.panel, panel_bytes: (r.panel || '').length, hud_mode_matched: hudBy, hud_bytes: (r.hud || '').length,
        display_text_from_stored_parts_equal: (probe.extra.display_text ?? null) === (m.extra.display_text ?? null), display_text_bytes: (m.extra.display_text || '').length, err });
}
const n = rows.length, pct = (x) => +(100 * x / Math.max(1, n)).toFixed(1);
const out = { chat: args.chat.split('/').slice(-3).join('/'), checked: n,
    panel_equal_pct: pct(rows.filter((r) => r.panel_equal).length), hud_equal_pct: pct(rows.filter((r) => r.hud_mode_matched).length),
    hud_modes: rows.reduce((a, r) => ((a[r.hud_mode_matched || 'kein'] = (a[r.hud_mode_matched || 'kein'] || 0) + 1), a), {}),
    display_text_from_parts_pct: pct(rows.filter((r) => r.display_text_from_stored_parts_equal).length),
    bytes: { panel: rows.reduce((a, r) => a + r.panel_bytes, 0), hud: rows.reduce((a, r) => a + r.hud_bytes, 0), display_text: rows.reduce((a, r) => a + r.display_text_bytes, 0) },
    mismatches: rows.filter((r) => !r.panel_equal || !r.hud_mode_matched || !r.display_text_from_stored_parts_equal).slice(0, 12), errors: rows.filter((r) => r.err).length };
if (args.json) fs.writeFileSync(args.json, JSON.stringify({ ...out, rows }, null, 1));
console.log(JSON.stringify({ ...out, mismatches: out.mismatches.length }));
for (const r of out.mismatches.slice(0, 6)) console.log(JSON.stringify(r));
