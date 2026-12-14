// Avereth UI/UX-Designforschung Phase 2 – Projektionsbausatz für die interaktiven Prototypen.
//
// Forschungscode, KEIN Produktcode. Dieses Modul rechnet keine Mechanik. Es ruft nur die vorhandenen Funktionen der
// Engine .289 (E = Objekt mit Engine-Funktionen, siehe engine_entry.mjs) und stellt ihre spielerseitigen
// Ansichtsmodelle zusammen:
// - src/ui/model/*
// - travel_options
// - availableActions / validateActionSelection
// - turnChanges
// - die Kampftabelle des HUD
// Live-Züge laufen über den echten HUD-Pfad (prepareGenerationAsync mit avereth_action_input). Fordert die Engine
// dabei ein Modell an (Planer, Erzähler, Extraktor), bricht der Zug ab und meldet das. Es gibt keinen Modellaufruf.
// Die Ergebnisse eines Prototypzugs sind lokal gebucht: Sie leben nur in der Kopie des Chats im Browser.

export function makeViews(E, content) {
    const safe = (f, fb = null) => { try { return f(); } catch (e) { return fb ?? { error: String(e?.message || e).slice(0, 200) }; } };
    const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];

    // Nur für Projektionen und Entwurfstexte. Die Buchung erhält stets den Originalzustand.
    function perspective(state) {
        // Copy-on-write für reine Leseadapter. Auch für die historischen Schnitte
        // der Chronik werden nur die hier geänderten Zweige kopiert.
        const s = {...state, facts:{...state.facts},entities:{...state.entities},
            scene:state.scene && {...state.scene},encounter:state.encounter && {
                ...state.encounter,combatants:{...state.encounter.combatants}
            }};
        for (const [k,f] of Object.entries(s.facts || {}))
            if (f.p === 'occupation' && (f.visibility || 'public') !== 'public' && !s.knowledge?.pc?.[f.id]) delete s.facts[k];
        for (const e of Object.values(s.entities || {})) {
            if (e.kind !== 'npc') continue;
            s.entities[e.id]={...e,name:e.known_name ?? e.name,role:null,template:'commoner'};
        }
        const hidden = new Set(s.scene?.concealed || []); hidden.delete('pc');
        if (s.scene) s.scene.present = (s.scene.present || []).filter(id => !hidden.has(id));
        if (s.encounter) {
            for (const id of hidden) delete s.encounter.combatants[id];
            s.encounter.order = (s.encounter.order||[]).filter(id=>!hidden.has(id));
            if (hidden.has(s.encounter.current)) s.encounter.current = null;
        }
        return s;
    }
    const seen = (s,id) => id==='pc' || (!!s.entities[id] && !hiddenHere(s,id) &&
        (s.scene?.present?.includes(id) || !!s.encounter?.combatants?.[id]));
    function tradeDraft(s,spec) {
        if (!seen(s,spec.party)) return {ok:false,reason:'Person nicht verfügbar.'};
        return E.tradeDraft(perspective(s),content,spec);
    }
    const actionText = (selection,s) => E.naturalText(selection,perspective(s),content);

    /** Kampf, wie ihn der Kampf-HUD zeigt (src/hud.js combatHud): Gegner mit TP und Band, eigene Fähigkeiten mit Kosten. */
    function combatView(state) {
        const s = perspective(state);
        const enc = s?.encounter;
        if (!enc) return null;
        const name = (id) => (id === 'pc' ? (s.entities.pc?.name || 'Alaric') : handle(s,id));
        const alive = (c) => !c.current.defeated && !c.current.escaped && !c.current.surrendered;
        const pc = enc.combatants.pc;
        // Spielersicht (FP-01): keine Stufe, kein Rang, kein Körperbau, kein Modell; Verborgene (scene.concealed) erscheinen nicht
        // (wie src/v4/fight_help.js). Volle Deckung blendet der Prototyp nicht aus: Die Gegnertabelle des Kampf-HUD zeigt sie
        // mit „full“ (hud.js 311–317); die Figur trägt den Deckungsvermerk. kind ist Spielerwissen (Feld der Personenkarten).
        const hiddenFoe = (c) => c.side !== 'ally' && (s.scene?.concealed || []).includes(c.id);
        const figures = Object.values(enc.combatants).filter((c) => c.id !== 'pc' && !hiddenFoe(c)).map((c) => ({
            id: c.id, label: name(c.id), side: c.side, hp: c.current.hp, max: c.fixed.max_hp, band: c.current.band || null,
            cover: c.current.cover && c.current.cover !== 'none' ? c.current.cover : null, out: !alive(c),
            state: c.current.defeated ? 'besiegt' : c.current.escaped ? 'geflohen' : c.current.surrendered ? 'ergeben' : null,
            kind: s.entities?.[c.id]?.kind || null,
            awareness: s.scene?.awareness?.[c.id] || null,
        }));
        const skills = Object.entries(pc.fixed.actions || {}).map(([sid, v]) => {
            const sk = E.skillOf(content, sid, s);
            if (!sk) return null;
            const cost = sk.cost?.amount ? { resource: sk.cost.resource, amount: E.skillCostAmount(content, sk, v?.prof || 1, pc.fixed.passive?.cost, true) } : null;
            return { id: sid, name: sk.name, kind: sk.attack ? 'attack' : (/Defensive/.test(sk.category || '') ? 'defense' : 'utility'),
                band: sk.range?.band || null, area: (sk.effects || []).some((e) => e.kind === 'area') || !!sk.range?.area, cost, prof: v?.prof || 1, pp: v?.pp ?? 0,
                short: cost && Number(pc.current[cost.resource] ?? 0) < cost.amount ? cost.resource.toUpperCase() : null,
                type: sk.type_text || null, effect: sk.effect_text || null };
        }).filter(Boolean);
        // auch die Zugleiste nennt keinen verborgenen Gegner (Prüfbefund N-B56-01)
        const order = (enc.order || []).filter((id) => enc.combatants[id] && alive(enc.combatants[id]) && !hiddenFoe(enc.combatants[id])).map((id) => ({ id, label: name(id), current: id === enc.current }));
        const avail = safe(() => E.availableActions(s, content), { actions: [], targets: [] });
        return {
            id: enc.id, round: enc.round, current: enc.current, phase: enc.phase || null,
            pc: { hp: pc.current.hp, max_hp: pc.fixed.max_hp, mp: pc.current.mp, max_mp: pc.fixed.max_mp, sta: pc.current.sta, max_sta: pc.fixed.max_sta, band: pc.current.band || null },
            figures, skills, order, actions: avail.actions || [], targets: (avail.targets || []).filter(t=>seen(s,t.id)).map(t=>({...t,label:name(t.id)})),
            
        };
    }

    /** Engine-Prüfung einer Kampfwahl, bevor sie gesendet wird (gültig? welche Ziele trifft ein Flächenangriff?). */
    function checkSelection(s, selection) {
        const denied = {ok:false,why:'Wahl hier nicht möglich',targets:[],preview:null};
        if ([selection,...(selection.steps || [])].some(a=>a.target && !seen(s,a.target))) return denied;
        const r = safe(() => E.validateActionSelection({ id: 'probe', ...selection }, s, content));
        if (!r?.ok) return denied;
        const p = r.preview || {};
        const targets = (p.targets || []).filter(id=>seen(s,id));
        return {ok:true,why:null,targets,preview:{cost:p.cost,moved:p.moved,targets}};
    }

    const handle = (s,id) => {
        if (id==='pc') return s.entities.pc.name;
        if (s.entities[id]?.kind==='npc') return s.entities[id].known_name || s.entities[id].name || knownRole(s,id) || 'Unbekannte Person';
        return safe(()=>E.sceneHandle(s,content,id),'Unbekannt');
    };

    /** Handel: offene Angebote hier, mit Bindung, Zitat und Textstelle (evidence) und dem, was das Panel wählbar macht. */
    function tradeView(state) {
        const s=perspective(state);
        const partners = safe(() => E.tradePartnerOrder(s, E.tradePartners(s)), []);
        if (!Array.isArray(partners)) return { partners: [], offers: [], remote: [] };
        const ev = (e) => (e?.source_reference ? { message: e.source_reference.message, ranges: e.ranges || [], reason: e.reason || null } : null);
        const offerOut = (o, id) => {
            const rows = safe(() => E.offerRows(s, o));
            return { id: o.id, seller: id ?? o.seller, sellerLabel: s.entities[o.seller] ? handle(s, o.seller) : String(o.seller), bid: !!o.bid, canon: !!o.canon,
                stock: o.stock || null, status: o.status, at: o.at || null, atName: o.at && s.places[o.at] ? E.placeName(s, o.at) : null,
                price_gold: o.price_gold ?? null, terms: o.terms || null, condition: o.condition || null, evidence: ev(o.evidence), lot: !!rows?.lot,
                lines: (o.lines || []).map((l) => ({ id: l.id || null, object: l.object || null, what: l.what || l.name || l.object, kind: l.kind || null, service: l.service || null,
                    qty: l.qty ?? null, price_gold: l.price_gold ?? null, terms: l.terms || 'firm', condition: l.condition || null, said: l.said || null, evidence: ev(l.evidence),
                    rank: l.profile?.rank || null })),
                rows: (rows?.rows || []).map((r) => ({ line: r.line.id, max: r.max })) };
        };
        const offers = [];
        for (const id of partners.filter(id=>seen(s,id))) for (const o of safe(() => E.localOffers(s, id), [])) offers.push(offerOut(o, id));
        const remote = safe(() => E.remoteOffers(s), []).map((o) => offerOut(o));
        return { partners: partners.filter(id=>seen(s,id)).map((id) => ({ id, label: handle(s, id) })), offers, remote };
    }

    /** Atlas: nur bekannte Orte (knownPlace), Elternbaum. Zeitwert nach arrivalFloor: eine vorläufige Engine-Pauschale (15/60 min) OHNE Distanz – weder Reisedauer noch echte Untergrenze. Rollen nach der strengen hint_slot-Regel (nur öffentlich oder dem Spieler bekannt). */
    function atlasView(s) {
        const at = s.scene?.at;
        const ids = Object.keys(s.places || {}).filter((id) => safe(() => E.knownPlace(s, id), false) === true);
        const hist = new Set(s.scene?.history || []);
        return { here: at, places: ids.map((id) => { const p = s.places[id]; return { id, name: safe(() => E.placeName(s, id), id), kind: p.kind || null, sub: p.sub || null,
            parent: p.parent && ids.includes(p.parent) ? p.parent : null, known: p.known || null, visited: hist.has(id) || id === at, here: id === at,
            dungeon: !!p.dungeon?.real, guild: (p.tags || []).includes('guild_hall'), umland: !!p.umland_of,
            base_min: id === at ? 0 : safe(() => E.arrivalFloor(s, content, at, id), null) }; }) };
    }

    /** Beruf nach der strengen Regel von hint_slot.js: nur öffentlich oder Alaric bekannt. peopleModel, panes.js und hud.js
     *  nehmen in .289 den ersten Beruf ohne Sichtbarkeitsprüfung (Prüfbefund zu ENT-144, im aufgezeichneten Material ohne Fall). */
    const knownRole = (s, id) => safe(() => E.truth(s, id, 'occupation').find((f) => (f.visibility || 'public') === 'public' || s.knowledge?.pc?.[f.id])?.o || null, null);

    /** Verborgen (scene.concealed): erscheint weder auf der Bühne noch in der Personenspalte, im Personenbuch als „hier“ oder in
     *  der Kampfvorbereitung. peopleModel/presentModel lesen in .289 scene.present ungefiltert (Prüfbefund N-B56-01;
     *  atmosphere.js und fight_help.js filtern concealed). Volle Deckung ist keine Verborgenheit (siehe combatView). */
    const hiddenHere = (s, id) => (s.scene?.concealed || []).includes(id);

    /** Personenbuch: wen Alaric kennt (geteilte Geschichte, Momente, Absprachen). Nur Spielerwissen, keine Werte. */
    function peopleBook(state) {
        const s=perspective(state);
        return Object.values(s.entities || {}).filter((e) => e.kind === 'npc').map((e) => {
            const moments = safe(() => E.momentsWith(s, e.id), []);
            const h = safe(() => E.sharedHistory(s, e.id, { viewer: 'pc' }), null);
            const text = h && !h.error ? safe(() => E.historyText(s, e.id, h, { form: 'player', name: (x) => E.playerLabel(s, x) }), null) : null;
            if (!(Array.isArray(moments) && moments.length) && !(typeof text === 'string' && text)) return null;
            return { id: e.id, label: handle(s,e.id), role: knownRole(s, e.id), dead: seen(s,e.id) && E.statusOf(s, e.id) === 'dead',
                present: (s.scene?.present || []).includes(e.id) && !hiddenHere(s, e.id), party: !!(s.party?.members?.[e.id] && s.party.members[e.id].mode !== 'left'),
                history: typeof text === 'string' ? text : null,
                moments: (Array.isArray(moments) ? moments : []).slice(-5).map((m) => ({ when: E.formatClock(m.minute).split(' (')[0], text: m.text })),
                agreements: safe(() => E.agreementsWith(s, e.id).open.map((t) => t.text), []) };
        }).filter(Boolean);
    }

    /** Das Gildenbrett, wie es zuletzt gelesen wurde (board.shown), mit Rang, Lohn und Ziel (goalText). */
    function boardView(chat, end, s) {
        let shown = null;
        for (let i = Math.min(end, chat.length) - 1; i >= 0 && !shown; i--) {
            const ev = E.rec(chat[i])?.events || [];
            shown = ev.findLast?.((e) => e.t === 'board.shown')?.d || null;
        }
        if (!shown) return null;
        return { branch: shown.branch, rank: shown.rank, here: !!E.hallOf(s, s.scene?.at),
            listings: (shown.listings || []).map((id) => s.quests[id]).filter(Boolean).map((q) => ({ id: q.id, title: q.title, rank: q.rank || shown.rank, level: q.level ?? null,
                reward: q.payout_gold ?? null, status: q.status, goal: safe(() => E.goalText(s, content, q, { board: true, danger: true }).replace(/^ — /, ''), ''),
                client: q.client || null, task: q.task || q.desired_end_state || null })) };
    }

    /** Alles, was eine Situation an spielerseitigen Daten hat. */
    function situation(chat, end, s = E.foldChat(chat, end).state) {
        s = perspective(s);
        const sit = safe(() => E.atmosphereSituation(s, content, { chat: chat.slice(0, end) }));
        return {
            status: safe(() => E.statusModel(s, content)), sheet: safe(() => E.sheetModel(s, content)), growth: safe(() => E.growthModel(s, content)),
            // wie das HUD (action_composer.js: usable = die use-Optionen aus availableActions), sonst erscheint nie ein Benutzen-Knopf
            inventory: safe(() => E.inventoryModel(s, content, { usable: safe(() => E.availableActions(s, content).actions.filter((a) => a.kind === 'use').map((a) => a.object), []) })), quests: safe(() => E.questsModel(s, content), []), payments: safe(() => E.paymentsModel(s, content), []),
            // presentModel nur für Boden und Merkmale: seine Personenliste ist ungefiltert (siehe hiddenHere)
            present: safe(() => { const p = E.presentModel(s, content) || {}; return { ground: p.ground || [], features: p.features || [] }; }), people: safe(() => E.peopleModel(s, content).filter((p) => !hiddenHere(s, p.id)).map((p) => (p.kind === 'npc' ? { ...p, label: handle(s,p.id), role: knownRole(s, p.id) } : p)), []), travel: safe(() => E.travelOptions(s, content)),
            dungeon: safe(() => E.dungeonMapModel(s, content)), combat: combatView(s), trade: tradeView(s), atlas: atlasView(s), board: boardView(chat, end, s),
            rest: safe(() => E.restPlaceLine(s, content)),
            atmosphere: sit && !sit.error ? { ...sit, music: safe(() => E.musicCategory(sit)), ambient: safe(() => E.ambientCategory(sit)) } : sit,
            mode: s.mode, clock: s.clock?.minute ?? 0,
        };
    }

    /** Ein gebuchter Kampfzug als abspielbare Folge (outcome.recorded). Ohne den Rechenweg (strikes[].steps): Der nennt
     *  DEF/MDEF/ATK der Gegner, die das Produkt nur über #audit zeigt (Schlussprüfung, Befund zum Kampfverlauf). */
    // Die Sicht VOR der Buchung begrenzt den Film. Später Enthüllte erscheinen
    // erst im neuen Stand. Keine fertigen Freitexte, Rohwerte oder Initiativzahlen.
    function outcomeOf(events,before) {
        const o=(events||[]).find(e=>e.t==='outcome.recorded')?.d?.outcome;
        if (o?.kind!=='combat' || !before) return null;
        const s=perspective(before), visible=id=>seen(s,id);
        const ids=['pc',...new Set([...(s.scene?.present || []),...Object.keys(s.encounter?.combatants || {})])].filter(visible);
        const labels=Object.fromEntries(ids.map(id=>[id,handle(s,id)]));
        const order=(o.board?.order||[]).filter(x=>visible(x.id)).map(x=>labels[x.id]);
        const end=events.find(e=>e.t==='encounter.ended')?.d?.summary;
        return {
            started:o.started ? {order:order.join(' › ')} : null,
            board:{labels},
            summary:end ? {reason:end.reason,pc_escaped:end.pc_escaped,defeated:(end.defeated||[]).filter(visible),escaped:(end.escaped||[]).filter(visible)} : null,
            records:(o.records||[]).filter(r=>visible(r.actor) && (!r.target || visible(r.target))).map(r=>({
                round:r.round, actor:r.actor,kind:r.kind,skill:r.actor==='pc'?r.skill:null,
                skill_name:r.skill_name,area_band:r.area_band,cost:r.actor==='pc'?r.cost:null,
                strikes:(r.strikes||[]).filter(x=>visible(x.target)).map(x=>({
                    target:x.target,final:x.final,hp_before:x.hp_before,hp_after:x.hp_after,defeated:!!x.defeated,miss:!!x.miss
                }))
            }))
        };
    }

    /** Chronik: jeder Spielerzug mit Turn-Karte (turnChanges), inkrementell gefaltet (foldChat mit start). */
    function chronicle(chat, end = chat.length) {
        const out = [];
        let prev = { state: E.foldChat(chat, 0).state, index: 0 };
        for (let u = 0; u < end; u++) {
            if (!chat[u].is_user) continue;
            const before = E.foldChat(chat, u, prev).state;
            const stop = Math.min(u + 2, end);
            const after = E.foldChat(chat, stop, { state: before, index: u }).state;
            prev = { state: after, index: stop };
            const tc = safe(() => changes(before, after, E.rec(chat[u]), u+1<end && chat[u + 1] && !chat[u + 1].is_user ? E.rec(chat[u + 1]) : null, content), { items: [] });
            const st = after.entities?.pc?.sheet;
            out.push({ user_index: u, input: chat[u].mes, reply: u+1<end && chat[u + 1] && !chat[u + 1].is_user ? chat[u + 1].mes : null,
                clock: E.formatClock(after.clock?.minute ?? 0).split(' (')[0], minute: after.clock?.minute ?? 0,
                place: after.scene?.at && after.places?.[after.scene.at] ? E.placeName(after, after.scene.at) : null,
                level: st?.level ?? null, changes: tc?.items || [], fight: !!outcomeOf(E.rec(chat[u])?.events,before) });
        }
        return out;
    }

    /**
     * Ein Prototypzug über den echten HUD-Pfad. selection wie das HUD sie baut (z. B. {kind:'attack', skill, target,
     * approach:false} oder {kind:'development.accept', offer}). Gibt die neue Chatkopie (mit Platzhalter-Antwort), die
     * gebuchten Events und die Modellanforderungen zurück. Nichts davon wird irgendwo gespeichert.
     */
    async function runSelection(chat, selection, text, { label = text } = {}) {
        const c = structuredClone(chat);
        const before = E.foldChat(c).state;
        const models = [];
        const llm = async ({ purpose }) => { models.push(purpose); throw new Error(`Prototyp: kein Modellaufruf (${purpose})`); };
        c.push({ name: 'Alaric', mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: `proto-${c.length}`, revision: 1, base_revision: E.actionPrefix(c),
            encounter: before.encounter?.id ?? null, mode: 'hud_roleplay', selection: { id: `sel-${c.length}`, ...selection }, text, label, generated: true } } });
        let error = null;
        try { await E.prepareGenerationAsync(c, content, { type: 'normal', llm }); } catch (e) { error = String(e?.message || e).slice(0, 300); }
        const events = E.rec(c.at(-1))?.events || [];
        c.push({ name: 'Erzähler', mes: '', is_user: false, is_system: false, extra: { avereth_proto_placeholder: true } });
        const after = E.foldChat(c).state;
        return { chat: c, events, models, error, booked: events.length > 0, outcome: outcomeOf(events,before), before, after,
            turn: safe(() => changes(before, after, E.rec(c.at(-2)), null, content), { items: [] }) };
    }

    /** Ein Systembefehl (#rest, #assign, #equip …) wie F2 ihn ohne Erzählung bucht – ebenfalls über prepareGenerationAsync. */
    async function runCommand(chat, text) {
        const c = structuredClone(chat);
        const before = E.foldChat(c).state;
        const models = [];
        const llm = async ({ purpose }) => { models.push(purpose); throw new Error(`Prototyp: kein Modellaufruf (${purpose})`); };
        c.push({ name: 'Alaric', mes: text, is_user: true, is_system: false, extra: {} });
        let error = null, result = null;
        try { result = await E.prepareGenerationAsync(c, content, { type: 'normal', llm }); } catch (e) { error = String(e?.message || e).slice(0, 300); }
        const events = E.rec(c.at(-1))?.events || [];
        // wie der Host: die Systemantwort (Panel) als eigene Nachricht, ohne Modell (extra.avereth_panel)
        const panels = Array.isArray(result?.panels) ? result.panels : [];
        if (panels.length) c.push({ name: 'Avereth', mes: panels.map((p) => '```\n' + p + '\n```').join('\n\n'), is_user: false, is_system: false,
            extra: { type: 'comment', isSmallSys: false, avereth_panel: true, avereth_proto_placeholder: true } });
        const after = E.foldChat(c).state;
        return { chat: c, events, models, error, booked: events.length > 0, before, after, panels,
            turn: safe(() => changes(before, after, E.rec(c[c.length - (panels.length ? 2 : 1)]), null, content), { items: [] }) };
    }

    /** Charaktererstellung über den echten Ablauf (startCampaign → Klasse → zwei Fähigkeiten), ohne Modell. */
    function creationOptions() {
        const s0 = E.fold(E.startCampaign(content, { seed: 7, firstMessage: 'SYSTEM INITIALIZATION COMPLETE' }));
        const rs = E.rulesetOf(s0);
        const card = (id) => { const k = content.skills.get(id); return k ? { id, name: k.name, category: k.category || null, type: k.type_text || null, rank: k.rank || null,
            cost: k.cost || null, band: k.range?.band || null, area: !!k.range?.area || (k.effects || []).some((e) => e.kind === 'area'), effect: k.effect_text || null,
            power: k.attack ? `${k.attack.base} + ${(k.attack.scaling || []).map((x) => `${x.stat}×${x.text}`).join(' + ')} (${k.attack.uses})` : null, tags: k.tags || [] } : { id }; };
        const classes = E.startClasses(content, rs).map((c) => {
            const r1 = E.playerTurn(s0, content, c.name, { msg: 1 });
            return { id: c.id, name: c.name, favored: c.favored, growth: c.growth_text, basic: card(c.basic_attack), pool: E.starterPool(content, c.id, r1.state).map(card),
                kit: E.kitOf(content, c.id, rs).map((i) => ({ id: i, name: content.items.get(i)?.name || i, slot: content.items.get(i)?.slot || null })), _state: r1.state };
        });
        return { stats: content.rules.stats, baseline: s0.entities.pc.sheet.stats, choose: content.start.creation?.choose_skills ?? 2, classes };
    }
    function creationResult(cls, skillIds) {
        const names = skillIds.map((x) => content.skills.get(x)?.name || x);
        const r2 = E.playerTurn(cls._state, content, names.join(' + '), { msg: 3 });
        const sh = r2.state.entities.pc.sheet, dv = E.deriveCharacter(sh, content);
        return { ok: r2.state.mode !== 'creation', stats: sh.stats, hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta, atk: dv.atk ?? null, matk: dv.matk ?? null, def: dv.def ?? null, mdef: dv.mdef ?? null,
            gold: sh.gold, equipment: Object.fromEntries(Object.entries(sh.equipment || {}).map(([k, v]) => [k, content.items.get(v)?.name || v])),
            events: r2.events.map((e) => e.t) };
    }

    function changes(before,after,player,reply) {
        const card=E.turnChanges(perspective(before),perspective(after),player,reply,content);
        return {items:card.items,world:card.world};
    }
    return { changes, tradeDraft, actionText, combatView, checkSelection, tradeView, atlasView, peopleBook, boardView, situation, outcomeOf, chronicle, runSelection, runCommand, creationOptions, creationResult, BANDS };
}
