// Avereth Phase-2-Prototyp: Handelsfenster.
// Ob ein Kauf bindet, prüft immer die Engine (tradeDraft). Nur ein bindendes Angebot lässt sich annehmen.
// - Ware und Menge: je Position ein Mengenfeld. Mehr als das Panel erlaubt (offerRows) lässt sich nicht eintragen.
// - Preis, Bindung und Zitat: wie gebucht, samt Textstelle in der Erzählung (evidence).
// - Ein Gebot, das nicht bindet: lässt sich nicht annehmen, nur nachfragen oder frei antworten.
(function () {
  const { $, $$, esc, h } = AV;
  const H = AV.Handel = { party: null, qty: {}, sell: {} };
  const TERMS = { firm: ['bindend', 'green'], unverified: ['nicht bindend', 'red'], conditional: ['unter Bedingung', 'gold'] };
  const termsTag = (t) => { const [l, c] = TERMS[t] || [t || 'bindend', 'green']; return `<span class="tag ${c}">${esc(l)}</span>`; };

  H.open = function (party) {
    const tv = AV.view.trade;
    if (!tv.partners.length) { AV.toast('Hier ist niemand, mit dem gehandelt werden kann.', 'warn'); return; }
    H.party = party && tv.partners.some((p) => p.id === party) ? party : (tv.offers[0]?.seller || tv.partners[0].id);
    H.qty = {}; H.sell = {};
    H.draw();
  };

  H.draw = function () {
    const tv = AV.view.trade, v = AV.view;
    const who = tv.partners.find((p) => p.id === H.party);
    const person = (v.people || []).find((p) => p.id === H.party) || { label: who?.label, kind: 'npc' };
    const offers = tv.offers.filter((o) => o.seller === H.party);
    const el = h(`<div><div class="trade">
      <div class="who">${AvFig.figureFor(person)}<div style="text-align:center"><div class="h" style="font-size:14px">${esc(who?.label)}</div><div class="dim" style="font-size:12px">${esc(person.role || '')}</div></div>
        ${tv.partners.length > 1 ? `<div class="chips">${tv.partners.map((p) => `<button class="btn small ${p.id === H.party ? 'on' : ''}" data-party="${esc(p.id)}">${esc(p.label)}</button>`).join('')}</div>` : ''}
        <div class="card"><div class="row"><span>Dein Gold</span><b class="gold num">${v.status?.gold ?? '—'}</b></div><div class="faint" style="font-size:11.5px;margin-top:4px">Alle Prüfungen: tradeDraft der Engine. Nichts wird gebucht, bevor du annimmst.</div></div>
        <button class="btn" data-ask="1">Waren und Preise erfragen</button>
        <button class="btn" data-sellpick="1">Gebot für meine Ware erfragen…</button>
        <div id="sellbox"></div>
        <button class="btn ghost" data-close="1">Schließen <span class="kbd">Esc</span></button></div>
      <div class="offers"><div class="h" style="font-size:13px">Offene Angebote ${offers.length ? '' : '<span class="faint" style="text-transform:none;letter-spacing:0">– keine</span>'}</div>
        ${offers.map(offerHtml).join('')}
        ${tv.remote.length ? `<div class="h" style="margin-top:8px">Anderswo offen</div>${tv.remote.map((o) => `<div class="card" style="font-size:12.5px"><b>${esc(o.sellerLabel)}</b> · ${esc(o.atName || '')}: ${o.lines.map((l) => `${esc(l.what)}${l.price_gold != null ? ` ${l.price_gold} gold` : ''}`).join(', ')} <span class="faint">– nur dort annehmbar</span></div>`).join('')}` : ''}
      </div></div></div>`);
    AV.overlay(el);
    $$('[data-party]', el).forEach((b) => b.onclick = () => { H.party = b.dataset.party; H.qty = {}; H.draw(); });
    $('[data-close]', el).onclick = AV.closeOverlay;
    $('[data-ask]', el).onclick = () => H.run({ kind: 'trade.ask', party: H.party, offer: null, rows: [] });
    $('[data-sellpick]', el).onclick = H.sellPicker;
    $$('[data-q]', el).forEach((inp) => inp.oninput = () => { H.qty[inp.dataset.q] = inp.value; H.recalc(inp.dataset.offer); });
    $$('[data-accept]', el).forEach((b) => b.onclick = () => H.accept(b.dataset.accept));
    $$('[data-better]', el).forEach((b) => b.onclick = () => H.run({ kind: 'trade.ask', party: H.party, offer: b.dataset.better, rows: [] }));
    $$('[data-where]', el).forEach((b) => b.onclick = () => H.where(b.dataset.where));
    $$('[data-all]', el).forEach((b) => b.onclick = () => { const o = offers.find((x) => x.id === b.dataset.all); o.lines.forEach((l) => { H.qty[`${o.id}|${l.id}`] = l.qty ?? 1; }); H.draw(); });
    offers.forEach((o) => H.recalc(o.id));
  };

  function offerHtml(o) {
    const nobind = o.bid ? !!o.terms && o.terms !== 'firm' : o.lines.every((l) => l.terms !== 'firm');
    const maxOf = (l) => o.rows.find((r) => r.line === l.id)?.max ?? 0;
    const rows = o.lines.map((l) => {
      const key = `${o.id}|${l.id}`, max = maxOf(l), sel = o.lot ? (l.qty ?? 1) : (H.qty[key] ?? '');
      const qty = o.lot ? `<span class="num">${l.qty ?? 1}</span>` : max > 0 && l.terms === 'firm'
        ? `<span class="qty"><input type="number" min="0" max="${Math.min(max, 99)}" step="1" value="${esc(sel)}" data-q="${esc(key)}" data-offer="${esc(o.id)}" aria-label="Menge ${esc(l.what)}"><span class="faint">${max > 99 ? '' : `/ ${max}`}</span></span>`
        : '<span class="faint">im Gespräch</span>';
      // Objekt-ID nur im Tooltip (X22); sichtbar nur, wenn zwei Zeilen gleich heißen und sonst nicht unterscheidbar wären
      const twin = l.object && o.lines.some((x) => x !== l && x.what === l.what);
      return `<tr><td title="${esc(l.object || '')}">${esc(l.what)}${twin ? `<div class="faint num" style="font-size:10px">${esc(l.object)}</div>` : ''}${l.rank ? ` <span class="tag">${esc(l.rank)}</span>` : ''}</td><td>${qty}</td>
        <td class="num">${l.price_gold != null ? `${l.price_gold} gold` : o.lot ? '—' : '?'}</td><td>${termsTag(l.terms)}${l.condition ? `<div class="why">${esc(l.condition)}</div>` : ''}</td>
        <td>${l.evidence ? `<button class="btn small" data-where="${esc(o.id)}|${esc(l.id)}" title="${esc(l.said || '')}">Wo steht das?</button>` : ''}</td></tr>`;
    }).join('');
    const head = o.bid
      ? `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>Gebot: ${o.price_gold != null ? `<span class="gold num">${o.price_gold} gold</span>` : '—'} für ${o.lot ? 'alles zusammen' : 'die Posten'}</b>${termsTag(o.terms)}${o.evidence ? `<button class="btn small" data-where="${esc(o.id)}|">Wo steht das?</button>` : ''}</div>${o.condition ? `<div class="why">Bedingung: ${esc(o.condition)}</div>` : ''}`
      : `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${o.canon ? 'Gildenbestand' : 'Angebot'}</b>${o.stock ? `<span class="tag">${esc(o.stock)}</span>` : ''}${o.atName ? `<span class="faint" style="font-size:12px">${esc(o.atName)}</span>` : ''}</div>`;
    const said = o.lines.filter((l) => l.said).map((l) => `<div class="said">„${esc(l.said)}“</div>`).join('');
    return `<div class="offer ${nobind ? 'nobind' : ''}" data-offerbox="${esc(o.id)}">${head}
      <table><tr><th>Position</th><th>Menge</th><th>Preis</th><th>Bindung</th><th></th></tr>${rows}</table>${said}
      <div class="row" style="border:0;align-items:center"><span id="sum-${esc(o.id)}" style="font-size:12.5px"></span>
        <span class="chips">${o.lot ? '' : `<button class="btn small" data-all="${esc(o.id)}">alle Posten</button>`}<button class="btn small" data-better="${esc(o.id)}">Bessere Bedingungen erfragen</button><button class="btn primary small" data-accept="${esc(o.id)}" disabled>Annehmen</button></span></div></div>`;
  }

  function draftFor(oid) {
    const o = AV.view.trade.offers.find((x) => x.id === oid);
    const rows = o.lot ? o.lines.map((l) => ({ id: l.id, units: l.qty ?? 1 }))
      : o.lines.map((l) => ({ id: l.id, units: Number(H.qty[`${o.id}|${l.id}`] || 0) })).filter((r) => r.units > 0);
    try { return AV.boot.E.tradeDraft(AV.state, AV.boot.content, { kind: 'trade.accept', party: H.party, offer: o.id, rows }); } catch (e) { return { ok: false, reason: String(e.message || e) }; }
  }
  H.recalc = function (oid) {
    const d = draftFor(oid);
    const sum = document.getElementById(`sum-${oid}`), btn = $(`[data-accept="${CSS.escape(oid)}"]`);
    if (!sum || !btn) return;
    sum.innerHTML = d.ok ? `<span class="good">✓ ${d.selection.direction === 'sell' ? 'Erlös' : 'Gesamt'} <b class="num">${d.selection.total_gold} gold</b></span> <span class="faint">– „${esc(d.label)}“</span>` : `<span class="why">✗ ${esc(d.reason)}</span>`;
    btn.disabled = !d.ok;
  };

  H.accept = async function (oid) {
    const d = draftFor(oid);
    if (!d.ok) { AV.toast(`Engine: ${d.reason}`, 'warn'); return; }
    AV.closeOverlay();
    const r = await AV.act({ selection: d.selection, text: d.label, label: d.label });
    if (r?.booked || r?.recorded) AV.toast(`Gebucht: ${(AV.last?.turn?.items || []).map((i) => i.text).join(' · ') || d.label}`);
  };
  H.run = async function (spec) {
    let d;
    try { d = AV.boot.E.tradeDraft(AV.state, AV.boot.content, spec); } catch (e) { d = { ok: false, reason: String(e.message || e) }; }
    if (!d.ok) { AV.toast(`Engine: ${d.reason}`, 'warn'); return; }
    AV.closeOverlay();
    const r = await AV.act({ selection: d.selection, text: d.label, label: d.label });
    if (r?.booked) AV.toast('Anfrage gebucht. Das Gebot selbst entsteht erst in der Erzählung und wird vom Weltabgleich als Angebot gebucht (im Prototyp: offen).');
  };

  /** Verkaufsauswahl aus dem eigenen Inventar (genaue Objekt-IDs, Einheiten begrenzt auf den Bestand). */
  H.sellPicker = function () {
    const inv = AV.view.inventory || {};
    const items = (inv.groups || []).flatMap((g) => g.items.filter((i) => !i.quest).map((i) => ({ ...i, group: g.label })));
    const box = $('#sellbox');
    box.innerHTML = `<div class="card" style="max-height:260px;overflow:auto">${items.map((i) => `<div class="row" style="font-size:12px"><span title="${esc(i.id)}">${esc(i.name)}${items.some((x) => x !== i && x.name === i.name) ? `<div class="faint num" style="font-size:9.5px">${esc(i.id)}</div>` : ''}</span>
      <span class="qty"><input type="number" min="0" max="${i.units}" value="${esc(H.sell[i.id] || '')}" data-sell="${esc(i.id)}"><span class="faint">/ ${i.units}</span></span></div>`).join('') || '<span class="faint">Nichts zu verkaufen.</span>'}</div>
      <div id="sellsum" style="font-size:12px;margin:4px 0"></div><button class="btn small primary" id="sellask" disabled>Gebot erfragen</button>`;
    const upd = () => {
      const rows = Object.entries(H.sell).map(([id, n]) => ({ id, units: Number(n) })).filter((r) => r.units > 0);
      let d; try { d = AV.boot.E.tradeDraft(AV.state, AV.boot.content, { kind: 'trade.ask', party: H.party, offer: null, rows }); } catch (e) { d = { ok: false, reason: e.message }; }
      $('#sellsum').innerHTML = rows.length ? (d.ok ? `<span class="faint">„${esc(d.label)}“</span>` : `<span class="why">✗ ${esc(d.reason)}</span>`) : '<span class="faint">Menge eintragen.</span>';
      $('#sellask').disabled = !(rows.length && d.ok);
      $('#sellask').onclick = () => H.run({ kind: 'trade.ask', party: H.party, offer: null, rows });
    };
    $$('[data-sell]', box).forEach((inp) => inp.oninput = () => { H.sell[inp.dataset.sell] = inp.value; upd(); });
    upd();
  };

  /** "Wo steht das?": die Textstelle (evidence.ranges) in der Nachricht, in der das Angebot gemacht wurde. */
  H.where = function (key) {
    const [oid, lid] = key.split('|');
    const o = AV.view.trade.offers.find((x) => x.id === oid) || AV.view.trade.remote.find((x) => x.id === oid);
    const ev = lid ? o.lines.find((l) => l.id === lid)?.evidence : o.evidence;
    if (!ev) return;
    AV.showEvidence(ev.message, ev.ranges, `${o.sellerLabel}: ${lid ? o.lines.find((l) => l.id === lid).what : 'Gebot'}`);
  };
  AV.showEvidence = function (msgIndex, ranges, title) {
    const m = AV.chat[msgIndex];
    if (!m) { AV.toast('Diese Nachricht liegt nicht im geladenen Verlauf.', 'warn'); return; }
    AV.closeOverlay();
    if (document.body.dataset.narr === 'aus') { document.body.dataset.narr = 'spalte'; }
    // die gleichen Bereiche zweimal (Satz und Zahl) nur einmal markieren
    const uniq = []; [...ranges].sort((a, b) => a.start - b.start).forEach((r) => { const last = uniq.at(-1); if (last && r.start < last.end) last.end = Math.max(last.end, r.end); else uniq.push({ ...r }); });
    $('#narr').innerHTML = `<div class="input-echo">Textstelle · Nachricht ${msgIndex}${title ? ` · ${esc(title)}` : ''}</div><div class="prose">${AV.prose(m.mes, uniq)}</div>
      <div style="display:flex;gap:8px;align-items:center"><span class="src engine">evidence.ranges der Buchung</span><button class="btn small" id="evback">Zurück zum Handel</button><button class="btn small ghost" id="evclose">Erzählung</button></div>`;
    $('#evback').onclick = () => H.draw();
    $('#evclose').onclick = () => AV.drawNarr();
    setTimeout(() => $('#narr mark.ev')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
  };
})();
