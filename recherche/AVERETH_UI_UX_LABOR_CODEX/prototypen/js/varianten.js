// Avereth Phase-2-Prototyp: Layoutvarianten auf denselben Engine-Daten.
// - hybrid: Abenteurer-Rahmen und lebendige Bühne. Der Standard, siehe kern.js.
// - vn: Erzählbühne ohne Seitenleisten. Kleines Kopf-HUD, Erzählung als Untertitel, Bücher über Tasten.
// - modus: eigene Bildschirme je Modus (Szene, Kampf, Atlas, Bücher) mit hartem Wechsel.
// - aplus: Layout A+ als Vergleich. Die Chatspalte wie heute in SillyTavern, das HUD in der Nachricht.
(function () {
  const { $, $$, esc, h } = AV;
  const VA = AV.Varianten = {};

  VA.vnhud = function () {
    const s = AV.view.status || {};
    let el = $('#vnhud');
    if (!el) { el = h('<div id="vnhud"></div>'); $('#stage').append(el); }
    el.innerHTML = `<div class="medal">${AvFig.FIG.mage()}</div><div><div style="font:600 13px var(--head)">${esc(s.name)} <span class="faint" style="font:11px var(--body)">St. ${s.level} · ${esc(s.cls)}</span></div>
      <div class="bars">${AV.bar('hp', 'HP', s.hp?.v, s.hp?.max)}${AV.bar('mp', 'MP', s.mp?.v, s.mp?.max)}</div></div>
      <div class="chips" style="margin-left:6px">${[['charakter', 'C'], ['inventar', 'I'], ['chronik', 'J'], ['personen', 'P'], ['auftraege', 'Q'], ['atlas', 'M']].map(([k, kb]) => `<button class="btn small" data-vb="${k}" title="${k}">${kb}</button>`).join('')}</div>`;
    $$('[data-vb]', el).forEach((b) => b.onclick = () => AV.openBook(b.dataset.vb));
  };

  VA.modehud = function () {
    let el = $('#modehud');
    if (!el) { el = h('<div id="modehud"></div>'); $('#stage').append(el); }
    const s = AV.view.status || {};
    el.innerHTML = `<span class="chip">${esc(s.name)} · ${s.hp?.v}/${s.hp?.max} HP · ${s.mp?.v}/${s.mp?.max} MP</span>
      <button class="btn small ${AV.ui.mode === 'szene' ? 'on' : ''}" data-mm="szene">Szene</button><button class="btn small ${AV.ui.mode === 'kampf' ? 'on' : ''}" data-mm="kampf" ${AV.view.combat || (AV.view.people || []).some((p) => p.hostile) ? '' : 'disabled'}>Kampf</button>
      <button class="btn small" data-mm="atlas">Atlas</button><button class="btn small" data-mm="buch">Bücher</button>`;
    $$('[data-mm]', el).forEach((b) => b.onclick = () => {
      const m = b.dataset.mm;
      if (m === 'atlas') return AV.Atlas.open({});
      if (m === 'buch') return AV.Buecher.open('charakter');
      if (m === 'kampf') return AV.Kampf.prepareStart();
      AV.setMode('szene');
    });
  };

  /** Layout A+: die Erzählung als Chatnachricht mit eingebettetem HUD (wie die heutige Erweiterung, verfeinert). */
  VA.aplus = function () {
    const v = AV.view, s = v.status || {};
    const ways = (v.travel?.options || []).slice(0, 5).map((o) => `<button class="btn small" data-aw="${esc(o.key)}">${esc(o.label.slice(0, 40))}</button>`).join(' ');
    const people = (v.people || []).slice(0, 6).map((p) => `<span class="chip ${p.hostile ? 'bad' : p.party ? 'good' : ''}">${esc(p.label)}</span>`).join(' ');
    const det = h(`<details class="hudmsg" open><summary>Avereth · ${esc(s.place || '')} · ${esc(s.clock || '')}</summary>
      <div class="grid2" style="margin-top:6px"><div class="bars">${AV.bar('hp', 'HP', s.hp?.v, s.hp?.max)}${AV.bar('mp', 'MP', s.mp?.v, s.mp?.max)}${AV.bar('sta', 'STA', s.sta?.v, s.sta?.max)}</div>
      <div style="font-size:12px">Stufe ${s.level} · ${esc(s.cls)} · ${esc(s.coin)}<br>${people || '<span class="faint">niemand hier</span>'}</div></div>
      ${ways ? `<div style="margin-top:6px"><span class="faint" style="font-size:11px">Wege:</span> ${ways}</div>` : ''}
      <div class="faint" style="font-size:11px;margin-top:6px">Vergleich: dieselben Daten im heutigen Chat-Layout. Bühne, Figuren und Hotspots fehlen hier absichtlich.</div></details>`);
    $('#narr').append(det);
    $$('[data-aw]', det).forEach((b) => b.onclick = () => AV.Atlas.goOption(b.dataset.aw));
  };

  // nach jedem Rendern die Variante nachziehen
  const base = AV.render;
  AV.render = function () {
    base();
    if (AV.settings.layout === 'aplus') VA.aplus();
    if (AV.settings.layout === 'vn') VA.vnhud(); else $('#vnhud')?.remove();
    if (AV.settings.layout === 'modus') VA.modehud(); else $('#modehud')?.remove();
  };
})();
