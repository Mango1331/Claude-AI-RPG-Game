// Avereth Phase-2-Prototyp: Aufstiegszeremonie (Punkte verteilen, Entwicklungen wählen) und Rast.
// - Die Vorschau der abgeleiteten Werte ist die Engine-Formel (deriveCharacter) auf einer Kopie des Bogens. Gebucht
//   wird erst mit #assign.
// - Klassenwahl und Fähigkeitsentwicklung: development.accept/decline über den HUD-Pfad.
// - Rast: #rest über den Systembefehlspfad. Die Ortseinschätzung kommt aus restPlaceLine.
(function () {
  const { $, $$, esc, h } = AV;
  const U = AV.Aufstieg = { add: {} };

  U.open = function () {
    const g = AV.view.growth || {};
    U.add = {};
    if (!g.free && !(g.offers || []).length) { AV.toast('Gerade gibt es nichts zu verteilen oder zu wählen.'); return; }
    if (g.calm === false) { AV.toast('Im Kampf wird nicht verteilt. Freie Punkte und Entwicklungen gibt es nach dem Kampf.'); return; }
    U.draw();
  };
  const derived = (add) => {
    const sh = structuredClone(AV.state.entities.pc.sheet);
    for (const [k, n] of Object.entries(add)) sh.stats[k] = (sh.stats[k] || 0) + n;
    try { return AV.boot.E.deriveCharacter(sh, AV.boot.content); } catch { return null; }
  };
  U.draw = function () {
    $('.ceremony')?.remove();
    const g = AV.view.growth || {}, st = AV.view.status || {};
    const used = Object.values(U.add).reduce((a, b) => a + b, 0), left = (g.free || 0) - used;
    const d0 = derived({}), d1 = derived(U.add);
    const DER = [['maxHp', 'HP'], ['maxMp', 'MP'], ['maxSta', 'STA'], ['atk', 'ATK'], ['matk', 'MATK'], ['def', 'DEF'], ['mdef', 'MDEF']];
    const der = d0 && d1 ? DER.filter(([k]) => d0[k] != null).map(([k, l]) => `<div class="card" style="text-align:center;padding:6px"><div class="faint" style="font-size:10.5px">${l}</div><div class="num" style="font-size:17px">${Math.round(d1[k])}${d1[k] !== d0[k] ? ` <span class="plus">+${Math.round(d1[k] - d0[k])}</span>` : ''}</div></div>`).join('') : '';
    const statRows = (g.stats || []).map((x) => `<div class="statrow"><span>${esc(x.label)} <span class="faint num">${esc(x.key)}</span></span><span class="v">${x.value}</span>
      <span class="chips"><button class="btn small" data-m="${esc(x.key)}" ${U.add[x.key] ? '' : 'disabled'}>−</button><button class="btn small" data-p="${esc(x.key)}" ${left > 0 ? '' : 'disabled'}>+</button></span>
      <span class="v" style="color:var(--gold-hi)">${U.add[x.key] ? x.value + U.add[x.key] : ''}</span><span class="plus">${U.add[x.key] ? `+${U.add[x.key]}` : ''}</span></div>`).join('');
    const offers = (g.offers || []).map((o) => o.options ? `<div class="h" style="margin:12px 0 6px">${esc(o.name)}</div><div class="faint" style="font-size:12px;margin-bottom:6px">${esc(o.text)}</div>
        <div class="grid2">${o.options.map((x) => `<div class="choice" data-dev="${esc(x.id)}"><div class="t">${esc(x.name)}</div><div class="dim" style="font-size:12.5px">${esc(x.text.replace(/^.*? — /, ''))}</div></div>`).join('')}</div>
        <div class="chips" style="margin-top:6px"><button class="btn small ghost" data-decline="${esc(o.id)}">Später entscheiden (ablehnen verschiebt nur)</button></div>`
      : `<div class="choice" style="margin-top:10px;display:flex;justify-content:space-between;gap:10px;align-items:center" data-x="1"><div><div class="t">${o.evolution ? 'Entwicklung: ' : ''}${esc(o.name)}</div><div class="dim" style="font-size:12.5px">${esc(o.text)}</div></div>
          <span class="chips"><button class="btn small primary" data-dev="${esc(o.id)}">Annehmen</button><button class="btn small ghost" data-decline="${esc(o.id)}">Ablehnen</button></span></div>`).join('');
    const el = h(`<div class="ceremony"><div class="rays"></div><div class="panel">
      <div class="lvl">STUFE ${st.level}</div><div class="dim" style="text-align:center;margin-bottom:10px">${esc(st.name)} · ${esc(st.cls)} · Rang ${esc(st.power)}</div>
      ${g.free ? `<div class="grid2" style="gap:18px"><div><div class="h" style="margin-bottom:4px">Freie Punkte: <span class="gold num" style="font-size:16px">${left}</span> / ${g.free}</div>${statRows}</div>
        <div><div class="h" style="margin-bottom:4px">Vorschau <span class="src engine">deriveCharacter</span></div><div class="grid3" style="grid-template-columns:repeat(4,1fr)">${der}</div>
        <p class="faint" style="font-size:11.5px">Gebucht wird erst mit „Verteilen“ (#assign). Offene Punkte bleiben erhalten.</p><p class="faint" style="font-size:11px;border-left:2px solid var(--warn,#c98a3a);padding-left:6px">Experiment gegen eine bestehende Entscheidung: Die integrierte Verteilfläche wurde nach User21 entfernt (ENT-40). Sie steht hier nur zum Vergleich; im Produkt bleibt es bei #assign, bis du anders entscheidest.</p>
        <div class="chips"><button class="btn primary" id="uassign" ${used ? '' : 'disabled'}>Verteilen</button><button class="btn ghost" id="ureset" ${used ? '' : 'disabled'}>Zurücksetzen</button></div></div></div>` : ''}
      ${offers ? `<div style="margin-top:10px">${offers}</div>` : ''}
      <div style="text-align:right;margin-top:12px"><button class="btn ghost" id="uclose">Schließen <span class="kbd">Esc</span></button></div></div></div>`);
    $('#stage').append(el);
    $$('[data-p]', el).forEach((b) => b.onclick = () => { U.add[b.dataset.p] = (U.add[b.dataset.p] || 0) + 1; U.draw(); });
    $$('[data-m]', el).forEach((b) => b.onclick = () => { U.add[b.dataset.m] -= 1; if (!U.add[b.dataset.m]) delete U.add[b.dataset.m]; U.draw(); });
    $('#ureset', el) && ($('#ureset', el).onclick = () => { U.add = {}; U.draw(); });
    $('#uclose', el).onclick = () => el.remove();
    $('#uassign', el) && ($('#uassign', el).onclick = U.assign);
    $$('[data-dev]', el).forEach((b) => b.onclick = (e) => { e.stopPropagation(); U.develop('development.accept', b.dataset.dev); });
    $$('[data-decline]', el).forEach((b) => b.onclick = (e) => { e.stopPropagation(); U.develop('development.decline', b.dataset.decline); });
  };
  U.assign = async function () {
    if (AV.busy || !Object.keys(U.add).length) return;
    const text = `#assign ${Object.entries(U.add).map(([k, n]) => `${k.toLowerCase()} ${n}`).join(' ')}`;
    const before = structuredClone(AV.state.entities.pc.sheet.stats);
    $('.ceremony')?.remove();
    const r = await AV.act({ command: text, text });
    if (!r?.booked && !r?.recorded) return;
    U.add = {}; // Punkte sind verbucht, die nächste Vorschau beginnt beim neuen Bogen.
    const after = AV.state.entities.pc.sheet.stats;
    const diff = Object.keys(after).filter((k) => after[k] !== before[k]).map((k) => `${k} ${before[k]}→${after[k]}`).join(' · ');
    AV.toast(`Gebucht (${text}): ${diff}. Hinweis: Die Zugkarte der Engine zeigt das heute nicht an (Befund).`);
    if ((AV.view.growth?.offers || []).length || AV.view.growth?.free) U.draw();
  };
  U.develop = async function (kind, offer) {
    const sel = { kind, offer };
    $('.ceremony')?.remove();
    let text; try { text = AV.boot.V.actionText(sel, AV.state, AV.boot.content); } catch { text = null; }
    const r = await AV.act({ selection: sel, text: text || (kind === 'development.accept' ? `I take ${offer}.` : `I decline ${offer} for now.`) });
    if (r?.booked || r?.recorded) {
      AV.toast(`Gebucht: ${(r.events || []).map((e) => e.t).filter((t) => !/^turn\.|^outcome/.test(t)).join(', ')}`);
      if(AV.settings.anim==='voll'){
        const fx = h('<div class="flash" style="--fx:50%;--fy:45%"></div>'); $('#stage').append(fx); setTimeout(() => fx.remove(), 600);
      }
      if ((AV.view.growth?.offers || []).length || AV.view.growth?.free) U.draw();
    }
  };

  // ------------------------------------------------------------------ Rast
  const R = AV.Rast = {};
  // Dieselben Voreinstellungen wie die Rastauswahl des Produkts (action_composer.js, E6). Die eigene Dauer (1–1440 min) ist hier nicht gebaut.
  const RESTS = [['#rest 30', '30 Minuten'], ['#rest 60', '1 Stunde'], ['#rest 120', '2 Stunden'], ['#rest until dawn', 'Bis Tagesanbruch (06:00)'], ['#rest until morning', 'Bis zum Morgen (08:00)']];
  R.open = function () {
    const v = AV.view;
    const outdoor = /freiem Himmel|Wildnis|offenen/i.test(v.rest || '');
    const el = h(`<div style="align-items:flex-end;padding-bottom:4%"><div class="pane" style="width:min(520px,92%);border-color:var(--gold)">
      <div class="h">Rast <span class="src engine">restPlaceLine</span></div><div style="font:15px var(--prose);margin:4px 0 8px">${esc(v.rest || '')}</div>
      <div class="row"><span class="dim">Jetzt</span><span class="num">${esc(v.status?.clock || '')} · ${esc(v.status?.dayPart || '')}</span></div>
      <div class="bars" style="margin:8px 0">${AV.bar('hp', 'HP', v.status?.hp?.v, v.status?.hp?.max)}${AV.bar('mp', 'MP', v.status?.mp?.v, v.status?.mp?.max)}${AV.bar('sta', 'STA', v.status?.sta?.v, v.status?.sta?.max)}</div>
      <div class="chips">${RESTS.map(([c, l]) => `<button class="btn" data-rest="${esc(c)}">${esc(l)}</button>`).join('')}</div>
      <p class="faint" style="font-size:11.5px;margin:8px 0 0">Die Rast ist ein Systembefehl: Die Engine bucht Zeit, Erholung und mögliche Störungen ohne Erzählung. Öffnet sich dabei ein Weltereignis-Fenster (PULSE), wird daraus im Produkt ein erzählter Zug; den zeigt dieser Prototyp nicht.</p>
      <div style="text-align:right"><button class="btn small ghost" data-close="1">Abbrechen</button></div></div></div>`);
    AV.overlay(el).style.background = 'rgba(6,5,4,.25)';
    if (outdoor) $('#stage').append(h('<div class="rest-glow" id="campglow"></div>'));
    $$('[data-rest]', el).forEach((b) => b.onclick = () => R.go(b.dataset.rest));
    $('[data-close]', el).onclick = () => { AV.closeOverlay(); $('#campglow')?.remove(); };
  };
  R.go = async function (command) {
    AV.closeOverlay();
    const r = await AV.act({ command, text: command });
    $('#campglow')?.remove();
    if (r?.booked || r?.recorded) AV.toast(`${command}: ${(AV.last?.turn?.items || []).map((i) => i.text).join(' · ') || 'gebucht'}`);
  };
})();
