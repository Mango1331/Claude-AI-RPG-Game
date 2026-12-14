// Avereth UI/UX-Designforschung Phase 2 – Datenexport für die interaktiven Prototypen.
//
// Liest einen aufgezeichneten Spielverlauf (User30, snapshot_03, auf main archiviert), faltet ihn mit der echten
// Engine (.289) und schreibt NUR spielerseitige Ansichtsmodelle (src/ui/model/*, travel_options, availableActions,
// validateActionSelection, turnChanges) als window.AVERETH_DATA in eine klassische JS-Datei (file:// tauglich).
// Kampf-Was-wäre-wenn: dieselbe Engine (playerTurn) löst alternative Ziel-/Fähigkeitswahlen deterministisch auf;
// diese Ergebnisse sind NICHT gebucht und als solche markiert.
//
// Aufruf:  AVERETH_ENGINE=<pfad>/avereth-engine node export_user30.mjs <chat.jsonl> <ausgabe.js>
// Keine Netzwerkzugriffe, keine Modellaufrufe, keine Schreibzugriffe außer der Ausgabedatei.
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';

const E = process.env.AVERETH_ENGINE;
if (!E) throw new Error('AVERETH_ENGINE fehlt');
const [chatFile, outFile] = process.argv.slice(2);
const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat } = await imp('src/host.js');
const { playerTurn } = await imp('src/engine.js');
const { statusModel } = await imp('src/ui/model/status.js');
const { growthModel } = await imp('src/ui/model/growth.js');
const { sheetModel, inventoryModel, questsModel, presentModel, paymentsModel } = await imp('src/ui/model/panes.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const { dungeonMapModel } = await imp('src/ui/model/dungeon_map.js');
const { combatLine } = await imp('src/ui/model/combat_line.js');
const { restPlaceLine } = await imp('src/ui/model/rest.js');
const { atmosphereSituation } = await imp('src/ui/model/atmosphere.js');
const { musicCategory, ambientCategory } = await imp('src/ui/model/audio_select.js');
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { travelOptions } = await imp('src/v4/travel_options.js');
const { availableActions, validateActionSelection } = await imp('src/action_input.js');
const { skillOf } = await imp('src/content.js');
const { skillCostAmount } = await imp('src/passives.js');
const { targetLabel } = await imp('src/combat.js');
const { playerLabel } = await imp('src/knowledge.js');
const { offerRows, localOffers, tradePartners, tradePartnerOrder } = await imp('src/trade_input.js');
const { sceneHandle } = await imp('src/v4/scene_handles.js');
const { placeName } = await imp('src/v4/domain.js');
const { formatClock } = await imp('src/util.js');
const { knownPlace } = await imp('src/v4/place_book.js');
const { arrivalFloor } = await imp('src/v4/arrival.js');
const { statusOf, truth, momentsWith, sharedHistory, historyText } = await imp('src/knowledge.js');
const { agreementsWith } = await imp('src/context.js');

const content = await loadProductContent();
const raw = fs.readFileSync(chatFile, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const chat = raw.slice(1);
const rec = (i) => chat[i]?.extra?.avereth || null;
const fold = (end) => foldChat(chat, end).state;
const safe = (f, fallback = null) => { try { return f(); } catch (e) { return { error: String(e.message).slice(0, 160), ...(fallback || {}) }; } };

// ---------- Kampf: spielerseitige Sicht wie der Kampf-HUD (src/hud.js combatHud) ----------
const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
function combatView(s) {
    const enc = s.encounter;
    if (!enc) return null;
    const name = (id) => targetLabel(s, id, (x) => playerLabel(s, x));
    const alive = (c) => !c.current.defeated && !c.current.escaped && !c.current.surrendered;
    const pc = enc.combatants.pc;
    const figures = Object.values(enc.combatants).filter((c) => c.id !== 'pc').map((c) => ({
        id: c.id, label: name(c.id), side: c.side, hp: c.current.hp, max: c.fixed.max_hp, band: c.current.band || null,
        cover: c.current.cover && c.current.cover !== 'none' ? c.current.cover : null, out: !alive(c),
        state: c.current.defeated ? 'besiegt' : c.current.escaped ? 'geflohen' : c.current.surrendered ? 'ergeben' : null,
        body: c.fixed.body_plan || null, level: c.fixed.level ?? null, rank: c.fixed.rank ?? null,
    }));
    const skills = Object.entries(pc.fixed.actions || {}).map(([sid, v]) => {
        const sk = skillOf(content, sid, s);
        if (!sk) return null;
        const cost = sk.cost?.amount ? { resource: sk.cost.resource, amount: skillCostAmount(content, sk, v?.prof || 1, pc.fixed.passive?.cost, true) } : null;
        return { id: sid, name: sk.name, kind: sk.attack ? 'attack' : (/Defensive/.test(sk.category || '') ? 'defense' : 'utility'),
            band: sk.range?.band || null, area: (sk.effects || []).some((e) => e.kind === 'area'), cost, prof: v?.prof || 1,
            short: cost && Number(pc.current[cost.resource] ?? 0) < cost.amount ? cost.resource.toUpperCase() : null,
            text: (sk.description || '').slice(0, 220) };
    }).filter(Boolean);
    const order = enc.order.filter((id) => enc.combatants[id] && alive(enc.combatants[id])).map((id) => ({ id, label: id === 'pc' ? 'Alaric' : name(id), current: id === enc.current }));
    const avail = safe(() => availableActions(s, content));
    // Engine-Prüfung jeder Wahl (validateActionSelection): gültig? welche Ziele trifft ein Flächenzauber (preview)?
    const checks = [];
    for (const a of (avail.actions || []).filter((x) => x.skill)) for (const t of (avail.targets || [])) {
        const r = safe(() => validateActionSelection({ kind: 'skill', skill: a.skill, target: t.id, ...(a.area ? { band: t.band } : {}) }, s, content));
        checks.push({ skill: a.skill, target: t.id, ok: !!r?.ok, why: r?.ok ? null : (r?.reason || r?.error || r?.why || null), area: r?.preview?.targets || null });
    }
    return { round: enc.round, current: enc.current, pc: { hp: pc.current.hp, max_hp: pc.fixed.max_hp, mp: pc.current.mp, max_mp: pc.fixed.max_mp, sta: pc.current.sta, max_sta: pc.fixed.max_sta },
        figures, skills, order, actions: avail.actions || [], targets: avail.targets || [], checks, line: safe(() => combatLine(s, name)) };
}

// Ein gebuchter Kampfzug als abspielbare Ereignisfolge (aus outcome.recorded, unverändert)
function outcomeOf(events) {
    const o = (events || []).find((e) => e.t === 'outcome.recorded')?.d?.outcome;
    if (!o || o.kind !== 'combat') return null;
    return {
        started: o.started || null, next: o.next || null, board: o.board || null,
        records: (o.records || []).map((r) => ({ round: r.round, actor: r.actor, kind: r.kind, target: r.target || null, skill: r.skill || null, skill_name: r.skill_name || null,
            cost: r.cost || null, area_band: r.area_band || null, raw_text: r.raw_text || null, from: r.from ?? null, to: r.to ?? null, move: r.move || null,
            strikes: (r.strikes || []).map((x) => ({ target: x.target, final: x.final, hp_before: x.hp_before, hp_after: x.hp_after, defeated: !!x.defeated, absorbed: x.absorbed || 0, miss: !!x.miss, steps: x.steps || [] })),
            note: r.note || null })),
    };
}

// ---------- Handel: offene Angebote, wie das Handelspanel sie wählbar macht ----------
function tradeView(s) {
    const partners = safe(() => tradePartnerOrder(s, tradePartners(s)), []);
    if (!Array.isArray(partners)) return null;
    const ev = (e) => (e?.source_reference ? { message: e.source_reference.message, ranges: e.ranges || [], reason: e.reason || null } : null);
    const out = [];
    for (const id of partners) {
        const offers = safe(() => localOffers(s, id), []);
        for (const o of Array.isArray(offers) ? offers : []) {
            const rows = safe(() => offerRows(s, o));
            out.push({ id: o.id, seller: id, sellerLabel: sceneHandle(s, content, id), bid: !!o.bid, canon: !!o.canon, stock: o.stock || null, status: o.status,
                price_gold: o.price_gold ?? null, terms: o.terms || null, condition: o.condition || null, evidence: ev(o.evidence), lot: !!rows?.lot,
                lines: (o.lines || []).map((l) => ({ id: l.id || null, object: l.object || null, what: l.what || l.name || l.object, kind: l.kind || null, service: l.service || null,
                    qty: l.qty ?? null, price_gold: l.price_gold ?? null, terms: l.terms || 'firm', condition: l.condition || null, said: l.said || null, evidence: ev(l.evidence),
                    rank: l.profile?.rank || null })),
                rows: (rows?.rows || []).map((r) => ({ line: r.line.id, max: r.max })) });
        }
    }
    return { partners: (Array.isArray(partners) ? partners : []).map((id) => ({ id, label: sceneHandle(s, content, id) })), offers: out };
}

// ---------- Atlas: nur bekannte Orte (knownPlace), Elternbaum, Grundzeiten (arrivalFloor ist KEINE ETA) ----------
function atlasView(s) {
    const at = s.scene?.at;
    const ids = Object.keys(s.places || {}).filter((id) => safe(() => knownPlace(s, id)) === true);
    const hist = new Set(s.scene?.history || []);
    return { here: at, places: ids.map((id) => { const p = s.places[id]; return { id, name: safe(() => placeName(s, id)), kind: p.kind || null, sub: p.sub || null,
        parent: p.parent && ids.includes(p.parent) ? p.parent : null, known: p.known || null, visited: hist.has(id) || id === at, here: id === at,
        dungeon: !!p.dungeon?.real, guild: (p.tags || []).includes('guild_hall'), umland: !!p.umland_of,
        base_min: id === at ? 0 : safe(() => arrivalFloor(s, content, at, id)) }; }) };
}

// ---------- Personenbuch: wen Alaric kennt (geteilte Geschichte, Momente, Absprachen) – nur Spielerwissen ----------
function peopleBook(s) {
    return Object.values(s.entities || {}).filter((e) => e.kind === 'npc').map((e) => {
        const h = safe(() => sharedHistory(s, e.id, { viewer: 'pc' }));
        const moments = safe(() => momentsWith(s, e.id), []);
        const text = h && !h.error ? safe(() => historyText(s, e.id, h, { form: 'player', name: (x) => playerLabel(s, x) })) : null;
        if (!(Array.isArray(moments) && moments.length) && !(typeof text === 'string' && text)) return null;
        return { id: e.id, label: safe(() => playerLabel(s, e.id)), role: safe(() => truth(s, e.id, 'occupation')[0]?.o || null), dead: statusOf(s, e.id) === 'dead',
            present: (s.scene?.present || []).includes(e.id), history: typeof text === 'string' ? text : null,
            moments: (Array.isArray(moments) ? moments : []).slice(-4).map((m) => ({ when: formatClock(m.minute).split(' (')[0], text: m.text })),
            agreements: safe(() => agreementsWith(s, e.id).open.map((t) => t.text), []) };
    }).filter(Boolean);
}

function snapshot(end, extra = {}) {
    const s = fold(end);
    const u = [...Array(end).keys()].reverse().find((i) => chat[i].is_user);
    const a = u + 1 < end ? u + 1 : null;
    const before = u != null ? fold(u) : null;
    const sit = safe(() => atmosphereSituation(s, content, { chat: chat.slice(0, end) }));
    return {
        end, user_index: u, reply_index: a,
        input: u != null ? chat[u].mes : null,
        narration: a != null ? chat[a].mes : null,
        status: safe(() => statusModel(s, content)),
        sheet: safe(() => sheetModel(s, content)),
        growth: safe(() => growthModel(s, content)),
        inventory: safe(() => inventoryModel(s, content)),
        quests: safe(() => questsModel(s, content)),
        payments: safe(() => paymentsModel(s, content)),
        present: safe(() => presentModel(s, content)),
        people: safe(() => peopleModel(s, content)),
        travel: safe(() => travelOptions(s, content)),
        dungeon: safe(() => dungeonMapModel(s, content)),
        combat: combatView(s),
        trade: tradeView(s),
        atlas: atlasView(s),
        rest: safe(() => restPlaceLine(s, content)),
        atmosphere: sit && !sit.error ? { ...sit, music: safe(() => musicCategory(sit)), ambient: safe(() => ambientCategory(sit)) } : sit,
        turn: before ? safe(() => turnChanges(before, s, rec(u), a != null ? rec(a) : null, content)) : null,
        outcome: u != null ? outcomeOf(rec(u)?.events) : null,
        ...extra,
    };
}

// ---------- Was-wäre-wenn: alternative Wahlen über dieselbe Engine (nicht gebucht) ----------
function whatIf(end, texts) {
    const s = fold(end);
    const out = {};
    for (const [key, text] of Object.entries(texts)) {
        const r = safe(() => playerTurn(s, content, text, { msg: end }));
        if (r?.error) { out[key] = { text, error: r.error }; continue; }
        out[key] = { text, outcome: outcomeOf(r.events), after: combatView(r.state), clarify: r.command?.panels?.length ? r.command.panels.join('\n').slice(0, 400) : null };
    }
    return out;
}
function combatChoices(end) {
    const s = fold(end);
    const v = combatView(s);
    const texts = {};
    if (!v) return texts;
    for (const sk of v.skills.filter((x) => x.kind === 'attack')) for (const t of v.targets.filter((x) => x.hostile)) {
        texts[`${sk.id}|${t.id}`] = sk.area ? `I try ${sk.name} on the ${t.band} band where ${t.label} stands.` : `I try ${sk.name} on ${t.label}.`;
    }
    return texts;
}

// ---------- Situationen (Indizes im gespeicherten Chat, Ende exklusiv) ----------
const SIT = {
    gilde_brett: { end: 13, title: 'Gildenhalle Alderwatch – Auftragsbrett', mode: 'stadt' },
    gasthaus_angebot: { end: 59, title: 'Gasthaus – Zimmer und Bad (Angebot)', mode: 'handel' },
    rast_gasthaus: { end: 67, title: 'Rast bis zum Morgen', mode: 'rast' },
    dungeon_tor: { end: 79, title: 'Old Crown Catacombs – am Tor', mode: 'dungeon' },
    dungeon_teil3: { end: 89, title: 'Old Crown Catacombs – Teil 3', mode: 'dungeon' },
    dungeon_waechter: { end: 95, title: 'Old Crown Catacombs – Gallery Warden', mode: 'kampf' },
    reise_hollowbrook: { end: 107, title: 'Aufbruch nach Hollowbrook', mode: 'reise' },
    kampf_goblins_vor: { end: 41, title: 'Mühlenfurt – Goblins in Sicht', mode: 'erkundung' },
    kampf_goblins_r2: { end: 43, title: 'Mühlenfurt – Kampf, Runde 2', mode: 'kampf' },
    kampf_goblins_ende: { end: 47, title: 'Mühlenfurt – nach dem Kampf', mode: 'kampf_ende' },
    aufstieg_punkte: { end: 47, title: 'Stufenaufstieg – freie Punkte', mode: 'aufstieg' },
    markt_angebot: { end: 193, title: 'Markt – Monsterteile verkaufen (37 Gold)', mode: 'handel' },
    markt_nachverhandelt: { end: 197, title: 'Markt – nachverhandelt (39 Gold)', mode: 'handel' },
    endstand: { end: chat.length, title: 'Endstand Snapshot 3', mode: 'stadt' },
};
const situations = {};
for (const [k, v] of Object.entries(SIT)) situations[k] = { key: k, title: v.title, mode: v.mode, ...snapshot(v.end) };

// Kampfzüge, wie gebucht (aufeinanderfolgende Kampfnachrichten) – Goblins und Wächter
const fights = {
    goblins: { title: 'Goblins an der Mühlenfurt', turns: [41, 43, 45].map((u) => ({ user_index: u, input: chat[u].mes, narration: chat[u + 1]?.mes || null, before: combatView(fold(u)), outcome: outcomeOf(rec(u)?.events), after: combatView(fold(u + 1)) })) },
    waechter: { title: 'Gallery Warden (Catacombs Ebene 1)', turns: [93, 95].map((u) => ({ user_index: u, input: chat[u].mes, narration: chat[u + 1]?.mes || null, before: combatView(fold(u)), outcome: outcomeOf(rec(u)?.events), after: combatView(fold(u + 1)) })) },
};
// Was-wäre-wenn für Runde 2 der Goblins (alle Fähigkeit×Ziel) und den Wächter (Runde 2)
const whatif = {
    goblins_r2: { end: 43, note: 'Engine-Neuberechnung (playerTurn, Textparser ohne Planer) – NICHT gebucht', results: whatIf(43, combatChoices(43)) },
    waechter_r2: { end: 95, note: 'Engine-Neuberechnung (playerTurn, Textparser ohne Planer) – NICHT gebucht', results: whatIf(95, combatChoices(95)) },
};
// Kontrolle: reproduziert die Neuberechnung den gebuchten Zug?
const reproduce = (u) => { const r = whatIf(u, { rec: chat[u].mes }).rec; const live = outcomeOf(rec(u)?.events); return { user_index: u, input: chat[u].mes, same_strikes: JSON.stringify(r.outcome?.records?.[0]?.strikes) === JSON.stringify(live?.records?.[0]?.strikes), same_all: JSON.stringify(r.outcome?.records) === JSON.stringify(live?.records) }; };
const reproduction = [43, 45, 95].map(reproduce);

// Chronik: jeder Spielerzug mit Turn-Karte (turnChanges), Ort, Uhrzeit, Erzählanfang
const chronicle = [];
for (let u = 0; u < chat.length; u++) {
    if (!chat[u].is_user) continue;
    const before = fold(u), after = fold(Math.min(u + 2, chat.length));
    const tc = safe(() => turnChanges(before, after, rec(u), rec(u + 1), content));
    const st = after.entities?.pc?.sheet;
    chronicle.push({ user_index: u, input: chat[u].mes, excerpt: (chat[u + 1]?.mes || '').split(/(?<=[.!?])\s+/).slice(0, 2).join(' ').slice(0, 320),
        clock: formatClock(after.clock?.minute ?? 0).split(' (')[0], place: after.scene?.at && after.places?.[after.scene.at] ? placeName(after, after.scene.at) : null,
        level: st?.level ?? null, changes: tc?.items || [], fight: !!outcomeOf(rec(u)?.events) });
}

// ---------- Marker-Fixtures (Engine-Testdaten, nicht User30) ----------
const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(E, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const fixtureSnap = (key) => {
    const c = SC[key].chat;
    const s = foldChat(c, c.length).state;
    return { key, source: 'tests/ui/fixtures/scenarios.json.gz', status: safe(() => statusModel(s, content)), growth: safe(() => growthModel(s, content)), people: safe(() => peopleModel(s, content)), sheet: safe(() => sheetModel(s, content)), combat: combatView(s) };
};
const fixtures = { party: fixtureSnap('s09_party'), charakter: fixtureSnap('s10_charakter') };

// ---------- Charaktererstellung: echter Engine-Ablauf (startCampaign → Klasse → zwei Fähigkeiten), jede Kombination ----------
const { startCampaign } = await imp('src/engine.js');
const { fold: foldLog } = await imp('src/state.js');
const { startClasses, starterPool, kitOf, rulesetOf } = await imp('src/content.js');
const { FIRST_MESSAGE } = await imp('tests/helpers.js');
const { deriveCharacter } = await imp('src/derived.js');
const skillCard = (id) => { const k = content.skills.get(id); return k ? { id, name: k.name, category: k.category || null, type: k.type_text || null, rank: k.rank || null,
    cost: k.cost || null, band: k.range?.band || null, area: !!k.range?.area || (k.effects || []).some((e) => e.kind === 'area'), effect: k.effect_text || null,
    power: k.attack ? `${k.attack.base} + ${(k.attack.scaling || []).map((x) => `${x.stat}×${x.text}`).join(' + ')} (${k.attack.uses})` : null, tags: k.tags || [] } : { id }; };
const creation = (() => {
    const s0 = foldLog(startCampaign(content, { seed: 7, firstMessage: FIRST_MESSAGE }));
    const rs = rulesetOf(s0);
    const out = { stats: content.rules.stats, baseline: s0.entities.pc.sheet.stats, choose: content.start.creation?.choose_skills ?? 2, classes: [], results: {} };
    for (const c of startClasses(content, rs)) {
        const r1 = playerTurn(s0, content, c.name, { msg: 1 });
        const pool = starterPool(content, c.id, r1.state);
        out.classes.push({ id: c.id, name: c.name, favored: c.favored, growth: c.growth_text, basic: skillCard(c.basic_attack), pool: pool.map(skillCard),
            kit: kitOf(content, c.id, rs).map((i) => ({ id: i, name: content.items.get(i)?.name || i, slot: content.items.get(i)?.slot || null })) });
        for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) {
            const names = [pool[i], pool[j]].map((x) => content.skills.get(x).name);
            const r2 = playerTurn(r1.state, content, names.join(' + '), { msg: 3 });
            const sh = r2.state.entities.pc.sheet, dv = deriveCharacter(sh, content);
            out.results[`${c.id}|${pool[i]}|${pool[j]}`] = { ok: r2.state.mode !== 'creation', stats: sh.stats, hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta, atk: dv.atk ?? null, matk: dv.matk ?? null, def: dv.def ?? null, mdef: dv.mdef ?? null,
                gold: sh.gold, equipment: Object.fromEntries(Object.entries(sh.equipment || {}).map(([k, v]) => [k, content.items.get(v)?.name || v])) };
        }
    }
    return out;
})();

const data = {
    meta: {
        quelle: 'testrun_10b/user-20261213-083903-288/snapshot_03/originals/chat.jsonl (User30, M0–198)',
        engine: JSON.parse(fs.readFileSync(path.join(E, 'package.json'), 'utf8')).version,
        hinweis: 'Spielerseitige Ansichtsmodelle der Engine. Was-wäre-wenn-Ergebnisse sind Engine-Neuberechnungen, NICHT gebucht. fixtures stammen aus Engine-Testdaten, nicht aus User30.',
        reproduktion: reproduction,
    },
    situations, fights, whatif, chronicle, fixtures, creation, peopleBook: peopleBook(fold(chat.length)),
};
fs.writeFileSync(outFile, `// Automatisch erzeugt von export_user30.mjs – nicht von Hand ändern.\nwindow.AVERETH_DATA = ${JSON.stringify(data)};\n`);
console.log('geschrieben', outFile, (fs.statSync(outFile).size / 1024).toFixed(0), 'KB');
console.log('reproduktion', JSON.stringify(reproduction));
for (const [k, v] of Object.entries(situations)) console.log(k, v.status?.place, '| combat', !!v.combat, '| trade', v.trade?.offers?.length ?? v.trade?.error, '| dungeon', !!(v.dungeon && !v.dungeon.error), '| travel', v.travel?.options?.length ?? v.travel?.error);
for (const [k, v] of Object.entries(whatif)) console.log('whatif', k, Object.keys(v.results).length, Object.values(v.results).filter((r) => r.error).length, 'errors');
