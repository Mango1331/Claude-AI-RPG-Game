// E9 (UI masterplan §6.8, F8): the schematic drawing of the map model (src/ui/model/dungeon_map.js) as inline SVG, no
// library. One row per level (the gate above), the parts of a Living Dungeon in their order, other rooms by their
// distance from the gate: a schema, never a claimed geometry. The lines of the model are its accessible twin.
import { esc } from './components.js';
import { mapLines } from '../model/dungeon_map.js';

// .277 (User21 UI-08): a little larger boxes, labels of at most two lines that fit, opaque boxes, ways ending at them
const W = 132, H = 70, BOX_W = 112, BOX_H = 38, LINE = 17;

/** Columns: a part's number in its level; other rooms by their distance from the gate over known ways. */
function layout(m) {
    const depth = new Map([[m.id, 0]]), queue = [m.id];
    while (queue.length) {
        const at = queue.shift();
        for (const e of m.edges) {
            const next = e.from === at ? e.to : e.to === at ? e.from : null;
            if (next && !depth.has(next)) { depth.set(next, depth.get(at) + 1); queue.push(next); }
        }
    }
    const levels = [...new Set(m.nodes.map((n) => n.level ?? 99))].sort((a, b) => a - b);
    const pos = new Map(), used = new Map();
    for (const n of m.nodes) {
        const row = levels.indexOf(n.level ?? 99);
        let col = n.gate ? 0 : Number.isInteger(n.section) ? n.section : (depth.get(n.id) ?? 1);
        const slot = `${row}:${col}`;
        const k = used.get(slot) || 0; used.set(slot, k + 1);
        pos.set(n.id, { x: 12 + col * W, y: 26 + row * H + k * (BOX_H + 6), row });
    }
    return { pos, levels };
}
const short = (t, n = LINE) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);
/** A node's label as at most two lines that fit its box: a part of a level is "Teil n" (its row names the level). */
function labelLines(n) {
    const name = Number.isInteger(n.section) && !n.gate ? `Teil ${n.section}` : n.name;
    const words = String(name).split(/\s+/).filter(Boolean);
    const lines = [''];
    for (const w of words) {
        const cur = lines.at(-1);
        if (!cur || `${cur} ${w}`.length <= LINE) lines[lines.length - 1] = cur ? `${cur} ${w}` : w;
        else if (lines.length < 2) lines.push(w);
        else { lines[1] = `${lines[1]} ${w}`; }
    }
    const out = lines.map((l) => short(l));
    return n.gate ? [`⛩ ${out[0]}`.length > LINE + 2 ? short(`⛩ ${out[0]}`, LINE + 2) : `⛩ ${out[0]}`, ...out.slice(1)] : out;
}
/** Where the straight way from box a to box b leaves a's border (a way never runs under a label). */
function borderPoint(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    if (!dx && !dy) return a;
    const t = Math.min(dx ? (BOX_W / 2 + 2) / Math.abs(dx) : Infinity, dy ? (BOX_H / 2 + 2) / Math.abs(dy) : Infinity);
    return { x: Math.round((a.x + dx * t) * 10) / 10, y: Math.round((a.y + dy * t) * 10) / 10 };
}

/** The map as SVG plus its lines (escaped HTML). Nodes with a travel option are buttons (data-av-map-travel). */
export function dungeonMapHtml(m) {
    if (!m) return '<div class="av-empty">Keine Karte hier.</div>';
    const { pos, levels } = layout(m);
    const back = new Set(m.back.slice(1).map((id, i) => `${m.back[i]}|${id}`));
    const onBack = (e) => back.has(`${e.from}|${e.to}`) || back.has(`${e.to}|${e.from}`);
    const here = m.nodes.find((n) => n.here);
    const maxX = Math.max(...[...pos.values()].map((p) => p.x)) + BOX_W + (m.stubs.length ? W : 12);
    const maxY = Math.max(...[...pos.values()].map((p) => p.y)) + BOX_H + 16;
    const mid = (p) => ({ x: p.x + BOX_W / 2, y: p.y + BOX_H / 2 });
    const parts = [];
    // level labels
    for (const [i, lv] of levels.entries()) parts.push(`<text class="av-map-level" x="4" y="${18 + i * H}">${esc(lv === 0 ? 'Eingang' : lv === 99 ? 'Ebene ?' : `Ebene ${lv}`)}</text>`);
    for (const e of m.edges) {
        const a = pos.get(e.from), b = pos.get(e.to);
        if (!a || !b) continue;
        const p = borderPoint(mid(a), mid(b)), q = borderPoint(mid(b), mid(a));
        parts.push(`<line class="av-map-way${onBack(e) ? ' av-map-back' : ''}${e.blocked ? ' av-map-blocked' : ''}" x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"${e.oneWay ? ' marker-end="url(#av-map-arrow)"' : ''}><title>${esc(e.blocked ? `versperrt: ${e.blocked}` : e.oneWay ? 'nur in eine Richtung' : 'Weg')}</title></line>`);
        if (e.blocked) parts.push(`<text class="av-map-bar" x="${(p.x + q.x) / 2}" y="${(p.y + q.y) / 2 - 4}" text-anchor="middle">⛔</text>`);
    }
    for (const n of m.nodes) {
        const p = pos.get(n.id);
        const cls = ['av-map-node', n.here ? 'av-map-here' : '', n.gate ? 'av-map-gate' : '', n.visited ? '' : 'av-map-seen', n.travel && !n.travel.disabled ? 'av-map-go' : ''].filter(Boolean).join(' ');
        const label = `${n.name}${n.here ? ' (hier)' : ''}${n.visited ? '' : ' (gesehen, nicht betreten)'}${n.notes.length ? ` · ${n.notes.map((f) => `${f.name} (${f.status})`).join(', ')}` : ''}${n.danger ? ` · ${n.danger} bekannte Gefahr${n.danger > 1 ? 'en' : ''}` : ''}`;
        const go = n.travel && !n.travel.disabled ? ` role="button" tabindex="0" data-av-map-travel="${esc(n.travel.key)}" aria-label="${esc(`Reise: ${n.name}`)}"` : '';
        parts.push(`<g class="${cls}"${go}><title>${esc(label)}</title><rect x="${p.x}" y="${p.y}" width="${BOX_W}" height="${BOX_H}" rx="7"/>`
            + (() => { const ls = labelLines(n), y0 = p.y + BOX_H / 2 + 4 - (ls.length - 1) * 6.5;
                return `<text x="${p.x + BOX_W / 2}" y="${y0}" text-anchor="middle">${ls.map((l, i) => `<tspan x="${p.x + BOX_W / 2}"${i ? ' dy="13"' : ''}>${esc(l)}</tspan>`).join('')}</text>`; })()
            + `${n.notes.length ? `<text class="av-map-note" x="${p.x + BOX_W - 4}" y="${p.y + 11}" text-anchor="end">!</text>` : ''}${n.danger ? `<text class="av-map-danger" x="${p.x + 5}" y="${p.y + 11}">☠</text>` : ''}</g>`);
    }
    // the next unexplored step: a stub at his own place only
    if (here) for (const [i, st] of m.stubs.entries()) {
        const p = mid(pos.get(here.id)), x = pos.get(here.id).x + BOX_W + 18, y = pos.get(here.id).y + i * 22 + (st.down ? 18 : 0);
        const go = st.disabled ? '' : ` role="button" tabindex="0" data-av-map-travel="${esc(st.key)}" aria-label="${esc(st.label)}"`;
        parts.push(`<g class="av-map-stub${st.disabled ? ' av-map-sealed' : ''}"${go}><title>${esc(st.disabled ? `${st.label} – ${st.disabled}` : st.label)}</title><line x1="${p.x + BOX_W / 2}" y1="${p.y}" x2="${x}" y2="${y + 8}"/>`
            + `<text x="${x + 4}" y="${y + 12}">${st.disabled ? '🔒' : st.down ? '↓ ?' : '→ ?'}</text></g>`);
    }
    const svg = `<svg class="av-map" role="img" aria-label="${esc(`Karte: ${m.name}`)}" viewBox="0 0 ${maxX} ${maxY}" width="${maxX}" height="${maxY}">`
        + `<defs><marker id="av-map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z"/></marker></defs>${parts.join('')}</svg>`;
    const lines = mapLines(m);
    return `<div class="av-map-head"><b>${esc(m.name)}</b>${m.back.length ? ` <span class="av-dim">· bekannter Rückweg ${m.back.length - 1} Abschnitt${m.back.length === 2 ? '' : 'e'}</span>` : ''}</div>`
        + `<div class="av-map-scroll">${svg}</div>`
        + `<details class="av-more"><summary>Als Liste</summary><ul class="av-list">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></details>`;
}
