// Avereth Phase-2-Prototyp "Spielfläche": Kern (Engine-Start, Spielstand, Rahmen, Erzählung, Aktionsleiste, Schalter).
//
// Woher die Daten kommen:
// - Mechanische Werte kommen aus der echten Engine .289 (engine/avereth_engine_289.js), die den
//   aufgezeichneten Chat faltet (engine/chats.js).
// - Eigene Aktionen nutzen den HUD- oder Befehlspfad, Aufzeichnungen die archivierten Ereignisse. Das Ergebnis lebt nur in der Chatkopie dieses Tabs, nichts
//   wird gespeichert.
// - Es gibt keinen Modellaufruf: Wo die Engine ein Modell bräuchte, sagt der Prototyp das.
// - Gemalte Bühnenbilder und Silhouetten sind Platzhalter (Demo).
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };


  // ------------------------------------------------------------------ Szenen (Indizes im aufgezeichneten Chat, Ende exklusiv)
  const SCENES = [
    { key:'stadt',src:'user30',end:5,title:'Vor Alderwatch',sub:'Über den Originalzug zur Gilde',tags:['Stadt'] },
    { key:'woelfe',src:'user30',end:17,title:'Wölfe am Weg',sub:'Arcane Wave · ein Zug in der Aufnahme',tags:['Reise','Kampf'] },
    { key:'suche',src:'user30',end:39,title:'In der Mühle',sub:'Den Weg erfragen und Spuren folgen',tags:['Entdeckung'] },
    { key:'jagd',src:'user30',end:179,title:'Auf der Fährte',sub:'Originalzug für die Spurensuche',tags:['Jagd'] },
    { key:'rudel',src:'user30',end:181,title:'Wolfsrudel',sub:'Erst näher gehen, dann Arcane Wave',tags:['Nebenaktion'] },
    { key: 'gilde', src: 'user30', end: 13, title: 'Gildenhalle Alderwatch', sub: 'Brett gelesen · Tag 1', tags: ['Stadt', 'Brett', 'Personen'] },
    { key: 'goblins_sicht', src: 'user30', end: 41, title: 'Mühlenfurt – Goblins in Sicht', sub: 'vor dem Kampf · Angriff wählbar', tags: ['Erkundung', 'Kampfbeginn'] },
    { key: 'goblins_r2', src: 'user30', end: 43, title: 'Mühlenfurt – Kampf, Runde 2', sub: 'vier Goblins · Flächenzauber', tags: ['Kampf'] },
    { key: 'aufstieg', src: 'user30', end: 47, title: 'Nach dem Kampf – Stufe 4', sub: '10 freie Punkte verteilen', tags: ['Aufstieg'] },
    { key: 'gasthaus', src: 'user30', end: 59, title: 'Gasthaus „Mitre and Key“', sub: 'Angebot: Zimmer und Bad', tags: ['Handel', 'Dienstleistung'] },
    { key: 'zimmer', src: 'user30', end: 65, title: 'Gastzimmer – Rast', sub: 'Abend · bis Tagesanbruch ruhen', tags: ['Rast'] },
    { key: 'katakombe', src: 'user30', end: 89, title: 'Old Crown Catacombs – Teil 3', sub: 'Dungeon · Skelett-Gruftwächter', tags: ['Dungeon', 'Kampfbeginn'] },
    { key: 'waechter', src: 'user30', end: 95, title: 'Catacombs – Gallery Warden', sub: 'Bosskampf, Runde 2', tags: ['Kampf', 'Boss'] },
    { key: 'aufbruch', src: 'user30', end: 107, title: 'Aufbruch nach Hollowbrook', sub: 'Gildenhalle · Wege und Atlas', tags: ['Reise', 'Atlas'] },
    { key: 'markt', src: 'user30', end: 193, title: 'Hart & Hide – Monsterteile', sub: 'Gebot 37 Gold (nicht bindend)', tags: ['Handel', 'Verkauf'] },
    { key: 'markt2', src: 'user30', end: 197, title: 'Hart & Hide – nachverhandelt', sub: 'Gebot 42 Gold unter Bedingung', tags: ['Handel'] },
    { key: 'ende', src: 'user30', end: null, title: 'Endstand Snapshot 3', sub: 'Tag 3 · Level 11', tags: ['Bücher'] },
    { key:'gruppe',src:'party',end:33,title:'Partykampf · Rückblick',sub:'Zug vor und nach dem Kampf · Linie ansehen',tags:['Gruppe'],fixture:true },
    { key: 'party', src: 'party', end: null, title: 'Mit Gefährten (Fixture)', sub: 'Engine-Testdaten s09_party', tags: ['Party'], fixture: true },
    { key: 'eklasse', src: 'charakter', end: null, title: 'Rang E: Klassenwahl (Fixture)', sub: 'Engine-Testdaten s10_charakter', tags: ['Aufstieg', 'Rang E'], fixture: true },
  ];

  const AV = window.AV = {
     $, $$, esc, h, SCENES,
    requests: [], boot: null, chats: null, orig: null, chat: null, scene: null, state: null, view: null, ui: { mode: 'szene', sel: null },
    last: null, // letzter Zug: {input, narration, recorded, events, turn, models, phases, outcome}
    settings: (()=>{try{return JSON.parse(localStorage.getItem('avereth-lab-settings'))}catch{return null}})() || { layout: 'buehne', narr: 'spalte', bg: 'voll', anim: matchMedia('(prefers-reduced-motion: reduce)').matches?'sofort':'voll', density: 'normal' },
    media: { bg: new Map(), music: new Map(), ambient: new Map(), audio: null },
    hooks: { mode: [] },
  };

  // ------------------------------------------------------------------ Start
  AV.start = async function () {
    if (!window.AverethEngine || !window.AVERETH_CHATS) { $('#boot').textContent = 'Engine-Bündel oder Chatdaten fehlen (prototypen/engine/).'; return; }
    const t0 = performance.now();
    AV.boot = await AverethEngine.boot();
    AV.chats = window.AVERETH_CHATS;
    const skin=new URLSearchParams(location.search).get('design');
    if (['buehne','foliant'].includes(skin)) Object.assign(AV.settings,{layout:skin,narr:'spalte'});
    AV.applySettings();
    const want = new URLSearchParams(location.search).get('szene') || 'gilde';
    await AV.loadScene(want);
    $('#boot').remove();
    AV.bootMs = Math.round(performance.now() - t0);
    document.addEventListener('keydown', AV.keys);
  };

  AV.loadScene = async function (key) {
    if (AV.busy) return;
    $('#right').classList.remove('drawer');
    if (AV.Kampf) Object.assign(AV.Kampf,{sel:null,minor:null,pre:false,snap:null,playing:false});
    $('.toast')?.remove(); $('.victory')?.remove(); $('#say').value = '';
    $('#fx').replaceChildren();
    const sc = SCENES.find((s) => s.key === key) || SCENES[0];
    AV.scene = sc;
    AV.orig = AV.chats[sc.src];
    const end = sc.end ?? AV.orig.length;
    AV.chat = structuredClone(AV.orig.slice(0, end));
    AV.baseLength=end;
    AV.ui = { mode: 'szene', sel: null };
    AV.Buecher.chronSel=null;
    AV.last = AV.recordedTurn(end);
    AV.refresh();
    AV.setMode(AV.view.combat ? 'kampf' : 'szene', { quiet: true });
    AV.closeOverlay();
    AV.route();
  };

  /** Der zuletzt aufgezeichnete Zug vor `end`: Eingabe, echte Erzählung, gebuchte Events. */
  AV.recordedTurn = function (end) {
    const c = AV.chat;
    let r = end - 1; while (r >= 0 && c[r].is_user) r--;
    let u = r - 1; while (u >= 0 && !c[u].is_user) u--;
    if (u < 0) return null;
    const E = AV.boot.E;
    const before = E.foldChat(c, u).state, after = E.foldChat(c, end).state;
    const turn = (() => { try { return AV.boot.V.changes(before, after, E.rec(c[u]), E.rec(c[r]), AV.boot.content); } catch { return { items: [] }; } })();
    return { input: c[u].mes, narration: c[r].mes, replyIndex: r, recorded: true, events: E.rec(c[u])?.events || [], turn, outcome: AV.boot.V.outcomeOf(E.rec(c[u])?.events,before),
      system: c[u].mes.trim().startsWith('#'),
      phases: { input: 'done', booked: (E.rec(c[u])?.events || []).length ? 'done' : 'skip', narr: c[u].mes.trim().startsWith('#') ? 'skip' : 'done', world: E.rec(c[r])?.extraction?.status ? 'done' : 'skip', saved: 'done' } };
  };

  AV.refresh = function () {
    const { E, V } = AV.boot;
    const t0 = performance.now();
    AV.state = E.foldChat(AV.chat).state;
    AV.view = V.situation(AV.chat, AV.chat.length, AV.state);
    AV.foldMs = Math.round(performance.now() - t0);
    AV.render(); AV.playAudio();
  };

  // ------------------------------------------------------------------ Aktionen über den echten HUD-Pfad
  /** Gleiche Auswahl wie die aufgezeichnete nächste Eingabe? Dann folgt der Prototyp der Aufzeichnung (echte Erzählung). */
  function sameAsRecorded(selection, text) {
    return Replay.matches(AV.chat, AV.orig, selection, text, AV.boot.E.actionPrefix(AV.chat));
  }
  AV.followRecording = function () {
    if (!Replay.equal(AV.chat,AV.orig.slice(0,AV.chat.length)) || !AV.orig[AV.chat.length]?.is_user || !AV.orig[AV.chat.length+1]) return null;
    const end = Math.min(AV.chat.length + 2, AV.orig.length);
    AV.chat = structuredClone(AV.orig.slice(0, end));
    const hp=AV.view.status.hp.v;
    AV.last = AV.recordedTurn(end);
    AV.refresh();
    if(AV.view.status.hp.v>hp) AV.heal(AV.view.status.hp.v-hp);
    return AV.last;
  };

  /** Ein Zug: selection (HUD) oder command (#…). Gibt das Zugergebnis zurück und setzt AV.last. */
  async function book({ selection = null, command = null, text, label }) {
    const { V } = AV.boot;
    if (sameAsRecorded(selection, command ?? (selection ? null : text))) {
      const before = AV.state;
      const r = AV.followRecording();
      AV.toast('Diese Wahl entspricht dem aufgezeichneten Zug: Antwort aus der Aufzeichnung.');
      return { ...r, before, after: AV.state };
    }
    const r = command ? await V.runCommand(AV.chat, command) : await V.runSelection(AV.chat, selection, text, { label: label || text });
    AV.requests.push(...r.models);
    if (!r.booked || r.error || r.models.length) {
      AV.toast(r.models.length ? `Dieser Zug bräuchte ein Modell (${r.models.join(', ')}); im Prototyp nicht ausgeführt.` : `Die Engine hat nichts gebucht${r.error ? `: ${r.error}` : ''}.`, 'warn');
      return {...r, booked:false};
    }
    AV.chat = r.chat;
    const narrNeeded = !command;
    AV.last = { input: text || command, narration: command && r.panels?.length ? r.panels.join('\n\n') : null, system: !!command, recorded: false, events: r.events, turn: r.turn, models: r.models, outcome: r.outcome,
      phases: { input: 'done', booked: 'done', narr: narrNeeded ? 'open' : 'skip', world: narrNeeded ? 'open' : 'skip', saved: 'local' } };
    AV.refresh();
    if (AV.view.status.hp.v > r.before.entities.pc.sheet.hp && r.events.length) AV.heal?.(AV.view.status.hp.v-r.before.entities.pc.sheet.hp);
    return r;
  };

  AV.act = async function (intent) {
    if (AV.busy) return {booked:false};
    AV.busy=true;
    const t=performance.now();
    try { return await book(intent); }
    finally { AV.busy=false; AV.actionMs=performance.now()-t; }
  };

  /** Freitext: geht im Spiel an den Planer. Nur die aufgezeichnete Eingabe kann der Prototyp abspielen. */
  AV.send = function () {
    const t = $('#say').value.trim();
    if (!t) return;
    // UI-02 Vortippen: während ein Zug läuft bleibt das Feld tippbar, nur Senden ist gesperrt.
    if (AV.Kampf?.playing || AV.busy) { AV.toast('Zug läuft – Senden gesperrt, dein Text bleibt als Entwurf erhalten.', 'warn'); return; }
    if (sameAsRecorded(null, t)) { $('#recnext').click(); $('#say').value = ''; return; }
    AV.toast('Freitext geht im Spiel an den Planer (ein Modellaufruf). Der Prototyp ruft kein Modell auf – nutze Aktionen oder die aufgezeichnete Eingabe.', 'warn');
  };
  AV.draft = function (text) { const t = $('#say'); t.value = text; t.focus(); AV.toast('✎ Entwurf: steht nur im Eingabefeld, nichts wird gesendet.'); };

  // ------------------------------------------------------------------ Darstellung
  AV.render = function () {
    const v = AV.view, st = v.status || {};
    document.body.dataset.mode = AV.ui.mode;
    // Kopfleiste
    $('#crumb').innerHTML = esc(st.place || '—').replace(/ · ([^·]+)$/, ' · <b>$1</b>');
    $('#clock').textContent = `${st.clock || ''} · ${st.dayPart || ''}`;
    $('#coin').innerHTML = `<span class="chip gold">◎ ${esc(st.coin || '')}</span>`;
    AV.drawSun(v.clock);
    // links
    $('#left').innerHTML = AV.leftHtml(v);
    // Bühne
    AV.drawStage();
    // rechts
    $('#right').innerHTML = AV.ui.mode === 'kampf' && AV.Kampf ? AV.Kampf.sideHtml() : AV.rightHtml(v);
    if (AV.ui.mode==='kampf' && AV.Kampf.sel) $('#right').scrollTop=0;
    AV.bindPeople();
    // Erzählung
    AV.drawNarr();
    // Aktionsleiste
    AV.drawHotbar();
    const si = $('#srcinfo'); if (si) si.innerHTML = `${AV.scene.fixture ? '<span class="src fixture">Engine-Testfixture</span>' : '<span class="src engine">User30 · Engine .289</span>'} <span class="faint">${AV.chat.length} Nachrichten · Faltung ${AV.foldMs} ms</span>`;
  };

  AV.drawSun = function (minute) {
    const m = (minute ?? 0) % 1440, t = Math.min(1, Math.max(0, (m - 300) / (1260 - 300)));
    const x = 8 + t * 94, y = 26 - Math.sin(t * Math.PI) * 20, night = m < 300 || m > 1260;
    $('#sun').innerHTML = `<path d="M6 27 Q55 -8 104 27" fill="none" stroke="rgba(204,166,98,.45)" stroke-dasharray="3 3"/><circle cx="${night ? 55 : x}" cy="${night ? 8 : y}" r="5" fill="${night ? '#cfd8ff' : '#f0d79e'}"/>`;
  };

  const bar = (cls, label, v, max) => `<div class="bar ${cls}"><b>${label}</b><div class="track"><div class="fill" style="width:${max ? Math.max(0, Math.min(100, (v / max) * 100)) : 0}%"></div></div><span class="num">${v ?? '—'}/${max ?? '—'}</span></div>`;
  AV.bar = bar;
  AV.leftHtml = function (v) {
    const s = v.status || {}, g = v.growth || {};
    const q = (v.quests || []).find((x) => x.status === 'active');
    const party = (s.party || []).map((m) => `<div class="person party"><div class="tok">${AvFig.FIG.companion()}</div><div><div class="nm">${esc(m.label)} <span class="tag green">${esc(m.mode === 'follow' ? 'folgt' : m.mode)}</span></div>${m.here && m.max ? bar('hp', 'HP', m.hp, m.max) : '<div class="meta">nicht hier</div>'}</div></div>`).join('');
    // Verteilen nur in ruhiger Lage (growthModel.calm), nie im Kampf (ENT-356, ENT-357)
    const free = g.free ? (g.calm === false ? `<button class="btn small" disabled title="Freie Punkte werden nach dem Kampf verteilt.">✦ ${g.free} freie Punkte · nach dem Kampf</button>` : `<button class="btn small" data-open="aufstieg">✦ ${g.free} freie Punkte</button>`) : '';
    const offers = (g.offers || []).length ? `<button class="btn small on" data-open="aufstieg">✦ ${(g.offers || []).length} Entwicklung${(g.offers || []).length > 1 ? 'en' : ''} wählbar</button>` : '';
    return `<div class="pane"><div class="hero"><div class="medal">${AvFig.FIG.mage()}</div><div><div class="name">${esc(s.name)}</div><div class="sub">Stufe ${s.level} · ${esc(s.cls)} · Rang ${esc(s.power)}</div><div class="sub">Gilde: ${esc(s.guild || '—')}</div></div></div>
      <div class="bars">${bar('hp', 'HP', s.hp?.v, s.hp?.max)}${bar('mp', 'MP', s.mp?.v, s.mp?.max)}${bar('sta', 'STA', s.sta?.v, s.sta?.max)}${bar('xp', 'XP', s.xp?.v, s.xp?.max)}</div>
      <div class="notice">${free}${offers}</div></div>
      ${party ? `<div class="pane"><div class="h">Party</div>${party}</div>` : ''}
      ${q ? `<div class="pane"><div class="h">Angeheftet <span class="faint" style="text-transform:none;letter-spacing:0">Auftrag</span></div><div style="font-family:var(--prose);font-size:15px">${esc(q.title)}</div>
        <div class="dim" style="font-size:12px;margin:4px 0">${esc((q.goal || '').slice(0, 150))}${(q.goal || '').length > 150 ? '…' : ''}</div>
        <div class="chips">${q.rank ? `<span class="tag">${esc(q.rank)}</span>` : ''}${q.reward != null ? `<span class="tag gold">${q.reward} gold</span>` : ''}${q.ready ? '<span class="tag green">abgabebereit</span>' : ''}${q.target && ((v.atlas?.places || []).some((p) => p.id === q.target) || (v.travel?.options || []).some((o) => o.to === q.target)) ? `<button class="btn small" data-atlas="${esc(q.target)}">➜ Zum Ziel</button>` : ''}</div></div>` : ''}
      <div class="pane"><div class="h">Bücher</div><div class="chips">${[['charakter', 'Charakter', 'C'], ['inventar', 'Inventar', 'I'], ['chronik', 'Chronik', 'J'], ['personen', 'Personen', 'P'], ['auftraege', 'Aufträge', 'Q'], ['atlas', 'Atlas', 'M']].map(([k, l, kb]) => `<button class="btn small" data-book="${k}">${l} <span class="kbd">${kb}</span></button>`).join('')}</div></div>`;
  };

  AV.rightHtml = function (v) {
    const people = (v.people || []).map((p) => {
      const cls = p.hostile ? 'hostile' : p.party ? 'party' : '';
      const meta = [p.role, p.band, p.awareness && p.awareness !== 'unknown' ? (p.awareness === 'aware' ? 'bemerkt Alaric' : p.awareness) : null, p.dead ? 'tot' : null].filter(Boolean).join(' · ');
      const acts = [p.actions?.talk && `<button class="btn small" data-talk="${esc(p.id)}">✎ Ansprechen</button>`, p.actions?.trade && `<button class="btn small" data-trade="${esc(p.id)}">⚖ Handel</button>`,
        p.actions?.attack && `<button class="btn small" data-attack="${esc(p.id)}">⚔ Angreifen…</button>`, p.actions?.invite && `<button class="btn small" data-invite="${esc(p.id)}" title="eine Anfrage: die Person entscheidet">Einladen</button>`].filter(Boolean).join('');
      const hist = p.history ? `<div class="meta" style="grid-column:1/-1">${esc(p.history)}</div>` : '';
      return `<div class="person ${cls}" data-person="${esc(p.id)}"><div class="tok">${AvFig.figureFor({ ...p, kind: p.kind })}</div><div><div class="nm">${esc(p.label)}</div><div class="meta">${esc(meta)}</div></div><div class="acts">${acts || '<span class="faint">nur Freitext</span>'}</div>${hist}</div>`;
    }).join('') || '<div class="faint">Niemand sonst hier.</div>';
    const pr = v.present || {};
    const ground = (pr.ground || []).map((g) => `<span class="chip">${esc(g.name)}${g.qty > 1 ? ` ×${g.qty}` : ''}</span>`).join('');
    const feats = (pr.features || []).map((f) => `<span class="chip dim">${esc(f.name)}</span>`).join('');
    const ways = (v.travel?.options || []).slice(0, 6).map((o) => `<div class="way" data-go="${esc(o.key)}" title="${esc(o.sub || '')}"><span>${esc(o.label)}</span><span>${(o.tags || []).map((t) => `<span class="tag ${t === 'Auftrag' ? 'gold' : t === 'Dungeon' ? 'red' : t === 'gehört' ? 'dash' : ''}">${esc(t)}</span>`).join(' ')}</span></div>`).join('');
    const pay = (v.payments || []).map((p) => `<div class="card"><b>${esc(p.amountText)}</b> an ${esc(p.payee)} <span class="dim">${esc(p.what || '')}</span></div>`).join('');
    return `<div class="pane"><div class="h">Szene <span class="faint" style="text-transform:none;letter-spacing:0">${esc((v.status?.place || '').split(' · ').pop())}</span></div>${people}</div>
      ${pay ? `<div class="pane"><div class="h">Zahlungen offen</div>${pay}</div>` : ''}
      ${ground || feats ? `<div class="pane"><div class="h">Am Boden · Merkmale</div><div class="chips">${ground}${feats}</div></div>` : ''}
      ${ways ? `<div class="pane"><div class="h">Nahe Wege <button class="btn small" data-book="atlas">Atlas <span class="kbd">M</span></button></div>${ways}</div>` : ''}
      <div class="pane"><div class="h">Datenquelle</div><div id="srcinfo" style="font-size:12px"></div><div class="faint" style="font-size:11px;margin-top:4px">Grün = von der Engine berechnet · gestrichelt = Prototyp, lokal gebucht · blau = Engine-Testfixture</div></div>`;
  };

  AV.bindPeople = function () {
    $$('.person[data-person]').forEach((el) => el.onclick = (e) => { if (e.target.closest('button')) return; el.classList.toggle('open'); });
    $$('[data-talk]').forEach((b) => b.onclick = () => { const p = AV.view.people.find((x) => x.id === b.dataset.talk); AV.draft(`I speak to ${p.label}.`); });
    $$('[data-trade]').forEach((b) => b.onclick = () => AV.Handel?.open(b.dataset.trade));
    $$('[data-attack]').forEach((b) => b.onclick = () => AV.Kampf?.prepareStart(b.dataset.attack));
    // wie das Produkt (action_composer.js: invite → #party invite <id>): eine Anfrage, die Person entscheidet
    $$('[data-invite]').forEach((b) => b.onclick = async () => { const c = `#party invite ${b.dataset.invite}`; await AV.act({ command: c, text: c }); });
    $$('[data-go]').forEach((b) => b.onclick = () => AV.Atlas?.open({ option: b.dataset.go }));
    $$('[data-book]').forEach((b) => b.onclick = () => AV.openBook(b.dataset.book));
    $$('[data-open="aufstieg"]').forEach((b) => b.onclick = () => AV.Aufstieg?.open());
    $$('[data-atlas]').forEach((b) => b.onclick = () => AV.Atlas?.open({ place: b.dataset.atlas }));
  };

  // ------------------------------------------------------------------ Bühne
  /** Der freie Teil der Bühne (ohne Erzählspalte), in Prozent der Bühnenbreite. */
  AV.area = function () {
    const b = document.body.dataset;
    if (b.layout==='foliant') return {x0:46,x1:97};
    if (b.narr === 'spalte' && b.layout !== 'aplus') {
      const st = $('#stage').getBoundingClientRect().width || 1, nw = $('#narr').getBoundingClientRect().width || 0;
      return { x0: 4, x1: Math.max(34, 100 - (nw / st) * 100 - 2) };
    }
    return { x0: 4, x1: 96 };
  };
  /** 0–100 auf den freien Bereich abbilden. */
  AV.ax = function (p) { const a = AV.area(); return a.x0 + ((a.x1 - a.x0) * p) / 100; };

  AV.drawStage = function () {
    const v = AV.view, sit = v.atmosphere && !v.atmosphere.error ? v.atmosphere : null;
    const place = v.status?.place || '';
    const key = Stage.plate(v);
    const part = sit?.part || 'day';
    const media = AV.mediaBackground();
    const sig = media ? `m:${media}` : `${key}:${part}`;
    if ($('#backdrop').dataset.sig !== sig) {
      $('#backdrop').dataset.sig = sig;
      $('#backdrop').innerHTML = media ? `<img alt="" src="${media}">` : `<div class="art ${key}"></div>`;
    }
    $('#origin').textContent = (AV.scene.fixture?'Fixture':'User30') + (AV.last?.recorded?' · Aufzeichnung':' · lokal gebucht');
    $('#recnext').disabled=!AV.last?.recorded || !AV.orig[AV.chat.length+1];
    const title=AV.chat.length===AV.baseLength?AV.scene.title:place.split(' · ').at(-1);
    $('#scenetitle').innerHTML = `<span class="h">${esc(title)}</span>${media ? '<span class="src engine">Hintergrund: eigene Datei, Wahl durch Engine</span>' : '<span class="src demo">Ersatzkulisse</span>'}`;
    if (AV.ui.mode === 'kampf' && AV.Kampf) { AV.Kampf.draw(); return; }
    $('#lane').innerHTML = '';
    // Figuren der Szene (Spielerwissen: peopleModel)
    const ppl = (v.people || []).filter((p) => !p.dead).slice(0, 6);
    const positions=Stage.places(ppl);
    const spot=p=>positions[p.id];
    $('#figures').innerHTML = `<button class="fig pc idle" style="left:${AV.ax(14)}%"><span class="fig-svg">${AvFig.FIG.mage()}</span><span class="plate">${esc(v.status?.name || 'Alaric')}</span></button>` +
      ppl.map((p) => {
        const q = spot(p);
        return `<button class="fig idle ${q.back ? 'back' : ''} ${p.hostile ? 'hostile' : p.party ? 'ally' : ''}" data-fig="${esc(p.id)}" style="left:${AV.ax(q.x)}%;bottom:${q.y}%;--ds:${q.ds}">${AvFig.figureFor(p)}<span class="plate">${esc(p.label)}${p.band?" · "+Stage.distance(p):""}</span></button>`;
      }).join('');
    $$('#figures [data-fig]').forEach((b) => b.onclick = () => { const narrow=$('#narrow-tabs').offsetWidth;
      if(narrow) $('[data-narrow="right"]').click();
      const el = $(`.person[data-person="${CSS.escape(b.dataset.fig)}"]`,narrow?$('#ov'):document); if (el) { el.classList.add('open'); el.scrollIntoView({ block: 'nearest' }); } });
    // Hotspots aus Engine-Daten
    const hs = [];
    if (v.board?.here) hs.push({ x: 73, y: 26, ic: '▤', lbl: 'Auftragsbrett', on: () => AV.openBook('auftraege') });
    if ((v.trade?.offers || []).some((o) => !o.canon) || (v.trade?.offers || []).length) hs.push({ x: 76, y: 40, ic: '⚖', lbl: 'Handel', on: () => AV.Handel?.open() });
    if (v.dungeon && !v.dungeon.error) hs.push({ x: 86, y: 18, ic: '⌖', lbl: 'Dungeonkarte', on: () => AV.Atlas?.open({ dungeon: true }) });
    const exits = (v.travel?.options || []).filter((o) => o.group === 'exits' || o.group === 'underway').slice(0, 2);
    exits.forEach((o, i) => hs.push({ x: 14, y: 27 + i * 19, ic: '➜', lbl: o.label.length > 34 ? `${o.label.slice(0, 33)}…` : o.label, on: () => AV.Atlas?.goOption(o.key) }));
    if (v.rest && typeof v.rest === 'string' && !v.combat) hs.push({ x: 46, y: 37, ic: '☾', lbl: 'Rasten', on: () => AV.Rast?.open() });
    $('#hotspots').innerHTML = hs.map((x, i) => `<button class="hot" data-hot="${i}" style="left:${AV.ax(x.x)}%;top:${x.y}%"><span class="ring">${x.ic}</span><span class="lbl">${esc(x.lbl)}</span></button>`).join('');
    $$('#hotspots .hot').forEach((b) => b.onclick = () => hs[+b.dataset.hot].on());
  };

  // ------------------------------------------------------------------ Erzählung
  AV.prose = function (text, marks = []) {
    let raw = String(text || '');
    const M1 = '\u0001', M2 = '\u0002';
    [...marks].sort((a, b) => b.start - a.start).forEach((r) => { if (r.start >= 0 && r.end <= raw.length && r.end > r.start) raw = raw.slice(0, r.start) + M1 + raw.slice(r.start, r.end) + M2 + raw.slice(r.end); });
    let s = esc(raw).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/(&quot;|“)(.+?)(&quot;|”)/g, '<span class="say">“$2”</span>');
    s = s.replaceAll(M1, '<mark class="ev">').replaceAll(M2, '</mark>');
    return s.split(/\n\s*\n/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  };
  AV.phasesHtml = function (p) {
    if (!p) return '';
    const lab = { input: 'Eingabe', booked: 'gebucht', narr: 'Erzählung', world: 'Weltabgleich', saved: 'gespeichert' };
    const cls = (x) => (x === 'done' ? 'done' : x === 'open' ? 'open' : x === 'skip' ? 'skip' : x === 'local' ? 'open' : '');
    const tip = { open: 'offen – im Prototyp kein Modell', skip: 'entfällt bei diesem Zug', local: 'nur in diesem Browser-Tab' };
    return `<div class="phases" title="Zugphasen nach GPT-FP-03">${Object.keys(lab).map((k) => `<span class="${cls(p[k])}" title="${esc(tip[p[k]] || '')}">${lab[k]}${p[k] === 'local' ? ' (nur Tab)' : ''}</span>`).join('›')}</div>`;
  };
  AV.turnChips = function (turn) {
    const tone = { good: 'good', bad: 'bad', gold: 'gold', warn: 'warn', dim: 'dim' };
    return (turn?.items || []).map((i) => `<span class="chip ${tone[i.tone] || ''}">${esc(i.text)}</span>`).join('');
  };
  AV.drawNarr = function (marks = []) {
    const L = AV.last;
    if (!L) { $('#narr').innerHTML = '<div class="placeholder-narr">Anfang der Aufzeichnung.</div>'; return; }
    const body = L.narration && (L.system || /^```/.test(L.narration.trim())) ? `<pre class="syspanel">${esc(L.narration.replace(/```/g, '').trim())}</pre>`
      : L.narration ? `<div class="prose">${AV.prose(L.narration, marks)}</div>`
      : `<div class="placeholder-narr">Die Engine hat diesen Zug gebucht. Im Spiel erzählt jetzt der Erzähler den gebuchten Ausgang${L.phases?.world === 'open' ? ', danach bucht der Weltabgleich Orte, Personen und Angebote nach' : ''}. <b>Prototyp: kein Modellaufruf.</b></div>`;
    const src = L.recorded ? (AV.scene.fixture ? '<span class="src fixture">Fixture · Aufzeichnung</span>' : '<span class="src engine">User30 · Aufzeichnung</span>') : '<span class="src unbooked">Prototypzug · nur in diesem Tab</span>';
    $('#narr').innerHTML = `${L.input ? `<div class="input-echo">➜ ${esc(L.input.slice(0, 160))}</div>` : ''}${body}
      <div class="turncard">${AV.turnChips(L.turn)}</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${src}${AV.phasesHtml(L.phases)}</div>
      <div class="vn-pager"><button class="btn small" id="vnprev">◀</button><span id="vnpos"></span><button class="btn small" id="vnnext">▶</button></div>`;
    if (document.body.dataset.narr === 'untertitel') AV.vnPaginate();
    const m = $('#narr mark.ev'); if (m) m.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  /** Untertitel: Absätze seitenweise, ohne künstliches Verlangsamen (alles sofort lesbar, nur geblättert). */
  AV.vnPaginate = function () {
    const ps = $$('#narr .prose p'); if (!ps.length) return;
    let i = 0; const show = () => { ps.forEach((p, k) => p.style.display = k === i ? '' : 'none'); $('#vnpos').textContent = `${i + 1} / ${ps.length}`; };
    $('#vnprev').onclick = () => { i = Math.max(0, i - 1); show(); }; $('#vnnext').onclick = () => { i = Math.min(ps.length - 1, i + 1); show(); };
    AV.vnStep = (d) => { i = Math.max(0, Math.min(ps.length - 1, i + d)); show(); };
    show();
  };

  // ------------------------------------------------------------------ Aktionsleiste (situativ, höchstens 8)
  AV.drawHotbar = function () {
    if (AV.ui.mode === 'kampf' && AV.Kampf) { $('#hotbar').innerHTML = AV.Kampf.hotbarHtml(); AV.Kampf.bindHotbar(); return; }
    const v = AV.view, acts = [];
    if (AV.scene.key==='gruppe') acts.push({ic:'◇',l:'Aufstellung',on:AV.lineReview});
    if (v.board?.here) acts.push({ ic: '▤', l: 'Brett', on: () => AV.openBook('auftraege') });
    if ((v.trade?.partners || []).length) acts.push({ ic: '⚖', l: 'Handel', on: () => AV.Handel?.open() });
    const foes = (v.people || []).filter((p) => p.actions?.attack && p.hostile);
    if (foes.length) acts.push({ ic: '⚔', l: 'Kampf beginnen', on: () => AV.Kampf?.prepareStart(foes[0].id) });
    if (typeof v.rest === 'string' && !v.combat) acts.push({ ic: '☾', l: 'Rast', on: () => AV.Rast?.open() });
    acts.push({ ic: '➶', l: 'Wege', on: () => AV.Atlas?.open({}) });
    if (v.dungeon && !v.dungeon.error) acts.push({ ic: '⌖', l: 'Karte', on: () => AV.Atlas?.open({ dungeon: true }) });
    if ((v.growth?.free || 0) > 0 || (v.growth?.offers || []).length) acts.push({ ic: '✦', l: 'Aufstieg', on: () => AV.Aufstieg?.open(), on2: true });
    acts.push({ ic: '☰', l: 'Inventar', on: () => AV.openBook('inventar') });
    AV.hot = acts.slice(0, 8);
    $('#hotbar').innerHTML = AV.hot.map((a, i) => `<button class="hk ${a.on2 ? 'on' : ''}" data-hk="${i}" title="${esc(a.l)}"><span class="n">${i + 1}</span><span class="ic">${a.ic}</span>${esc(a.l)}</button>`).join('');
    $$('#hotbar [data-hk]').forEach((b) => b.onclick = () => AV.hot[+b.dataset.hk].on());
  };

  // ------------------------------------------------------------------ Modi, Überlagerungen, Bücher
  AV.setMode = function (mode, { quiet = false } = {}) {
    const prev = AV.ui.mode;
    AV.ui.mode = mode;
    document.body.dataset.mode = mode;
    if (!quiet && prev !== mode && AV.settings.anim==='voll' && AV.settings.layout === 'modus') { const w = h('<div class="modeswipe"></div>'); $('#stage').append(w); setTimeout(() => w.remove(), 1000); }
    AV.render();
    AV.hooks.mode.forEach((f) => f(mode, prev));
    AV.playAudio();
  };
  AV.overlay = function (el) { AV.closeOverlay(); el.classList.add('overlay'); el.id = 'ov'; $('#stage').append(el); return el; };
  AV.closeOverlay = function () { $('#ov')?.remove(); $('.ceremony')?.remove(); $('#campglow')?.remove(); };
  AV.openBook = function (k) { if (k === 'atlas') return AV.Atlas?.open({}); AV.Buecher?.open(k); };

  AV.toast = function (msg, kind = '') { $('.toast')?.remove(); const t = h(`<div class="toast ${kind}">${esc(msg)}</div>`); document.body.append(t); setTimeout(() => t.remove(), 5200); };

  AV.keys = function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.target.matches('textarea, input')) { if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'say') { e.preventDefault(); AV.send(); } return; }
    const k = e.key.toLowerCase();
    if (k === 'escape') { $('#right').classList.remove('drawer'); AV.closeOverlay(); $('.settings')?.classList.add('hidden'); $('.scenepick')?.classList.add('hidden'); if (AV.Kampf) AV.Kampf.clear(); return; }
    if ($('.settings:not(.hidden),.scenepick:not(.hidden)')) return;
    if ($('#ov,.ceremony') && (k==='enter'||/^[1-8]$/.test(k))) return;
    const books = { c: 'charakter', i: 'inventar', j: 'chronik', p: 'personen', q: 'auftraege', m: 'atlas' };
    if (books[k]) { AV.openBook(books[k]); return; }
    if (/^[1-8]$/.test(k)) { const b = $(`#hotbar [data-hk="${+k - 1}"]`); if (b && !b.disabled) b.click(); return; }
    if (k === 'enter' && !e.repeat && !$('#ov,.ceremony') && AV.ui.mode === 'kampf' && !e.target.closest('button')) AV.Kampf?.execute();
    if (document.body.dataset.narr === 'untertitel' && (k === 'arrowright' || k === ' ')) { AV.vnStep?.(1); e.preventDefault(); }
    if (document.body.dataset.narr === 'untertitel' && k === 'arrowleft') AV.vnStep?.(-1);
  };

  // ------------------------------------------------------------------ Designschalter
  const OPTS = {
    fig: [['sprite','Pixel'],['silhouette','Schatten'],['token','Medaillon']],
    layout: [['buehne','Bühne'],['foliant','Foliant'],['hybrid', 'Abenteurer-Rahmen + Bühne'], ['vn', 'Erzählbühne (VN)'], ['modus', 'Modusbildschirme'], ['aplus', 'Layout A+ (Chat)']],
    narr: [['spalte', 'Spalte'], ['untertitel', 'Absatzseiten'], ['buch', 'Buchseite'], ['aus', 'nur Zugkarte']],
    bg: [['voll', 'voll'], ['gedimmt', 'gedimmt'], ['vignette', 'Vignette'], ['aus', 'aus']],
    anim: [['voll', 'voll'], ['reduziert', 'reduziert'], ['sofort', 'sofort']],
    density: [['normal', 'normal'], ['kompakt', 'kompakt']],
  };
  AV.applySettings = function () {
    const s = AV.settings, b = document.body.dataset;
    b.fig=s.fig ||= 'sprite';
    if (['buehne','foliant'].includes(s.layout)) s.narr='spalte';
    b.layout = s.layout; b.narr = s.layout === 'vn' && s.narr === 'spalte' ? 'untertitel' : s.narr; b.bg = s.bg; b.anim = s.anim; b.density = s.density;
    document.documentElement.style.setProperty('--anim', s.anim === 'voll' ? '1' : s.anim === 'reduziert' ? '.5' : '.01');
    try { localStorage.setItem('avereth-lab-settings', JSON.stringify(s)); } catch { /* privates Fenster */ }
  };
  AV.settingsHtml = function () {
    const grp = (k, t, note = '') => `<div class="grp"><div class="h">${t}</div>${note ? `<p>${note}</p>` : ''}<div class="opts">${OPTS[k].map(([v, l]) => `<button class="btn small ${AV.settings[k] === v ? 'on' : ''}" data-set="${k}" data-val="${v}">${l}</button>`).join('')}</div></div>`;
    return `<div class="h" style="font-size:13px;margin-bottom:8px">Designschalter</div>
      ${grp('fig','Figuren · reine Gestaltung')}
      <p>Plätze sind grafisch. Entfernung gilt nur laut Bandtext. Die vier gemalten Bilder und der synthetische Ton sind Ersatzmedien.</p>
      ${grp('bg', 'Hintergrund')}${grp('anim', 'Animation', '„sofort“ zeigt jedes Ergebnis ohne Choreografie (keine Wartezeit).')}${grp('density', 'Dichte')}
      <div class="grp"><div class="h">Eigene Medien</div><p>Wähle den Ordner mit deinen Avereth-Hintergründen und/oder Musik (SillyTavern: backgrounds/, assets/bgm/, assets/ambient/). Die Dateien bleiben lokal; welches Bild und welcher Titel passt, entscheidet die Medienlogik der Engine (chooseBackground, audioChoice).</p>
        <div class="opts"><label class="btn small">Ordner wählen…<input type="file" id="mediadir" webkitdirectory multiple hidden></label><button class="btn small" id="audiotoggle">${AV.media.on ? '♪ Ton an' : '♪ Ton aus'}</button></div><p id="mediainfo" class="faint">${AV.media.bg.size} Bilder · ${AV.media.music.size} Musik · ${AV.media.ambient.size} Ambiente geladen</p></div>
      <details><summary>Frühere Varianten · Vergleich</summary>${grp('layout','Phase II')}${grp('narr','Leseform','Nur Zugkarte blendet auch Suchergebnisse aus. Bei Bühne und Foliant gilt die Lesespalte.')}</details>
      <div class="grp"><div class="h">Messwerte</div><p>Engine-Start ${AV.bootMs ?? '–'} ms · letzte Faltung ${AV.foldMs} ms · Engine ${esc(AV.boot.version)}</p></div>`;
  };
  AV.openSettings = function () {
    $('.scenepick').classList.add('hidden');
    const p = $('.settings'); p.classList.toggle('hidden'); p.innerHTML = AV.settingsHtml();
    $$('[data-set]', p).forEach((b) => b.onclick = () => { AV.settings[b.dataset.set] = b.dataset.val; AV.applySettings(); AV.route(); p.innerHTML = AV.settingsHtml(); AV.openSettings(); AV.openSettings(); AV.render(); });
    $('#mediadir', p).onchange = (e) => AV.loadMedia(e.target.files);
    $('#audiotoggle', p).onclick = () => { AV.media.on = !AV.media.on; AV.playAudio(); AV.openSettings(); AV.openSettings(); };
  };
  AV.openScenes = function () {
    $('.settings').classList.add('hidden');
    const p = $('.scenepick'); p.classList.toggle('hidden');
    p.innerHTML = `<div class="h" style="font-size:13px;margin-bottom:6px">Szene wählen</div><p class="faint" style="font-size:11.5px;margin:0 0 8px">17 Ausschnitte aus User30 und drei aus zwei Fixtures. Szenenwechsel setzt eigene Züge zurück.</p>` +
      SCENES.map((s) => `<button class="sc ${AV.scene?.key === s.key ? 'on' : ''}" data-sc="${s.key}"><b>${esc(s.title)}</b><span>${s.fixture ? '<span class="src fixture">Fixture</span>' : '<span class="src engine">User30</span>'}</span><small>${esc(s.sub)} · ${s.tags.map(esc).join(', ')}</small></button>`).join('');
    $$('[data-sc]', p).forEach((d) => d.onclick = () => { p.classList.add('hidden'); AV.loadScene(d.dataset.sc); });
  };

  // ------------------------------------------------------------------ Eigene Medien (lokal, Wahl durch Engine-Logik)
  AV.loadMedia = function (files) {
    for (const f of files) {
      const p = (f.webkitRelativePath || f.name).toLowerCase();
      const url = URL.createObjectURL(f);
      if (/\.(jpe?g|png|webp)$/.test(f.name.toLowerCase())) AV.media.bg.set(f.name, url);
      else if (/\.(mp3|ogg|wav|flac|m4a)$/.test(f.name.toLowerCase())) (/ambient/.test(p) ? AV.media.ambient : AV.media.music).set(f.name, url);
    }
    $('#mediainfo') && ($('#mediainfo').textContent = `${AV.media.bg.size} Bilder · ${AV.media.music.size} Musik · ${AV.media.ambient.size} Ambiente geladen`);
    $('#backdrop').dataset.sig = ''; AV.render(); AV.playAudio();
  };
  AV.mediaBackground = function () {
    if (!AV.media.bg.size) return null;
    try { const pick = AV.boot.E.chooseBackground(AV.state, AV.boot.content, [...AV.media.bg.keys()]); return pick?.file ? AV.media.bg.get(pick.file) : null; } catch { return null; }
  };
  document.addEventListener('DOMContentLoaded', () => {
    $('#btn-settings').onclick = AV.openSettings; $('#btn-scenes').onclick = AV.openScenes;
    $('#send').onclick = AV.send;
    $$('#top [data-book]').forEach((b) => b.onclick = () => AV.openBook(b.dataset.book));
    AV.start().catch((e) => { $('#boot').textContent = `Fehler beim Start: ${e.message}`; console.error(e); });
  });
})();
