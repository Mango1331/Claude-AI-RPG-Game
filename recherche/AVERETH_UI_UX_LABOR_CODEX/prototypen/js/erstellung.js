// Avereth Phase-2-Prototyp: graphische Charaktererstellung.
// Daten und Ablauf: creationOptions/creationResult (werkzeuge/views.mjs). Die führen den echten Ablauf der Engine aus
// (startCampaign, playerTurn "Mage", playerTurn "Flame Lance + Arcane Wave"), ohne Modell.
// Der Name ist in der Engine fest gesetzt (content/campaign_start.json: Alaric / Alaric Red). Eine Namenswahl wäre eine Kanonänderung.
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const S = { cls: null, picks: [], name: 'Alaric Red', done: false };
  let O, V, LABEL = { STR: 'Stärke', VIT: 'Zähigkeit', AGI: 'Gewandtheit', INT: 'Verstand', PER: 'Wahrnehmung', WIL: 'Wille' };
  const FIGS = { warrior: () => AvFig.FIG.warrior(), mage: () => AvFig.FIG.mage(), rogue: () => AvFig.FIG.rogue() };
  const RES = { mp: 'MP', sta: 'STA', hp: 'HP' };

  async function start() {
    const b = await AverethEngine.boot(); V = b.V;
    S.name = b.content?.['campaign_start.json']?.pc?.full_name || S.name;
    O = V.creationOptions();
    $('#boot').remove();
    draw();
  }
  function draw() {
    const c = O.classes.find((x) => x.id === S.cls);
    const step = S.done ? 3 : c ? (S.picks.length === O.choose ? 3 : 2) : 1;
    $('#steps').innerHTML = ['Klasse', `${O.choose} Fähigkeiten`, 'Abschluss'].map((l, i) => `<span class="${i + 1 < step || S.done ? 'done' : i + 1 === step ? 'on' : ''}">${i + 1} · ${l}</span>`).join('');
    $('#choose').innerHTML = `<div class="classes">${O.classes.map((k) => `<div class="cls ${k.id === S.cls ? 'on' : ''}" data-cls="${esc(k.id)}" tabindex="0">
        <div class="fig">${FIGS[k.id] ? FIGS[k.id]() : ''}</div><div class="nm">${esc(k.name)}</div>
        <div class="chips" style="justify-content:center;margin:6px 0">${k.favored.map((f) => `<span class="tag gold">${esc(LABEL[f] || f)} +1</span>`).join('')}</div>
        <div class="dim" style="font-size:12px">${esc(k.kit.map((i) => i.name).join(' · '))}</div>
        <div class="faint" style="font-size:11.5px;margin-top:4px">Grundangriff: ${esc(k.basic.type || '')}${k.basic.band ? ` · bis ${esc(k.basic.band)}` : ''}</div></div>`).join('')}</div>
      ${c ? `<div class="h" style="margin-top:18px">Wähle ${O.choose} Startfähigkeiten <span class="faint" style="text-transform:none;letter-spacing:0">(${S.picks.length}/${O.choose})</span></div>
        <div class="pool">${c.pool.map((k) => `<div class="sk ${S.picks.includes(k.id) ? 'on' : ''}" data-sk="${esc(k.id)}" tabindex="0"><span class="t">${esc(k.name)}</span>
          <span class="m">${esc([k.category, k.type].filter(Boolean).join(' · '))}</span>
          <span class="p">${k.cost ? `${k.cost.amount} ${RES[k.cost.resource] || k.cost.resource}` : 'frei'}${k.band ? ` · bis ${esc(k.band)}` : ''}${k.area ? ' · Fläche' : ''}</span>
          ${k.power ? `<span class="p" style="color:var(--ink-faint)">${esc(k.power)}</span>` : ''}<span class="m">${esc((k.effect || '').slice(0, 150))}</span></div>`).join('')}</div>
        <p class="faint" style="font-size:11.5px">${esc(c.growth || '')}</p>` : '<p class="dim" style="margin-top:16px">Wähle eine Klasse. Alles Weitere zeigt die Engine live: Werte, Ausrüstung, Kosten.</p>'}`;
    $$('[data-cls]').forEach((d) => d.onclick = () => { if (S.cls !== d.dataset.cls) { S.cls = d.dataset.cls; S.picks = []; S.done = false; } draw(); });
    $$('[data-sk]').forEach((d) => d.onclick = () => { const i = S.picks.indexOf(d.dataset.sk); if (i >= 0) S.picks.splice(i, 1); else if (S.picks.length < O.choose) S.picks.push(d.dataset.sk); else { S.picks.shift(); S.picks.push(d.dataset.sk); } S.done = false; draw(); });
    sheet(c);
  }
  function sheet(c) {
    const r = c && S.picks.length === O.choose ? V.creationResult(c, S.picks) : null;
    const stats = O.stats.map((k) => { const base = O.baseline[k], fav = c?.favored.includes(k) ? 1 : 0, v = r ? r.stats[k] : base + fav;
      return `<div class="statrow"><span>${esc(LABEL[k] || k)} <span class="faint num">${k}</span></span><span class="v">${v}</span><span class="plus">${v > base ? `+${v - base}` : ''}</span></div>`; }).join('');
    $('#sheet').innerHTML = `<div class="h">Charakterbogen</div><div style="font:600 20px var(--head);color:var(--gold-hi)">${esc(S.name)}</div><div class="faint" style="font-size:11px;margin:3px 0 10px">Name: <span class="src engine">Engine</span> fest gesetzt (campaign_start). Eine Namenswahl wäre eine Kanonänderung – offene Frage an dich.</div>
      <div style="height:170px;display:grid;place-items:end center">${c && FIGS[c.id] ? FIGS[c.id]().replace('<svg', '<svg style="width:110px"') : ''}</div>
      <div style="text-align:center;font:600 18px var(--head);color:var(--gold-hi)">${c ? esc(c.name) : '—'}</div>
      <div style="margin-top:8px">${stats}</div>
      ${r ? `<div class="grid3" style="margin-top:10px">${[['HP', r.hp], ['MP', r.mp], ['STA', r.sta], ['ATK', r.atk], ['MATK', r.matk], ['DEF', r.def]].map(([l, x]) => `<div class="card" style="text-align:center;padding:5px"><div class="faint" style="font-size:10.5px">${l}</div><div class="num" style="font-size:17px">${x ?? '—'}</div></div>`).join('')}</div>
        <div class="row" style="margin-top:8px"><span>Gold</span><b class="gold num">${r.gold}</b></div>${Object.entries(r.equipment).map(([k, v]) => `<div class="row"><span class="dim">${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}
        <div style="margin-top:10px;text-align:center">${S.done ? `<div class="good" style="margin-bottom:6px">✓ Engine: ${esc(r.events.join(', '))}</div><a class="btn primary" href="spielflaeche.html?szene=gilde">Zur Spielfläche (Aufzeichnung User30)</a>
          <p class="faint" style="font-size:11px">Ein neues Abenteuer bräuchte den Erzähler. Der Prototyp spielt deshalb mit dem aufgezeichneten Lauf weiter.</p>` : '<button class="btn primary" id="go">Abenteuer beginnen</button>'}</div>`
        : `<p class="faint" style="font-size:12px;margin-top:10px">${c ? `Noch ${O.choose - S.picks.length} Fähigkeit(en) wählen – dann rechnet die Engine Lebenspunkte, Mana, Ausdauer und Kampfwerte.` : ''}</p>`}`;
    $('#go') && ($('#go').onclick = () => { S.done = true; draw(); });
  }
  document.addEventListener('DOMContentLoaded', () => start().catch((e) => { $('#boot').textContent = `Fehler: ${e.message}`; console.error(e); }));
})();
