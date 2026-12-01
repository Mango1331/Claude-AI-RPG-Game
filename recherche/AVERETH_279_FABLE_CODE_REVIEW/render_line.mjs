// Zeichnet das Kampf-HUD des Produkts aus dem User22-Originalstand (M43) als eigenständige HTML-Datei mit style.css,
// in 760 px und 420 px Breite. Aufruf: AVERETH_ENGINE=… node render_line.mjs [Nachrichtenindex] > seite.html
import fs from 'node:fs';
import path from 'node:path';
import { ENGINE, mod, user22 } from './_engine.mjs';
const { loadProductContent } = await mod('tests/helpers.js');
const { foldChat } = await mod('src/host.js');
const { renderHud } = await mod('src/hud.js');
const content = await loadProductContent();
const s = structuredClone(foldChat(user22(), Number(process.argv[2] || 44)).state);
const html = renderHud(s, content, 'closed');
const css = fs.readFileSync(path.join(ENGINE, 'style.css'), 'utf8');
const page = (w) => `<div style="width:${w}px;margin:10px"><div class="mes"><div class="mes_text">${html}</div></div></div>`;
process.stdout.write(`<!doctype html><meta charset="utf8"><style>body{background:#1b1713;color:#ddd;font:15px/1.4 sans-serif}${css}</style>${page(760)}${page(420)}`);
