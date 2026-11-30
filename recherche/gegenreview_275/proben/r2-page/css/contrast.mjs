// r2-page (C): WCAG 2.x contrast of the colour pairs the hub, its panes, the turn card and the map use (style.css at
// d853050e). Semi-transparent layers are composited in paint order over a backdrop; the backdrop of the composer is
// SillyTavern's own (theme, background picture): computed for black and for white as the two bounds, and for ST's default
// dark blur tint rgb(23,23,23). Gradients: both ends. Group opacity (disabled .45, older turn card .8, older HUD .7):
// the element is painted first, then blended over what lies below it.
const hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat([1]); };
const rgba = (r, g, b, a = 1) => [r, g, b, a];
const over = (top, under) => { const a = top[3]; return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat([1]); };
const stack = (...layers) => layers.reduce((acc, l) => over(l, acc)); // first = bottom (opaque)
const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const T = {
  ink: hex('#ece4d4'), dim: hex('#b9ad96'), faint: hex('#8a7f6b'), gold: hex('#d4ae68'), goldHi: hex('#f0d79e'),
  good: hex('#8dbb6f'), bad: hex('#e07a6a'), warn: hex('#e3ac4f'), info: hex('#b9c7d6'),
  panel: rgba(21, 18, 14, .95), panel2: rgba(33, 27, 21, .96),
  btnTop: rgba(70, 56, 40, .97), btnBot: rgba(40, 32, 24, .97), hovTop: rgba(96, 76, 50, .97), hovBot: rgba(52, 41, 29, .97),
  onTop: rgba(120, 92, 52, .97), onBot: rgba(70, 54, 34, .97), sendTop: hex('#8a6a33'), sendBot: hex('#5d4521'),
  dangerTop: rgba(120, 40, 32, .85), dangerBot: rgba(70, 24, 20, .9), focusDark: hex('#14110e'),
};
const BACK = { black: rgba(0, 0, 0), stDark: rgba(23, 23, 23), white: rgba(255, 255, 255) };
const rows = [];
const add = (what, fg, bgOf, need) => { for (const [bk, b] of Object.entries(BACK)) { const bg = bgOf(b); const f = typeof fg === 'function' ? fg(b) : fg; rows.push({ what, backdrop: bk, ratio: ratio(f, bg), need }); } };
// composer ground: linear-gradient(panel-2 top -> panel bottom) over the backdrop; a pane (.avereth-shop) adds the same again
const groundTop = (b) => stack(b, T.panel2), groundBot = (b) => stack(b, T.panel);
const paneTop = (b) => stack(b, T.panel2, T.panel2), paneBot = (b) => stack(b, T.panel, T.panel);
for (const [name, g] of [['composer top', groundTop], ['composer bottom', groundBot], ['pane top', paneTop], ['pane bottom', paneBot]]) {
  for (const t of ['ink', 'dim', 'faint', 'gold', 'goldHi', 'warn', 'bad', 'good']) add(`${t} text on ${name}`, T[t], g, 4.5);
}
// a card in a pane: rgba(255,255,255,.035) -> rgba(0,0,0,.15) over the pane
add('ink on card top (pane)', T.ink, (b) => stack(b, T.panel2, T.panel2, rgba(255, 255, 255, .035)), 4.5);
add('gold card-meta on card top (pane)', T.gold, (b) => stack(b, T.panel2, T.panel2, rgba(255, 255, 255, .035)), 4.5);
add('dim on card bottom (pane)', T.dim, (b) => stack(b, T.panel, T.panel, rgba(0, 0, 0, .15)), 4.5);
// buttons (ink text), on the pane
for (const [n, top, bot] of [['button', T.btnTop, T.btnBot], ['button hover', T.hovTop, T.hovBot], ['button pressed', T.onTop, T.onBot], ['send/primary', T.sendTop, T.sendBot], ['danger', T.dangerTop, T.dangerBot]]) {
  add(`ink on ${n} top`, T.ink, (b) => stack(b, T.panel2, T.panel2, top), 4.5);
  add(`ink on ${n} bottom`, T.ink, (b) => stack(b, T.panel, T.panel, bot), 4.5);
}
// disabled: the button group at opacity .45 over the pane (text and button painted, then blended)
const dis = (fg, btn, pane) => (b) => { const p = pane(b); return over([...over(fg, stack(p, btn)).slice(0, 3), .45], p); };
const disBg = (btn, pane) => (b) => { const p = pane(b); return over([...stack(p, btn).slice(0, 3), .45], p); };
add('DISABLED ink on button top (opacity .45)', dis(T.ink, T.btnTop, paneTop), disBg(T.btnTop, paneTop), 4.5);
add('DISABLED reason "Gesperrt: …" (warn) inside a disabled option card (opacity .45)', dis(T.warn, T.btnTop, paneTop), disBg(T.btnTop, paneTop), 4.5);
add('DISABLED option-sub (dim) inside a disabled option card (opacity .45)', dis(T.dim, T.btnTop, paneTop), disBg(T.btnTop, paneTop), 4.5);
// tabs: transparent, dim text on the composer; active: gold-hi on rgba(212,174,104,.12); count faint; disabled tab .45 with dim
add('tab (dim) on composer', T.dim, groundTop, 4.5);
add('active tab (gold-hi) on its tint', T.goldHi, (b) => stack(b, T.panel2, rgba(212, 174, 104, .12)), 4.5);
add('tab count (faint, .78em) on composer', T.faint, groundTop, 4.5);
add('DISABLED tab (dim at .45) on composer', (b) => over([...T.dim.slice(0, 3), .45], groundTop(b)), groundTop, 4.5);
// chip of the draft: gold-hi on rgba(212,174,104,.12) over the composer
add('draft chip (gold-hi) on its tint', T.goldHi, (b) => stack(b, T.panel, rgba(212, 174, 104, .12)), 4.5);
// badge gold: #1a140c on #d4ae68
rows.push({ what: 'badge "bereit"/"Angebot": #1a140c on gold', backdrop: '-', ratio: ratio(hex('#1a140c'), T.gold), need: 4.5 });
// turn card: rgba(33,27,21,.95)->rgba(21,18,14,.95) over the message; chips on rgba(0,0,0,.18); older cards opacity .8
const card = (b) => stack(b, rgba(33, 27, 21, .95)), chipBg = (b) => stack(b, rgba(33, 27, 21, .95), rgba(0, 0, 0, .18));
for (const t of ['good', 'bad', 'goldHi', 'warn', 'dim', 'ink']) add(`turn card chip ${t}`, T[t], chipBg, 4.5);
add('turn card head (gold) on card', T.gold, card, 4.5);
for (const t of ['dim', 'bad']) add(`OLDER turn card (opacity .8) chip ${t}`, (b) => over([...T[t].slice(0, 3), .8], stack(b, rgba(33, 27, 21, .95 * .8), rgba(0, 0, 0, .18 * .8))), (b) => stack(b, rgba(33, 27, 21, .95 * .8), rgba(0, 0, 0, .18 * .8)), 4.5);
// map: node text ink on rgba(40,32,24,.9) over the pane; level labels faint (10px); "here" fill rgba(120,92,52,.55); seen rgba(30,25,20,.6)
add('map node text (ink) on node', T.ink, (b) => stack(b, T.panel2, T.panel2, rgba(40, 32, 24, .9)), 4.5);
add('map node text (ink) on "here" node', T.ink, (b) => stack(b, T.panel2, T.panel2, rgba(120, 92, 52, .55)), 4.5);
add('map level label (faint, 10px) on pane', T.faint, paneTop, 4.5);
add('map stub text (dim) on pane', T.dim, paneTop, 4.5);
// older reply HUD (opacity .7): ink on the HUD panel; "Stand · " faint at .7
const hud = (b) => stack(b, rgba(33, 27, 21, .95));
add('OLDER HUD body (ink at .7)', (b) => over([...T.ink.slice(0, 3), .7], stack(b, rgba(33, 27, 21, .95 * .7))), (b) => stack(b, rgba(33, 27, 21, .95 * .7)), 4.5);
add('OLDER HUD "Stand · " (faint at .7)', (b) => over([...T.faint.slice(0, 3), .7], stack(b, rgba(33, 27, 21, .95 * .7))), (b) => stack(b, rgba(33, 27, 21, .95 * .7)), 4.5);
// focus ring (non-text, WCAG 1.4.11: 3:1): the gold-hi ring against the pane, the dark inner ring against the button
add('FOCUS outer ring gold-hi vs pane', T.goldHi, paneTop, 3);
add('FOCUS inner ring #14110e vs button top', T.focusDark, (b) => stack(b, T.panel2, T.panel2, T.btnTop), 3);
add('FOCUS outer ring gold-hi vs inner ring', T.goldHi, () => T.focusDark, 3);
// .161 rules that win inside messages (see specificity.mjs): focus = black 2px outline at 2px offset + white 2px/6px rings
add('.161 FOCUS in messages: white ring vs dark HUD', hex('#ffffff'), hud, 3);
add('.161 HOVER in messages: white text on black', hex('#ffffff'), () => hex('#000000'), 4.5);
const fmt = (x) => x.toFixed(2);
const fails = rows.filter((r) => r.ratio < r.need);
console.log('pair'.padEnd(92), 'backdrop'.padEnd(8), 'ratio', 'need');
for (const r of rows) console.log(r.what.padEnd(92), String(r.backdrop).padEnd(8), fmt(r.ratio).padStart(5), r.need, r.ratio < r.need ? '  BELOW' : '');
console.log(`\n${fails.length} of ${rows.length} pair/backdrop combinations below their threshold`);
