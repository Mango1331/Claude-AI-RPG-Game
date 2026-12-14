// Avereth Phase-2-Prototyp: die großen Bücher (Charakter, Inventar, Chronik, Personen, Aufträge).
// Alle Inhalte stammen aus den spielerseitigen Ansichtsmodellen der Engine. Handlungen in den Büchern laufen über
// denselben Weg wie das Spiel:
// - Systembefehle (#equip, #use …): werden ohne Erzählung gebucht.
// - HUD-Wahlen (quest.accept, board.read): laufen über den HUD-Pfad.
// - Gespräche: nur als ✎-Entwurf im Eingabefeld.
(function () {
  const { $, $$, esc, h } = AV;
  const B = AV.Buecher = { tab: 'charakter', chronSel: null };
  const TABS = [['charakter', 'Charakter', 'C'], ['inventar', 'Inventar', 'I'], ['chronik', 'Chronik', 'J'], ['personen', 'Personen', 'P'], ['auftraege', 'Aufträge', 'Q']];

  B.open = function (tab) { B.tab = tab || B.tab; B.draw(); };
  B.draw = function () {
    const page = { charakter, inventar, chronik, personen, auftraege }[B.tab]();
    const el = h(`<div><div class="book"><header><span class="title">${esc(TABS.find((t) => t[0] === B.tab)[1])}</span>
      <div class="tabs">${TABS.map(([k, l, kb]) => `<button class="btn small ${k === B.tab ? 'on' : ''}" data-tab="${k}">${l} <span class="kbd">${kb}</span></button>`).join('')}</div>
      <span class="src engine">Engine-Ansichtsmodelle</span><button class="btn small ghost" data-close="1">Schließen <span class="kbd">Esc</span></button></header>
      <div class="pages ${page.one ? 'one' : ''}"><div class="page">${page.left}</div>${page.one ? '' : `<div class="page">${page.right}</div>`}</div></div></div>`);
    AV.overlay(el);
    $$('[data-tab]', el).forEach((b) => b.onclick = () => B.open(b.dataset.tab));
    $('[data-close]', el).onclick = AV.closeOverlay;
    page.bind?.(el);
  };
  const cmd = async (text) => {
    AV.closeOverlay();
    const r = await AV.act({ command: text, text });
    if (r?.booked) AV.toast(`${text}: ${(AV.last.turn?.items || []).map((i) => i.text).join(' · ') || 'gebucht'}`);
  };

  // ------------------------------------------------------------------ Charakter
  function charakter() {
    const v = AV.view, s = v.status || {}, sh = v.sheet || {}, g = v.growth || {};
    const rows = (sh.rows || []).map((r) => `<div class="row"><span class="dim">${esc(r.label)}</span><span style="text-align:right">${esc(r.value)}</span></div>`).join('');
    const stats = (g.stats || []).map((x) => `<div class="card" style="text-align:center"><div class="faint" style="font-size:11px">${esc(x.label)}</div><div class="num" style="font-size:22px;color:var(--gold-hi)">${x.value}</div><div class="faint num" style="font-size:10px">${esc(x.key)}</div></div>`).join('');
    const skills = (sh.skills || []).map((k) => `<details class="card" style="margin-bottom:6px"><summary style="cursor:pointer"><b>${esc(k.title)}</b><div class="dim" style="font-size:12px">${esc(k.more || '')}</div></summary>
      <pre style="white-space:pre-wrap;font:11.5px/1.45 var(--num);color:var(--ink-dim);margin:6px 0 0">${esc(k.detail || '')}</pre></details>`).join('');
    return {
      left: `<div style="display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center"><div style="height:200px">${AvFig.FIG.mage().replace('<svg', '<svg style="width:140px;height:200px"')}</div>
          <div><div style="font:600 26px var(--head);color:var(--gold-hi)">${esc(s.name)}</div><div class="dim">Stufe ${s.level} · ${esc(s.cls)} · Rang ${esc(s.power)} · Gilde ${esc(s.guild || '—')}</div>
          <div class="bars" style="margin-top:10px">${AV.bar('hp', 'HP', s.hp?.v, s.hp?.max)}${AV.bar('mp', 'MP', s.mp?.v, s.mp?.max)}${AV.bar('sta', 'STA', s.sta?.v, s.sta?.max)}${AV.bar('xp', 'XP', s.xp?.v, s.xp?.max)}</div></div></div>
        <div class="h" style="margin:14px 0 6px">Werte</div><div class="grid3">${stats}</div>
        <div style="margin-top:10px">${rows}</div>
        ${g.free || (g.offers || []).length ? `<div class="notice" style="margin-top:10px"><button class="btn primary small" data-aufstieg="1">✦ Aufstieg: ${g.free ? `${g.free} Punkte` : ''}${g.free && g.offers?.length ? ' · ' : ''}${g.offers?.length ? `${g.offers.length} Entwicklung(en)` : ''}</button></div>` : ''}`,
      right: `<div class="h" style="margin-bottom:6px">Fähigkeiten <span class="faint" style="text-transform:none;letter-spacing:0">– aufklappen für die volle Definition</span></div>${skills}
        ${(g.learning?.teachers || []).length || (g.learning?.goals || []).length ? `<div class="h" style="margin:12px 0 6px">Lernen</div>${(g.learning.goals || []).map((x) => `<div class="card" title="${esc(x.id)}">${esc(x.label || x.name || 'Lernziel')}</div>`).join('')}` : ''}`,
      bind: (el) => $('[data-aufstieg]', el) && ($('[data-aufstieg]', el).onclick = () => { AV.closeOverlay(); AV.Aufstieg?.open(); }),
    };
  }

  // ------------------------------------------------------------------ Inventar
  function inventar() {
    const inv = AV.view.inventory || {};
    const SLOT = { weapon: 'Waffe', armor: 'Rüstung', clothing: 'Kleidung', offhand: 'Nebenhand', head: 'Kopf', hands: 'Hände', feet: 'Füße', accessory: 'Schmuck', ring: 'Ring', amulet: 'Amulett' };
    const worn = (inv.worn || []).map((w) => `<div class="item"><span><span class="faint" style="font-size:11px">${esc(SLOT[w.slot] || w.slot)}</span><br><b>${esc(w.name)}</b></span><span>${w.unequip ? `<button class="btn small" data-cmd="#unequip ${esc(w.slot)}">Ablegen</button>` : ''}</span></div>`).join('');
    // Gleichnamige Stücke: Anzeige „Stück n/m“ statt roher ID (die ID steht nur im Tooltip und in den gesendeten Befehlen, FP-06).
    const nth = (items) => { const all = {}, seen = {}; items.forEach((i) => { all[i.name] = (all[i.name] || 0) + 1; }); return items.map((i) => (all[i.name] > 1 ? `Stück ${(seen[i.name] = (seen[i.name] || 0) + 1)}/${all[i.name]}` : '')); };
    const groups = (inv.groups || []).map((g) => { const tags = nth(g.items); return `<div class="h" style="margin:12px 0 6px">${esc(g.label)} <span class="faint" style="text-transform:none;letter-spacing:0">${g.items.length}</span></div>
      <div class="grid2">${g.items.map((i, k) => `<div class="item" title="interne ID: ${esc(i.id)} (im Spiel unsichtbar; Befehle senden sie exakt)"><b>${esc(i.name)}</b><span class="num">${i.units > 1 ? `×${i.units}` : ''}</span><span class="id">${tags[k] ? esc(tags[k]) : ''}</span>
        ${i.compare ? `<span class="faint" style="grid-column:1/-1;font-size:11px">${esc(i.compare)}</span>` : ''}
        ${i.hint ? `<span class="why" style="grid-column:1/-1;font-size:11.5px">${esc(i.hint)}</span>` : ''}
        <span class="acts">${i.usable && i.useAs === 'system' ? `<button class="btn small" data-cmd="#use ${esc(i.id)}" title="sofort, ohne Erzählung">Benutzen</button>` : ''}${i.usable && i.useAs === 'turn' ? `<button class="btn small" data-useturn="${esc(i.id)}" title="ein Spielzug mit Erzählung">✎ Benutzen</button>` : ''}${i.equippable ? `<button class="btn small" data-cmd="#equip ${esc(i.id)}">Anlegen</button>` : ''}
          ${i.drop ? `<button class="btn small ghost" data-cmd="#drop ${esc(i.id)}${i.units > 1 ? ` ${i.units}` : ''}">Ablegen am Boden</button>` : ''}${i.give ? `<button class="btn small ghost" data-draft="I give ${esc(i.name)} to ">✎ Geben…</button>` : ''}${i.quest ? '<span class="tag gold">Auftrag</span>' : ''}</span></div>`).join('')}</div>`; }).join('');
    return {
      left: `<div class="h" style="margin-bottom:6px">Angelegt</div><div style="display:grid;grid-template-columns:140px 1fr;gap:12px;align-items:start"><div style="height:200px;opacity:.9">${AvFig.FIG.mage().replace('<svg', '<svg style="width:130px;height:200px"')}</div><div style="display:flex;flex-direction:column;gap:6px">${worn || '<span class="faint">nichts</span>'}</div></div>
        <div class="card" style="margin-top:12px"><div class="row" style="border:0"><span>Münzen</span><b class="gold num">${inv.gold ?? AV.view.status?.gold} gold</b></div><div class="row" style="border:0"><span>Gegenstände</span><b class="num">${inv.count ?? ''}</b></div></div>
        <p class="faint" style="font-size:11.5px">Jede Schaltfläche sendet den genauen Systembefehl mit der Objekt-ID (eindeutig, auch bei gleichnamigen Stücken). Systembefehle bucht die Engine ohne Erzählung.</p>`,
      right: groups || '<span class="faint">Leer.</span>',
      bind: (el) => { $$('[data-cmd]', el).forEach((b) => b.onclick = () => cmd(b.dataset.cmd)); $$('[data-draft]', el).forEach((b) => b.onclick = () => { AV.closeOverlay(); AV.draft(b.dataset.draft); });
        // ein erzählter Zug wie im HUD (useTurn: Auswahl kind use mit genau diesem Objekt)
        $$('[data-useturn]', el).forEach((b) => b.onclick = async () => { const sel = { kind: 'use', object: b.dataset.useturn }; let t = ''; try { t = AV.boot.E.naturalText(sel, AV.state, AV.boot.content); } catch {} AV.closeOverlay(); await AV.act({ selection: sel, text: t, label: t }); }); },
    };
  }

  // ------------------------------------------------------------------ Chronik (Zeitleiste aus turnChanges je Spielerzug)
  function chronik() {
    const ch = B.chron && B.chronLen === AV.chat.length ? B.chron : (B.chron = AV.boot.V.chronicle(AV.chat), B.chronLen = AV.chat.length, B.chron);
    let day = null;
    const items = ch.map((t, i) => {
      const d = t.clock.split(',')[0];
      const head = d !== day ? `<div class="dayhead">${esc(d)}</div>` : ''; day = d;
      const lvl = t.changes.some((c) => /Stufe|Level/i.test(c.text));
      const chips = t.changes.slice(0, 4).map((c) => `<span class="chip ${c.tone === 'good' ? 'good' : c.tone === 'bad' ? 'bad' : c.tone === 'gold' ? 'gold' : 'dim'}" style="font-size:10.5px;padding:1px 6px">${esc(c.text)}</span>`).join(' ');
      return `${head}<div class="tl ${t.fight ? 'fight' : ''} ${lvl ? 'lvl' : ''} ${B.chronSel === i ? 'on' : ''}" data-tl="${i}"><div class="when">${esc(t.clock.split(', ')[1] || '')} · ${esc(t.place || '')}</div>
        <div class="what">${esc(t.input.slice(0, 90))}${t.input.length > 90 ? '…' : ''}</div>${chips ? `<div class="chips" style="gap:3px;margin-top:3px">${chips}</div>` : ''}</div>`;
    }).join('');
    const sel = B.chronSel != null ? ch[B.chronSel] : ch.at(-1);
    return {
      left: `<p class="faint" style="font-size:11.5px;margin-top:0">${ch.length} Züge. Jede Zeile ist ein Spielerzug, die Chips sind die Zugkarte der Engine (turnChanges). ⚔ rot = Kampf, gold = Stufenaufstieg.</p><div class="timeline">${items}</div>`,
      right: sel ? `<div class="h">${esc(sel.clock)} · ${esc(sel.place || '')}</div><div class="input-echo" style="margin:8px 0;display:inline-block;font-size:12.5px;color:var(--gold-hi);border:1px solid var(--line-strong);border-radius:99px;padding:3px 10px">➜ ${esc(sel.input)}</div>
        <div class="turncard" style="border:0;padding:0;margin-bottom:8px">${AV.turnChips({ items: sel.changes })}</div>
        <div style="font:16px/1.6 var(--prose)">${sel.reply ? AV.prose(sel.reply) : '<span class="faint">Keine Erzählung (Systembefehl oder Prototypzug).</span>'}</div>` : '',
      bind: (el) => { $$('[data-tl]', el).forEach((d) => d.onclick = () => { B.chronSel = +d.dataset.tl; const st = $('.page', el).scrollTop; B.draw(); $('.page').scrollTop = st; }); if (B.chronSel == null) { const p = $('.page', el); setTimeout(() => { p.scrollTop = p.scrollHeight; }, 0); } },
    };
  }

  // ------------------------------------------------------------------ Personen
  function personen() {
    const book = AV.boot.V.peopleBook(AV.state);
    const card = (p) => `<div class="card" style="margin-bottom:8px;display:grid;grid-template-columns:48px 1fr;gap:10px"><div class="person" style="border:0;padding:0"><div class="tok">${AvFig.figureFor(p)}</div></div>
      <div><b>${esc(p.label)}</b> ${p.present ? '<span class="tag gold">hier</span>' : ''}${p.party ? '<span class="tag green">Gefährte</span>' : ''}${p.dead ? '<span class="tag red">tot</span>' : ''}
        <div class="dim" style="font-size:12px">${esc(p.role || '')}</div>${p.history ? `<div style="font-size:12.5px;margin-top:4px">${esc(p.history)}</div>` : ''}
        ${p.moments.length ? `<details style="margin-top:4px"><summary class="faint" style="cursor:pointer;font-size:12px">${p.moments.length} Momente</summary>${p.moments.map((m) => `<div style="font-size:12px"><span class="faint num">${esc(m.when)}</span> ${esc(m.text)}</div>`).join('')}</details>` : ''}
        ${p.agreements.length ? `<div style="margin-top:4px">${p.agreements.map((a) => `<div class="tag gold" style="white-space:normal">Absprache: ${esc(a)}</div>`).join(' ')}</div>` : ''}</div></div>`;
    const here = book.filter((p) => p.present || p.party), rest = book.filter((p) => !p.present && !p.party);
    return { left: `<div class="h" style="margin-bottom:6px">Hier und in der Gruppe</div>${here.map(card).join('') || '<span class="faint">niemand</span>'}`, right: `<div class="h" style="margin-bottom:6px">Bekannt</div>${rest.map(card).join('') || '<span class="faint">niemand</span>'}<p class="faint" style="font-size:11px">Nur Spielerwissen (sharedHistory, momentsWith, agreementsWith) – keine verborgenen Werte.</p>` };
  }

  // ------------------------------------------------------------------ Aufträge und Brett
  function auftraege() {
    const v = AV.view, qs = v.quests || [], b = v.board;
    // Zielknopf nur für Orte, die Alaric kennt (Atlas filtert nach knownPlace) oder zu denen ein Weg angeboten wird,
    // wie im Produkt (hub.js: nur mit travelTo). Ein reservierter Fundort-Anker bleibt so verborgen (ENT-174, ENT-177, ENT-219).
    const known = (id) => (v.atlas?.places || []).some((p) => p.id === id) || (v.travel?.options || []).some((o) => o.to === id);
    const q = (x) => `<div class="card" style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-family:var(--prose);font-size:15px">${esc(x.title)}</b><span class="tag ${x.status === 'active' ? 'gold' : ''}">${esc(x.status)}</span></div>
      <div class="dim" style="font-size:12px;margin:3px 0">${esc(x.goal || '')}</div><div class="chips">${x.rank ? `<span class="tag">${esc(x.rank)}</span>` : ''}${x.reward != null ? `<span class="tag gold">${x.reward} gold</span>` : ''}${x.ready ? '<span class="tag green">abgabebereit</span>' : ''}
        ${x.target && known(x.target) ? `<button class="btn small" data-atlas="${esc(x.target)}">➜ ${esc((x.targetName || 'Ziel').slice(0, 40))}</button>` : ''}${x.status === 'active' ? (x.turnIn?.ok ? `<button class="btn small primary" data-turnin="${esc(x.id)}">Abgeben</button>` : `<span class="faint" style="font-size:11px">${esc(x.turnIn?.reason || '')}</span>`) : ''}</div></div>`;
    const listing = (x) => `<div class="card" style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-family:var(--prose);font-size:15px">${esc(x.title)}</b><span class="tag gold">${x.reward ?? '?'} gold</span></div>
      <div class="dim" style="font-size:12px;margin:3px 0">${esc(x.task || '')}</div><div class="faint" style="font-size:11.5px">${esc(x.client || '')}${x.level != null ? ` · Auftragsstufe ${x.level}` : ''} · ${esc(x.rank || '')}</div>
      <div class="chips" style="margin-top:4px">${x.status === 'listed' ? `<button class="btn small primary" data-accept="${esc(x.id)}" ${b?.here ? '' : 'disabled title="nur an einem Gildenbrett"'}>Annehmen</button>` : `<span class="tag">${esc(x.status)}</span>`}</div></div>`;
    return {
      left: `<div class="h" style="margin-bottom:6px">Eigene Aufträge</div>${qs.map(q).join('') || '<span class="faint">keine</span>'}`,
      right: `<div class="h" style="margin-bottom:6px">Gildenbrett ${b ? `<span class="faint" style="text-transform:none;letter-spacing:0">zuletzt gelesen · ${esc(b.rank)}</span>` : ''}</div>
        ${b ? b.listings.map(listing).join('') : '<span class="faint">Noch nicht gelesen.</span>'}${b?.here || AV.view.status?.place?.includes('Guild') ? '<button class="btn small" data-board="1">Brett (neu) lesen</button>' : ''}`,
      bind: (el) => {
        $$('[data-atlas]', el).forEach((x) => x.onclick = () => AV.Atlas.open({ place: x.dataset.atlas }));
        $$('[data-accept]', el).forEach((x) => x.onclick = async () => { const t = b.listings.find((l) => l.id === x.dataset.accept); AV.closeOverlay(); const sel = { kind: 'quest.accept', quest: t.id }; await AV.act({ selection: sel, text: AV.boot.E.naturalText(sel, AV.state, AV.boot.content), label: t.title }); });
        $$('[data-turnin]', el).forEach((x) => x.onclick = async () => { AV.closeOverlay(); const sel = { kind: 'quest.turn_in', quest: x.dataset.turnin }; await AV.act({ selection: sel, text: AV.boot.E.naturalText(sel, AV.state, AV.boot.content) }); });
        $('[data-board]', el) && ($('[data-board]', el).onclick = async () => { AV.closeOverlay(); const sel = { kind: 'board.read' }; await AV.act({ selection: sel, text: AV.boot.E.naturalText(sel, AV.state, AV.boot.content) }); });
      },
    };
  }
})();
