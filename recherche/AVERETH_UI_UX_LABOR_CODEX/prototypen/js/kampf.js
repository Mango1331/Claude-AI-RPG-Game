// Avereth Phase-2-Prototyp: anklickbare Kampfbühne.
//
// Was die Engine liefert:
// - Figuren, Bänder und Trefferpunkte: aus der Kampftabelle des HUD. Gegner-TP zeigt auch das heutige Kampf-HUD.
// - Zielprüfung und Flächenvorschau: validateActionSelection.
// - Der Satz, der gesendet würde: naturalText.
// - Der Ausgang: das gebuchte outcome.recorded des echten HUD-Pfads.
// Die Choreografie spielt nur ab, was gebucht wurde. Sie erfindet nichts dazu. Silhouetten und Effekte sind Demo-Assets.
(function () {
  const { $, $$, esc, h } = AV;
  const X = { pc: 10, ENGAGED: 30, SHORT: 50, MEDIUM: 70, LONG: 90 };
  const BAND_DE = { ENGAGED: 'Nahkampf', SHORT: 'kurz', MEDIUM: 'mittel', LONG: 'weit' };
  const K = AV.Kampf = { sel: null, playing: false, snap: null, pre: false, log: [] };
  const wait = (ms) => AV.wait(ms);

  // ------------------------------------------------------------------ Daten
  /** Kampfansicht: echte Begegnung, sonst die Vorbereitung aus dem Szenenwissen (Gegner sichtbar, TP noch unbekannt). */
  K.data = function () {
    const v = AV.view, { E, V, content } = AV.boot;
    if (v.combat) return { ...v.combat, pre: false };
    const s = AV.state;
    const avail = (() => { try { return E.availableActions(s, content); } catch { return { actions: [], targets: [] }; } })();
    const foes = (v.people || []).filter((p) => p.hostile && !p.dead);
    const first = foes[0]?.id;
    const skills = (avail.actions || []).filter((a) => a.kind === 'attack' && a.skill).map((a) => {
      const sk = E.skillOf(content, a.skill, s) || {};
      const pv = first ? V.checkSelection(s, { kind: 'attack', skill: a.skill, approach: false, target: first }) : null;
      const cost = sk.cost?.amount ? { resource: sk.cost.resource, amount: pv?.preview?.cost ?? sk.cost.amount } : null;
      return { id: a.skill, name: a.label, kind: 'attack', band: sk.range?.band || null, area: !!a.area, cost, type: sk.type_text || null, effect: sk.effect_text || null,
        short: cost && Number(v.status?.[cost.resource]?.v ?? 0) < cost.amount ? cost.resource.toUpperCase() : null };
    });
    return { pre: true, round: 0, current: 'pc', figures: foes.map((p) => ({ id: p.id, label: p.label, side: 'hostile', hp: null, max: null, band: p.band, out: false, body: null, awareness: p.awareness })),
      skills, order: [], actions: avail.actions || [], targets: avail.targets || [],
      pc: { hp: v.status?.hp?.v, max_hp: v.status?.hp?.max, mp: v.status?.mp?.v, max_mp: v.status?.mp?.max, sta: v.status?.sta?.v, max_sta: v.status?.sta?.max } };
  };
  const label = (id) => (id === 'pc' ? (AV.view.status?.name || 'Alaric') : (K.snap?.figures || K.data().figures).find((f) => f.id === id)?.label || AV.last?.outcome?.board?.labels?.[id] || 'Unbekannt');

  K.prepareStart = function (target) {
    K.pre = true; K.sel = null;
    AV.closeOverlay();
    AV.setMode('kampf');
    if (target) AV.toast('Kampfvorbereitung: Wähle eine Fähigkeit (1–3) und dann das Ziel. Erst „Ausführen“ bucht den Zug.');
  };
  K.clear = function () { if (K.sel) { K.sel = null; K.minor = null; AV.render(); } };
  K.leave = function () { K.sel = null; K.minor = null; K.pre = false; AV.setMode('szene'); };

  // ------------------------------------------------------------------ Auswahl
  K.pickSkill = function (id) {
    if (K.playing) return;
    const d = K.data(), sk = d.skills.find((x) => x.id === id);
    if (!sk) return;
    K.sel = { kind: 'attack', skill: id, approach: false, target: null, area: sk.area }; K.selKey = null;
    // nur ein mögliches Ziel: gleich vorwählen
    const ok = d.figures.filter((f) => !f.out && AV.boot.V.checkSelection(AV.state, { kind: 'attack', skill: id, approach: false, target: f.id }).ok);
    if (ok.length === 1) K.sel.target = ok[0].id, sk.area && (K.sel.band = ok[0].band, K.sel.aim = 'target');
    AV.render();
  };
  K.pickTarget = function (id) {
    if (K.playing || !K.sel) return;
    const f = K.data().figures.find((x) => x.id === id);
    if (!f || f.out) return;
    if (K.sel.kind === 'attack') { K.sel.target = id; if (K.sel.area) { K.sel.band = f.band; K.sel.aim = 'target'; } }
    else if (['move', 'sprint'].includes(K.sel.kind)) K.sel.target = id;
    AV.render();
  };
  K.pickBand = function (band) {
    if (K.playing || !K.sel?.area) return;
    const f = K.data().figures.find((x) => !x.out && x.band === band);
    if (!f) { AV.toast(`Im Band ${BAND_DE[band] || band} steht niemand.`, 'warn'); return; }
    Object.assign(K.sel, { target: f.id, band, aim: 'band' });
    AV.render();
  };
  K.pickAction = function (key) {
    if (K.playing) return;
    const a = K.data().actions.find((x) => x.key === key);
    if (!a) return;
    // die Wahl genau so, wie availableActions sie anbietet (Objekt, Richtung …), ohne die Anzeigefelder
    const { key: _k, label: _l, needsTarget: _n, optionalTarget: _o, area: _a, anyArea: _y, ...rest } = a;
    // Flucht und gemeinsamer Rückzug sind zwei Engine-Aktionen (flee / flee:group); die Bühne übernimmt genau die gewählte (ENT-372).
    K.sel = { ...rest }; K.selKey = a.key; K.minor = null;
    AV.render();
  };
  // Haupt- und Nebenaktion in einem Zug (Kanon §5, HUD: action_composer.js compose). Neben einer Hauptaktion (Angriff) darf
  // Alaric einen Schritt oder ein Ausweichen setzen, davor oder danach. Die Engine prüft das Paar als eine Phase.
  // Nicht gebaut: Nebenaktions-Fähigkeiten (Reposition-Skills) und die eigene Schrittrichtung neben einem Flächenangriff.
  const MINOR = ['sidestep', 'move'];
  K.minorChoices = function (d = K.data()) { return K.sel?.kind === 'attack' ? d.actions.filter((a) => MINOR.includes(a.kind)) : []; };
  K.pickMinor = function (key) {
    if (K.playing) return;
    K.minor = key ? { key, first: !!K.minor?.first } : null;
    AV.render();
  };
  K.minorFirst = function () { if (K.minor) { K.minor.first = !K.minor.first; AV.render(); } };
  const selection = () => {
    if (!K.sel) return null;
    const { area, ...s } = K.sel;
    if (s.kind === 'attack' && !area) { delete s.band; delete s.aim; }
    const m = K.minor && K.minorChoices().find((a) => a.key === K.minor.key);
    if (!m || s.kind !== 'attack') return s;
    const step = { kind: m.kind, id: 'neben', ...(m.kind === 'move' ? { dir: m.dir || 'away', target: m.dir === 'closer' ? (area ? null : s.target || null) : null } : {}) };
    const main = { ...s, id: 'haupt' };
    return { kind: 'phase', steps: K.minor.first ? [step, main] : [main, step] };
  };
  const mainOf = (s) => (s?.kind === 'phase' ? s.steps.find((x) => !MINOR.includes(x.kind)) : s);
  K.check = function () {
    const s = selection();
    if (!s) return null;
    if (mainOf(s).kind === 'attack' && !mainOf(s).target) return { ok: false, why: 'Ziel fehlt' };
    return AV.boot.V.checkSelection(AV.state, s);
  };
  K.text = function () { const s = selection(); try { return s ? AV.boot.V.actionText(s, AV.state, AV.boot.content) : ''; } catch { return ''; } };

  // ------------------------------------------------------------------ Bühne
  function positions(figs) {
    const byBand = {};
    figs.forEach((f) => (byBand[f.band || 'MEDIUM'] ||= []).push(f));
    const pos = {};
    // Gleichstand im selben Band: in die Tiefe staffeln (vordere/hintere Reihe). Die hintere Reihe steht höher, kleiner und
    // trägt ihr Namensschild oben (Jury-Befund zu Bild 04). Seitlich rücken die Figuren nur so weit auseinander, dass sie
    // innerhalb ihrer Bandzelle bleiben (±7,5 von 20 Punkten): Im Solokampf kennt die Engine keine Lage innerhalb eines
    // Bands und keine Paarabstände (ENT-307, ENT-455). Die x-Achse bleibt reine Bandanzeige.
    for (const [band, list] of Object.entries(byBand)) list.forEach((f, i) => {
      const row = i % 2, col = Math.floor(i / 2), cols = Math.ceil(list.length / 2);
      const step = Math.min(11, 7.5 / ((cols - 1) / 2 + 0.25));
      const dx = (col - (cols - 1) / 2) * step + (list.length > 1 ? (row ? step / 4 : -step / 4) : 0);
      pos[f.id] = { x: AV.ax((X[band] ?? 70) + dx), y: 12 + row * 14, back: row === 1, first: i === 0 };
    });
    return pos;
  }
  K.draw = function () {
    const d = K.playing && K.snap ? K.snap : K.data();
    const chk = K.sel ? K.check() : null;
    const area = new Set(chk?.ok && K.sel?.area ? chk.targets || [] : []);
    const pos = positions(d.figures);
    const valid = (f) => {
      if (!K.sel || f.out) return null;
      if (K.sel.kind !== 'attack' && !['move', 'sprint'].includes(K.sel.kind)) return null;
      const probe = K.sel.kind === 'attack' ? { kind: 'attack', skill: K.sel.skill, approach: false, target: f.id, ...(K.sel.area ? { band: f.band, aim: 'target' } : {}) } : { kind: K.sel.kind, dir: K.sel.dir, target: f.id };
      return AV.boot.V.checkSelection(AV.state, probe).ok;
    };
    const pcSvg = AvFig.FIG.mage(K.sel?.kind === 'attack' ? '#ffe2a8' : undefined);
    $('#figures').innerHTML = `<button class="fig pc idle" data-cf="pc" style="left:${AV.ax(X.pc)}%;bottom:14%"><div class="fhp"><i style="width:${pct(d.pc.hp, d.pc.max_hp)}%"></i></div><span class="fig-svg">${pcSvg}</span><span class="plate">${esc(AV.view.status?.name || 'Alaric')}</span></button>` +
      d.figures.map((f) => {
        const ok = valid(f);
        const cls = ['fig', 'idle', pos[f.id].back ? 'back' : '', f.side === 'hostile' ? 'hostile' : 'ally', f.out ? 'out' : '', f.cover === 'full' ? 'covered' : '', ok === true ? 'targetable' : ok === false ? 'invalid' : '', K.sel?.target === f.id ? 'chosen' : '', area.has(f.id) ? 'inarea' : ''].join(' ');
        const hp = f.hp != null ? `<div class="fhp" title="${f.hp}/${f.max} TP"><i style="width:${pct(f.hp, f.max)}%"></i></div>` : '<div class="fhp" title="TP erst im Kampf sichtbar" style="opacity:.25"></div>';
        return `<button class="${cls}" data-cf="${esc(f.id)}" style="left:${pos[f.id].x}%;bottom:${pos[f.id].y}%" title="${esc(f.label)}${f.hp != null ? ` · ${f.hp}/${f.max} TP` : ''}">${hp}${AvFig.figureFor(f)}<span class="plate">${esc(f.label)}${f.state ? ` · ${esc(f.state)}` : ''}${f.cover === 'full' && !f.out ? ' · volle Deckung' : ''}</span>${pos[f.id].first ? `<span class="fband">${esc(BAND_DE[f.band] || f.band || '')}</span>` : ''}</button>`;
      }).join('');
    $$('#figures [data-cf]').forEach((b) => {
      b.onclick = () => (b.dataset.cf === 'pc' ? null : K.pickTarget(b.dataset.cf));
      b.ondblclick = () => { if (b.dataset.cf !== 'pc') { K.pickTarget(b.dataset.cf); K.execute(); } };
    });
    $('#hotspots').innerHTML = '';
    // Bänder als Kampfstrich: Reichweite und Flächenwahl
    const reach = K.sel?.kind === 'attack' ? new Set(d.figures.filter((f) => valid(f)).map((f) => f.band)) : new Set();
    const ar = AV.area(); $('#lane').style.left = `${ar.x0}%`; $('#lane').style.right = `${100 - ar.x1}%`;
    $('#lane').innerHTML = `<div class="cell pcx">${esc(AV.view.status?.name || 'Alaric')}</div>` + ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].map((b) =>
      `<div class="cell ${reach.has(b) ? 'reach' : ''} ${K.sel?.aim === 'band' && K.sel.band === b ? 'pcx' : ''}" data-band="${b}" style="${K.sel?.area && reach.has(b) ? 'cursor:pointer' : ''}">${BAND_DE[b]}${K.sel?.area && reach.has(b) ? ' · Fläche hier' : ''}</div>`).join('');
    $$('#lane [data-band]').forEach((c) => c.onclick = () => K.pickBand(c.dataset.band));
    $('#combatbar').innerHTML = d.pre ? `<span class="h">Kampfvorbereitung</span><span class="faint" style="font-size:11px">Initiative erst nach dem ersten Zug</span><button class="btn small" id="kleave">Zurück zur Szene</button>`
      : `<span class="h">Runde ${d.round}</span><div class="init">${d.order.map((o) => `<span class="ini ${o.current ? 'cur' : ''} ${d.figures.find((f) => f.id === o.id)?.side === 'hostile' ? 'hostile' : ''}">${esc(o.label)}</span>`).join('›')}</div>`;
    $('#kleave') && ($('#kleave').onclick = K.leave);
  };
  const pct = (v, m) => (m ? Math.max(0, Math.min(100, (v / m) * 100)) : 0);

  // Engine-Labels vollständig zeigen: Der Klammerteil ist oft ein Pflichthinweis (Return Stone: nur Alaric reist, ENT-345;
  // Sprint: ganzer Zug, zwei Bänder; Ausweichen: −25 % Distanzschaden). Er steht als kleine zweite Zeile, nicht nur im Tooltip.
  const lab = (l = '') => { const i = l.indexOf(' ('); return i < 0 ? esc(l) : `${esc(l.slice(0, i))}<span class="bh">${esc(l.slice(i + 2).replace(/\)$/, ''))}</span>`; };
  const selAction = (d) => d.actions.find((a) => a.key === K.selKey) || null;
  // ------------------------------------------------------------------ Seitenleiste und Aktionsleiste
  K.sideHtml = function () {
    const d = K.playing && K.snap ? K.snap : K.data();
    const chk = K.sel ? K.check() : null;
    const skill = (k, i) => `<button class="skill ${K.sel?.skill === k.id ? 'on' : ''} ${k.short ? 'short' : ''}" data-skill="${esc(k.id)}"><span class="sn"><span class="kbd">${i + 1}</span> ${esc(k.name)}</span><span class="sc">${k.cost ? `${k.cost.amount} ${k.cost.resource.toUpperCase()}` : 'frei'}</span>
      <span class="sd">${[k.band ? `bis ${BAND_DE[k.band] || k.band}` : null, k.area ? 'Fläche' : null, k.short ? `zu wenig ${k.short}` : null].filter(Boolean).join(' · ')}</span></button>`;
    const others = d.actions.filter((a) => a.kind !== 'attack').map((a) => `<button class="btn small ${K.sel && K.selKey === a.key ? 'on' : ''}" data-act="${esc(a.key)}" title="${esc(a.label)}">${lab(a.label)}</button>`).join('');
    const prev = !K.sel ? '<div class="faint" style="font-size:12px">Fähigkeit oder Zug wählen, dann Ziel auf der Bühne anklicken. Doppelklick auf ein Ziel führt sofort aus.</div>'
      : `<div style="font-size:13px"><b>${esc(K.sel.kind === 'attack' ? d.skills.find((k) => k.id === K.sel.skill)?.name : '')}${K.sel.kind === 'attack' ? '' : lab(selAction(d)?.label || K.sel.kind)}</b>
          ${K.sel.target ? ` → ${esc(label(K.sel.target))}` : ''}${K.sel.aim === 'band' ? ` (Band ${esc(BAND_DE[K.sel.band])})` : ''}</div>
        ${chk ? (chk.ok ? `<div class="good" style="font-size:12px">✓ Engine: zulässig${chk.preview?.cost ? ` · ${chk.preview.cost} ${(d.skills.find((k) => k.id === K.sel.skill)?.cost?.resource || 'mp').toUpperCase()}` : ''}${chk.targets?.length ? ` · trifft ${chk.targets.map(label).map(esc).join(', ')}` : ''}${chk.preview?.moved ? ` · bewegt ${chk.preview.moved} Band` : ''}</div>`
          : `<div class="why">✗ ${esc(chk.why || 'nicht zulässig')}</div>`) : ''}
        ${K.minorChoices(d).length ? `<div class="chips minor" style="margin:4px 0;align-items:center"><span class="faint" style="font-size:11px">Nebenaktion</span>
          <button class="btn small ${!K.minor ? 'on' : ''}" data-minor="">keine</button>${K.minorChoices(d).map((a) => `<button class="btn small ${K.minor?.key === a.key ? 'on' : ''}" data-minor="${esc(a.key)}" title="${esc(a.label)}">${lab(a.label)}</button>`).join('')}
          ${K.minor ? `<button class="btn small" id="kfirst" title="Reihenfolge im Zug">${K.minor.first ? 'zuerst ↺' : 'danach ↻'}</button>` : ''}</div>` : ''}
        <div class="said" style="font-size:12.5px;margin:4px 0">„${esc(K.text())}“</div>
        <div class="chips"><button class="btn primary small" id="kexec" ${chk?.ok ? '' : 'disabled'}>Ausführen <span class="kbd">Enter</span></button><button class="btn small" id="kdraft">✎ als Text</button><button class="btn small ghost" id="kcancel">Abbrechen <span class="kbd">Esc</span></button></div>`;
    return `<div class="pane"><div class="h">${d.pre ? 'Kampf beginnen' : `Runde ${d.round}`} <span class="src engine">Engine</span></div>
        ${AV.bar('hp', 'HP', d.pc.hp, d.pc.max_hp)}${AV.bar('mp', 'MP', d.pc.mp, d.pc.max_mp)}${AV.bar('sta', 'STA', d.pc.sta, d.pc.max_sta)}</div>
      <div class="pane"><div class="h">Fähigkeiten</div><div class="skills">${d.skills.map(skill).join('')}</div><div class="chips" style="margin-top:8px">${others}</div></div>
      <div class="pane"><div class="h">Gewählt</div>${prev}</div>
      <div class="pane"><div class="h">Kampfverlauf ${AV.last?.outcome ? '<button class="btn small" id="kreplay">▶ Zug abspielen</button>' : ''}</div><div class="evstrip">${K.strip()}</div></div>`;
  };
  K.strip = function () {
    const o = AV.last?.outcome;
    if (!o) return '<div class="faint">Noch kein gebuchter Kampfzug in dieser Szene.</div>';
    const lines = [];
    if (o.started) lines.push(`<div class="ev"><b>Kampfbeginn</b> · ${esc(o.started.order || '')}${o.started.ambush ? ' · Hinterhalt' : ''}</div>`);
    o.records.forEach((r, i) => {
      const who = esc(label(r.actor));
      const what = r.skill_name ? esc(r.skill_name) : ({ sprint: 'sprintet', move: 'bewegt sich', sidestep: 'weicht aus', flee: 'versucht zu fliehen' }[r.kind] || esc(r.kind));
      const hits = r.strikes.map((t) => `${esc(label(t.target))}: ${t.miss ? 'verfehlt' : `<b class="${t.target === 'pc' ? 'bad' : 'gold'}">${t.final}</b> (${t.hp_before}→${t.hp_after})${t.defeated ? ' · <b>besiegt</b>' : ''}`}`).join('; ');
      // Kein Rechenweg: Er nennt DEF/MDEF/ATK der Gegner, die das Produkt nur über #audit zeigt (Schlussprüfung).
      lines.push(`<div class="ev ${r.actor === 'pc' ? 'pc' : 'foe'}" data-ev="${i}"><b>${who}</b> · ${what}${r.cost ? ` <span class="faint">(${r.cost.amount} ${r.cost.resource.toUpperCase()})</span>` : ''}${hits ? ` → ${hits}` : ''}${r.note ? ` <span class="faint">${esc(r.note)}</span>` : ''}
        ${r.raw_text ? `<details><summary>Wortlaut</summary>${esc(r.raw_text)}</details>` : ''}</div>`);
    });
    if (o.next) lines.push(`<div class="ev"><span class="faint">Als Nächstes:</span> ${esc(o.next)}</div>`);
    return lines.join('');
  };
  K.hotbarHtml = function () {
    const d = K.playing && K.snap ? K.snap : K.data();
    const items = d.skills.slice(0, 6).map((k, i) => `<button class="hk ${K.sel?.skill === k.id ? 'on' : ''} ${k.short ? 'short' : ''}" data-hks="${esc(k.id)}" title="${esc(k.name)}"><span class="n">${i + 1}</span><span class="ic">${k.area ? '✺' : k.cost ? '✦' : '⚔'}</span>${esc(k.name)}${k.cost ? `<span class="cost">${k.cost.amount}</span>` : ''}</button>`);
    const side = d.actions.find((a) => a.kind === 'sidestep'), flee = d.actions.find((a) => a.key === 'flee') || d.actions.find((a) => a.kind === 'flee');
    if (side) items.push(`<button class="hk" data-hka="${esc(side.key)}" title="${esc(side.label)}"><span class="n">${items.length + 1}</span><span class="ic">↺</span>Ausweichen</button>`);
    // Ohne Einzelflucht steht hier der Gruppenrückzug; sein Klammerhinweis bleibt sichtbar (Schlussprüfung zu N-B56-03).
    if (flee && items.length < 8) items.push(`<button class="hk ${flee.key === 'flee' ? '' : 'wide'}" data-hka="${esc(flee.key)}" title="${esc(flee.label)}"><span class="n">${items.length + 1}</span><span class="ic">⇠</span>${flee.key === 'flee' ? 'Flucht' : lab(flee.label)}</button>`);
    return items.join('');
  };
  K.bindHotbar = function () {
    $$('#hotbar [data-hks]').forEach((b, i) => { b.dataset.hk = i; b.onclick = () => K.pickSkill(b.dataset.hks); });
    $$('#hotbar [data-hka]').forEach((b) => { b.dataset.hk = $$('#hotbar .hk').indexOf(b); b.onclick = () => K.pickAction(b.dataset.hka); });
    $$('[data-skill]').forEach((b) => b.onclick = () => K.pickSkill(b.dataset.skill));
    $$('[data-act]').forEach((b) => b.onclick = () => K.pickAction(b.dataset.act));
    $('#kexec') && ($('#kexec').onclick = K.execute);
    $('#kdraft') && ($('#kdraft').onclick = () => AV.draft(K.text()));
    $('#kcancel') && ($('#kcancel').onclick = K.clear);
    $$('[data-minor]').forEach((b) => b.onclick = () => K.pickMinor(b.dataset.minor));
    $('#kfirst') && ($('#kfirst').onclick = K.minorFirst);
    $('#kreplay') && ($('#kreplay').onclick = () => K.replay());
  };
  AV.hooks.mode.push(() => { if (AV.ui.mode === 'kampf') K.bindHotbar(); });

  // ------------------------------------------------------------------ Ausführen und Choreografie
  K.execute = async function () {
    if (K.playing || AV.busy) return;
    const chk = K.check();
    if (!chk?.ok) { AV.toast(chk?.why ? `Engine: ${chk.why}` : 'Erst eine Fähigkeit und ein Ziel wählen.', 'warn'); return; }
    const sel = selection(), text = K.text();
    K.snap = structuredClone(K.data());
    K.playing = true;
    const wasDead = !!AV.view.status?.dead;
    const r = await AV.act({ selection: sel, text, label: text });
    K.sel = null; K.minor = null;
    if (!(r?.booked || r?.recorded) || !r.outcome) { K.playing = false; K.snap = null; AV.render(); return; }
    const film=K.snap;
    K.playing = false; K.snap = null; K.pre = false;
    AV.render();
    K.afterFight(wasDead);
    AV.effects?.(r.outcome,film);
  };
  K.replay = async function () {
    if (K.playing || !AV.last?.outcome) return;
    const o = AV.last.outcome;
    const snap = structuredClone(K.data());
    // vor dem Zug: TP aus den ersten Treffern zurückrechnen (Spielerwissen: genau das zeigt das Kampf-HUD)
    const first = {};
    o.records.forEach((r) => r.strikes.forEach((t) => { if (!(t.target in first)) first[t.target] = t.hp_before; }));
    snap.figures.forEach((f) => { if (f.id in first) { f.hp = first[f.id]; f.out = false; f.state = null; } });
    if ('pc' in first) snap.pc.hp = first.pc;
    K.snap = snap; K.playing = true; AV.render();
    K.playing = false; K.snap = null; AV.render();
    AV.effects?.(o,snap);
  };

  K.afterFight = function () {
    const st = AV.view.status || {};
    $('.victory')?.remove();
    if (st.dead) {
      const v = h(`<div class="victory" style="border-color:var(--bad)"><div class="big" style="color:var(--bad)">GEFALLEN</div><div class="dim" style="margin:6px 0 10px">Die Engine hat diesen Ausgang gebucht. Im Prototyp nur in diesem Tab.</div><div class="chips" style="justify-content:center"><button class="btn" id="vreload">Szene neu laden</button></div></div>`);
      $('#stage').append(v); $('#vreload').onclick = () => { v.remove(); AV.loadScene(AV.scene.key); };
      return;
    }
    if (AV.state.mode === 'combat' || AV.ui.mode !== 'kampf') return;
    // Bilanz der Engine (encounter.ended, src/combat.js endEncounterEvents). „Sieg“ ist Wortwahl des Prototyps: Alaric steht,
    // ist nicht geflohen, nichts wurde ausgehandelt, mindestens ein Gegner besiegt und keiner entkommen. Sonst neutral.
    const sum = AV.last?.outcome?.summary;
    const esc2 = (sum?.escaped || []).filter((id) => id !== 'pc');
    const head = !sum ? 'KAMPF VORBEI' : sum.pc_escaped ? 'ENTKOMMEN' : sum.reason === 'negotiated' ? 'BEIGELEGT'
      : (sum.defeated || []).length && !esc2.length && sum.reason !== 'withdrawal' ? 'SIEG' : 'KAMPF VORBEI';
    const names = (ids) => ids.map((id) => esc(label(id))).join(', ');
    const bilanz = sum ? [(sum.defeated || []).length ? `besiegt: ${names(sum.defeated)}` : null, esc2.length ? `entkommen: ${names(esc2)}` : null].filter(Boolean).join(' · ') : '';
    const chips = AV.turnChips(AV.last?.turn);
    // Kein Pflichtklick (Kanon §10, Prüfbefund zu ENT-29): Die Szene kehrt sofort zurück und ist bedienbar. Das Ergebnis
    // bleibt als Banner, das keine Klicks abfängt und nach einigen Sekunden oder beim nächsten Neuzeichnen verschwindet.
    K.leave();
    const v = h(`<div class="victory soft"><div class="big">${head}</div>${bilanz ? `<div class="dim" style="font-size:12px">${bilanz}</div>` : ''}<div class="turncard" style="justify-content:center;border:0;margin:8px 0">${chips}</div>
      <div class="chips" style="justify-content:center">${(AV.view.growth?.free || 0) > 0 ? '<button class="btn primary" id="vlevel">✦ Aufstieg verteilen</button>' : ''}<button class="btn small" id="vgo" title="Banner ausblenden">×</button></div></div>`);
    // nur über der Bühnenfläche, nicht über der Lesespalte
    const ar = AV.area(); v.style.left = `${(ar.x0 + ar.x1) / 2}%`; v.style.maxWidth = `${Math.max(30, ar.x1 - ar.x0 - 4)}%`;
    $('#stage').append(v);
    clearTimeout(K.vt);
    const bye = () => { clearTimeout(K.vt); v.remove(); };
    K.vt = setTimeout(bye, 9000);
    $('#vgo').onclick = bye;
    $('#vlevel') && ($('#vlevel').onclick = () => { bye(); AV.Aufstieg?.open(); });
  };
})();
