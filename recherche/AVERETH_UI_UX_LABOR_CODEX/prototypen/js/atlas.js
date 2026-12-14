// Avereth Phase-2-Prototyp: Atlas mit Zoomstufen (Reich → Ort → Dungeon).
// Gezeigt wird nur, was der Spieler kennt (knownPlace), nach Elternbaum. Die Engine hat keine Koordinaten. Die Lage
// auf der Karte ist deshalb eine Darstellung (Demo), die Nachbarschaft dagegen echt. Wege und Ziele kommen aus travelOptions.
// Grundzeit: arrivalFloor, eine vorläufige Pauschale ohne Distanz und KEINE Reisedauer (GPT FP-02). Aufbrechen bucht nur den Aufbruch. Die
// Ankunft bucht erst der Weltabgleich nach der Erzählung (FP-03).
(function () {
  const { $, $$, esc, h } = AV;
  const A = AV.Atlas = { zoom: 'reich', sel: null, vb: null, stealth: false };
  const KIND = { realm: 'Reich', settlement: 'Siedlung', region: 'Region', site: 'Ort', wilderness: 'Wildnis' };
  const short = (t, n = 30) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);

  A.open = function ({ place = null, option = null, dungeon = false } = {}) {
    const v = AV.view;
    A.zoom = dungeon && v.dungeon && !v.dungeon.error ? 'dungeon' : place ? 'reich' : (v.dungeon && !v.dungeon.error ? 'dungeon' : 'reich');
    A.sel = option ? v.travel.options.find((o) => o.key === option)?.to : place || null;
    if (A.sel && typeof A.sel !== 'string') A.sel = null;
    A.vb = null;
    A.stealth = false; // ein Haken aus einem früheren Öffnen gilt nie still weiter (Schlussprüfung zu ENT-39)
    A.draw();
  };
  A.goOption = function (key) { const o = AV.view.travel.options.find((x) => x.key === key); if (o) A.go(o); };

  // ------------------------------------------------------------------ Lage (deterministisch, nur Darstellung)
  function layout(places) {
    const by = Object.fromEntries(places.map((p) => [p.id, { ...p, kids: [] }]));
    const roots = [];
    Object.values(by).forEach((p) => (p.parent && by[p.parent] ? by[p.parent].kids.push(p) : roots.push(p)));
    const pos = {};
    const W = 1600, H = 1000, cx = W / 2, cy = H / 2;
    const place = (node, x, y, ang, depth) => {
      pos[node.id] = { x, y, depth };
      const kids = node.kids.sort((a, b) => (b.here || b.visited) - (a.here || a.visited) || a.name.localeCompare(b.name));
      const n = kids.length; if (!n) return;
      const r = depth === 0 ? 330 : depth === 1 ? 175 : 95;
      const spread = depth === 0 ? Math.PI * 2 : Math.min(Math.PI * 1.15, 0.55 * n + 0.4);
      kids.forEach((k, i) => {
        const a = depth === 0 ? (i / n) * Math.PI * 2 - Math.PI / 2 : ang - spread / 2 + (n === 1 ? spread / 2 : (i * spread) / (n - 1));
        place(k, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.78, a, depth + 1);
      });
    };
    if (roots.length === 1) place(roots[0], cx, cy, 0, 0);
    else roots.forEach((rt, i) => place(rt, cx + (i - (roots.length - 1) / 2) * 520, cy, -Math.PI / 2, 0));
    return { pos, by };
  }

  A.draw = function () {
    const v = AV.view;
    const el = h(`<div class="atlas"><div class="zoom"><button class="btn small ${A.zoom === 'reich' ? 'on' : ''}" data-z="reich">Reich</button><button class="btn small ${A.zoom === 'ort' ? 'on' : ''}" data-z="ort">Ort</button>
      <button class="btn small ${A.zoom === 'dungeon' ? 'on' : ''}" data-z="dungeon" ${v.dungeon && !v.dungeon.error ? '' : 'disabled title="nur in einem Dungeon"'}>Dungeon</button><button class="btn small ghost" data-close="1">Schließen <span class="kbd">Esc</span></button></div>
      <svg class="map" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid meet"></svg>
      <div class="info pane"></div>
      <details class="legend pane" style="font-size:11.5px"><summary class="h" style="cursor:pointer">Legende ▸</summary>
        <div>◉ hier · ● besucht · ◌ nur durch Bericht bekannt · <span class="bad">●</span> Dungeon · <span class="gold">★</span> Auftragsziel · <svg viewBox="-13 -13 26 26" width="14" height="14" style="vertical-align:-2px">${AvFig.guildMark(12)}</svg> Gildenhalle (Gildenzeichen nach ENT-278, vereinfacht)</div>
        <div class="faint" style="margin-top:4px">Anordnung: Darstellung (die Engine kennt keine Koordinaten). Nachbarschaft, Wissen und Wege: Engine.</div>
        <span class="src demo">Lage: Demo</span> <span class="src engine">Orte, Wissen, Wege: Engine</span></details></div>`);
    AV.overlay(el).style.background = 'none';
    $$('[data-z]', el).forEach((b) => b.onclick = () => { A.zoom = b.dataset.z; A.vb = null; A.draw(); });
    $('[data-close]', el).onclick = AV.closeOverlay;
    if (A.zoom === 'dungeon') drawDungeon(el); else drawWorld(el);
    A.info(el);
    pan($('svg.map', el));
  };

  function drawWorld(el) {
    const v = AV.view, at = v.atlas;
    const quests = new Set((v.quests || []).filter((q) => q.status === 'active' && q.target).map((q) => q.target));
    const { pos, by } = layout(at.places);
    const svg = $('svg.map', el);
    const edges = at.places.filter((p) => p.parent && pos[p.parent]).map((p) => `<path class="edge tree" d="M${pos[p.parent].x} ${pos[p.parent].y} L${pos[p.id].x} ${pos[p.id].y}"/>`).join('');
    // Wege von hier (travelOptions): Linien vom aktuellen Ort zum Ziel
    const here = at.here && pos[at.here] ? pos[at.here] : null;
    // Nur der Weg zum gewählten Ziel wird gezeichnet (alle Wege gleichzeitig waren unlesbar – Experiment verworfen).
    const reach = new Set((v.travel?.options || []).filter((o) => typeof o.to === 'string' && pos[o.to] && o.to !== at.here).map((o) => o.to));
    const ways = here && A.sel && reach.has(A.sel)
      ? `<path class="edge" d="M${here.x} ${here.y} Q${(here.x + pos[A.sel].x) / 2} ${Math.min(here.y, pos[A.sel].y) - 60} ${pos[A.sel].x} ${pos[A.sel].y}" style="stroke:#f0d79e;stroke-width:2.5;stroke-dasharray:8 5"><animate attributeName="stroke-dashoffset" values="26;0" dur="1.2s" repeatCount="indefinite"/></path>` : '';
    const nodes = at.places.map((p) => {
      const q = pos[p.id]; if (!q) return '';
      const r = p.kind === 'realm' ? 26 : p.kind === 'settlement' || p.kind === 'region' ? 18 : 11;
      const cls = ['node', p.here ? 'here' : '', p.known === 'reported' && !p.visited ? 'reported' : '', p.dungeon ? 'dungeon' : '', A.sel === p.id ? 'sel' : ''].join(' ');
      // Gildenhalle: das festgelegte Gildenzeichen (ENT-278: Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf Dunkelgrün)
      const icon = p.dungeon ? '☠' : p.guild ? '' : p.kind === 'settlement' ? '⌂' : p.kind === 'realm' ? '♛' : '';
      return `<g class="${cls}${reach.has(p.id) ? ' reach' : ''}" data-place="${esc(p.id)}" transform="translate(${q.x} ${q.y})"><circle r="23" cy="5" fill="transparent"/><circle class="base" r="${r}"/>${icon ? `<text text-anchor="middle" y="5" style="font-size:${r}px;stroke-width:0">${icon}</text>` : ''}${p.guild ? AvFig.guildMark(r * 0.8) : ''}
        ${quests.has(p.id) ? `<text x="${r + 2}" y="${-r + 4}" style="fill:#f0d79e;font-size:16px;stroke-width:3">★</text>` : ''}${p.here && AV.settings.anim==='voll' ? `<circle r="${r + 7}" fill="none" stroke="#f0d79e" stroke-width="1.5" opacity=".7"><animate attributeName="r" values="${r + 4};${r + 12};${r + 4}" dur="2.4s" repeatCount="indefinite"/></circle>` : ''}
        <text text-anchor="middle" y="${r + 16}">${esc(short(p.name, p.kind === 'site' || p.kind === 'wilderness' ? 26 : 34))}</text></g>`;
    }).join('');
    svg.innerHTML = `<defs><radialGradient id="paper" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#3a2f22"/><stop offset="1" stop-color="#15110c"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#paper)"/>${edges}${ways}${nodes}`;
    // Ort-Zoom: auf die Siedlung des aktuellen Orts
    if (!A.vb) {
      if (A.zoom === 'ort' && here) {
        let town = at.here; while (by[town]?.parent && by[town].kind !== 'settlement' && by[town].kind !== 'region') town = by[town].parent;
        const c = pos[town] || here; A.vb = [c.x - 330, c.y - 210, 660, 420];
      } else A.vb = [230, -20, 1600, 1040]; // Mitte links der Infotafel
    }
    svg.setAttribute('viewBox', A.vb.join(' '));
    $$('[data-place]', svg).forEach((g) => g.onclick = (e) => { e.stopPropagation(); A.sel = g.dataset.place; A.stealth = false; A.draw(); });
  }

  function drawDungeon(el) {
    const d = AV.view.dungeon, svg = $('svg.map', el);
    const levels = [...new Set(d.nodes.map((n) => n.level))].sort((a, b) => a - b);
    const pos = {};
    d.nodes.forEach((n) => { const li = levels.indexOf(n.level); pos[n.id] = { x: 220 + (n.section ?? 0) * 260, y: 170 + li * 250 }; });
    const stubs = (d.stubs || []).map((s, i) => { const from = d.here && pos[d.here] ? pos[d.here] : { x: 200, y: 200 }; return { ...s, x: from.x + 220, y: from.y + (s.down ? 220 : 0) + i * 40 }; });
    const edges = d.edges.filter((e) => pos[e.from] && pos[e.to]).map((e) => `<path class="edge" d="M${pos[e.from].x} ${pos[e.from].y} L${pos[e.to].x} ${pos[e.to].y}" style="stroke-width:${e.blocked ? 1 : 6};stroke:${e.blocked ? '#e07a6a' : 'rgba(204,166,98,.35)'}"/>`).join('')
      + stubs.map((s) => { const from = pos[d.here]; return from ? `<path class="edge" d="M${from.x} ${from.y} L${s.x} ${s.y}" style="stroke-dasharray:8 6;stroke-width:4"/>` : ''; }).join('');
    const nodes = d.nodes.map((n) => { const q = pos[n.id]; const cls = ['node', n.here ? 'here' : '', !n.visited ? 'reported' : '', n.gate ? 'dungeon' : '', A.sel === n.id ? 'sel' : ''].join(' ');
      return `<g class="${cls}" data-place="${esc(n.id)}" transform="translate(${q.x} ${q.y})"><rect class="base" x="-70" y="-34" width="140" height="68" rx="10" style="fill:#241b13;stroke:${n.here ? '#f0d79e' : '#d4ae68'};stroke-width:${n.here ? 3 : 1.5}"/>
        <text text-anchor="middle" y="-6">${esc(short(n.name, 22))}</text>${n.notes.map((x, i) => `<text class="sub" text-anchor="middle" y="${12 + i * 13}">⚠ ${esc(short(x.name, 24))}</text>`).join('')}</g>`; }).join('')
      + stubs.map((s, i) => `<g class="node reported" data-stub="${i}" transform="translate(${s.x} ${s.y})"><rect class="base" x="-80" y="-26" width="160" height="52" rx="10" style="fill:#15110c;stroke:#d4ae68;stroke-dasharray:6 4"/><text text-anchor="middle" y="5">? ${esc(short(s.label.replace(/^Weiter \(unerkundet\): /, ''), 22))}</text></g>`).join('');
    svg.innerHTML = `<rect width="1600" height="1000" fill="#0f0c09"/>${levels.map((l, i) => `<text x="40" y="${176 + i * 250}" style="fill:#8a7f6b;font:600 14px var(--head)">${l === 0 ? 'Tor' : `Ebene ${l}`}</text>`).join('')}${edges}${nodes}`;
    A.vb = A.vb || [0, 0, 1600, 1000];
    svg.setAttribute('viewBox', A.vb.join(' '));
    $$('[data-place]', svg).forEach((g) => g.onclick = () => { A.sel = g.dataset.place; A.stealth = false; A.draw(); });
    $$('[data-stub]', svg).forEach((g) => g.onclick = () => { A.sel = `stub:${g.dataset.stub}`; A.stealth = false; A.draw(); });
  }

  A.info = function (el) {
    const v = AV.view, box = $('.info', el);
    const opts = (v.travel?.options || []);
    if (!A.sel) {
      box.innerHTML = `<div class="h">Wege von hier</div>${v.travel?.blocked ? `<div class="why">${esc(v.travel.blocked)}</div>` : ''}${(v.travel?.groups || []).map((g) => `<div class="faint" style="font-size:11px;margin-top:6px">${esc(g.label)}</div>${g.options.map((o) => wayBtn(o)).join('')}`).join('')}`;
    } else if (String(A.sel).startsWith('stub:')) {
      const s = v.dungeon.stubs[+A.sel.slice(5)];
      const o = opts.find((x) => x.key === s.key);
      box.innerHTML = `<div class="h">Unerkundet</div><div>${esc(s.label)}</div><div class="faint" style="font-size:12px;margin:6px 0">Was dort liegt, weiß Alaric nicht. Die Engine würfelt den Abschnitt erst beim Betreten.</div>${o ? wayBtn(o, true) : ''}`;
    } else {
      const p = v.atlas.places.find((x) => x.id === A.sel) || (v.dungeon?.nodes || []).map((n) => ({ id: n.id, name: n.name, kind: 'site', visited: n.visited, here: n.here })).find((x) => x.id === A.sel);
      const mine = opts.filter((o) => o.to === A.sel);
      const q = (v.quests || []).filter((x) => x.target === A.sel);
      box.innerHTML = p ? `<div class="h">${esc(KIND[p.kind] || p.kind || 'Ort')}${p.dungeon ? ' · Dungeon' : ''}</div><div style="font:600 15px var(--prose)">${esc(p.name)}</div>
        <div class="chips" style="margin:6px 0">${p.here ? '<span class="tag gold">hier</span>' : ''}${p.visited ? '<span class="tag green">besucht</span>' : ''}${p.known === 'reported' ? '<span class="tag dash">nur durch Bericht bekannt</span>' : ''}${p.guild ? '<span class="tag">Gilde</span>' : ''}</div>
        ${p.base_min ? `<div class="row"><span>Grundzeit</span><b class="num">Pauschale ${p.base_min} min</b></div><div class="faint" style="font-size:11px">Vorläufige Engine-Pauschale (arrivalFloor) ohne Distanz – keine Reisedauer, keine Ankunftszeit. Ein Halt unterwegs bucht weniger und Alaric kommt nicht an; Ereignisse und Erzählung können verlängern.</div>` : ''}
        ${q.map((x) => `<div class="card" style="margin-top:6px"><span class="gold">★</span> ${esc(x.title)} <span class="faint">${esc((x.goal || '').slice(0, 80))}</span></div>`).join('')}
        <div style="margin-top:8px">${mine.length ? mine.map((o) => wayBtn(o, true)).join('') : '<span class="faint" style="font-size:12px">Kein direkter Weg von hier angeboten.</span>'}</div>` : '';
    }
    $$('[data-way]', box).forEach((b) => b.onclick = () => A.go(opts.find((o) => o.key === b.dataset.way), A.stealth));
    $$('[data-st]', box).forEach((c) => c.onchange = () => { A.stealth = c.checked; });
  };
  const wayBtn = (o, big) => `<div class="way" style="align-items:center"><span>${esc(o.label)}${o.sub ? ` <span class="faint" style="font-size:11px">${esc(o.sub)}</span>` : ''}</span>
    <span>${(o.tags || []).map((t) => `<span class="tag ${t === 'Auftrag' ? 'gold' : t === 'Dungeon' ? 'red' : t === 'gehört' ? 'dash' : ''}">${esc(t)}</span>`).join(' ')} <button class="btn small ${big ? 'primary' : ''}" data-way="${esc(o.key)}" ${o.disabled ? 'disabled' : ''}>Aufbrechen</button></span></div>${big ? `<label style="font-size:11.5px" class="dim"><input type="checkbox" data-st="1" ${A.stealth ? 'checked' : ''}> ${o.scope === 'destination' ? 'Leise ankommen' : 'Leise gehen'}</label>` : ''}`;

  /** Aufbruch über den echten HUD-Pfad: dieselbe Wahl, die das Reisefeld sendet. */
  // „Leise gehen“/„Leise ankommen“ (Beschriftung wie stealthOf in travel_options.js) gilt nur für diesen einen Aufbruch, wie im Produkt am gewählten Reiseschritt (action_composer.js).
  // Danach wird der Haken zurückgesetzt; Hotspots und Layout A+ brechen nie heimlich auf. Kein Dauerschleichen (ENT-39).
  A.go = async function (o, stealth = false) {
    if (!o) return;
    A.stealth = false;
    const sel = { kind: 'go', move: o.kind === 'continue' ? 'continue' : 'go', to: o.to, label: o.label, ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), ...(stealth ? { stealth: true } : {}) };
    let text; try { text = AV.boot.V.actionText(sel, AV.state, AV.boot.content); } catch { text = null; }
    text = text || `I head for ${o.label}.`;
    AV.closeOverlay();
    const before = AV.state.scene?.at;
    const r = await AV.act({ selection: sel, text, label: o.label });
    if (r?.booked && !r.recorded) {
      const moved = AV.state.scene?.at !== before;
      AV.toast(moved ? 'Gebucht: Ortswechsel.' : 'Gebucht: der Aufbruch (Ziel gesetzt). Ankunft und Wegereignisse bucht erst der Weltabgleich nach der Erzählung – im Prototyp offen.');
    }
  };

  // ------------------------------------------------------------------ Zoom und Verschieben
  function pan(svg) {
    let drag = null;
    svg.onwheel = (e) => { e.preventDefault(); const f = e.deltaY > 0 ? 1.15 : 0.87; const r = svg.getBoundingClientRect(); const [x, y, w, hh] = A.vb;
      const mx = x + ((e.clientX - r.left) / r.width) * w, my = y + ((e.clientY - r.top) / r.height) * hh;
      A.vb = [mx - (mx - x) * f, my - (my - y) * f, Math.min(2400, w * f), Math.min(1500, hh * f)]; svg.setAttribute('viewBox', A.vb.join(' ')); };
    svg.onpointerdown = (e) => { if (e.target.closest('[data-place],[data-stub]')) return; drag = { x: e.clientX, y: e.clientY, vb: [...A.vb] }; svg.setPointerCapture(e.pointerId); };
    svg.onpointermove = (e) => { if (!drag) return; const r = svg.getBoundingClientRect(); const k = drag.vb[2] / r.width;
      A.vb = [drag.vb[0] - (e.clientX - drag.x) * k, drag.vb[1] - (e.clientY - drag.y) * k, drag.vb[2], drag.vb[3]]; svg.setAttribute('viewBox', A.vb.join(' ')); };
    svg.onpointerup = () => { drag = null; };
  }
})();
