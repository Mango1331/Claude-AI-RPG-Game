// Forschung D (.276) – Prüfskript für den Offline-Prototyp der Zielbausteine.
// Aufruf:  node pruefe_zielbausteine.mjs <pfad-zu-avereth-engine eines Checkouts von d2a4ba58>
// Nur lesend gegen den Produktcode; keine Provideranfragen; keine Änderung am Checkout.
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { makeBlocks, foldLedger, assess, latchEvents, outcome, acceptConflict, closeVenture } from './zielbausteine.mjs';

const ENGINE = path.resolve(process.argv[2] || process.env.AVERETH_ENGINE || '');
if (!fs.existsSync(path.join(ENGINE, 'src/state.js'))) { console.error('Pfad zu avereth-engine (d2a4ba58) angeben'); process.exit(2); }
const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const pkg = JSON.parse(fs.readFileSync(path.join(ENGINE, 'package.json'), 'utf8'));
const { applyEvent } = await imp('src/state.js');
const guild = await imp('src/v4/guild.js');
const living = await imp('src/v4/living.js');
const knowledge = await imp('src/knowledge.js');
const { resolveCommands } = await imp('src/v4/commands.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const fixture = JSON.parse(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/run13_boards.json'), 'utf8'));
const B = makeBlocks({ guild, living, knowledge });

let pass = 0, fail = 0;
const rows = [];
function check(scenario, what, ok, detail = '') {
    ok ? pass++ : fail++;
    rows.push(`${ok ? 'PASS' : 'FAIL'} | ${scenario} | ${what}${detail ? ` | ${detail}` : ''}`);
}

// ------------------------------------------------------------------------------------------------ Spielverlauf
/** Ein Verlauf: Ausgangszustand plus Züge aus Engine-Events und Prototyp-Ledger-Events (je Zug getrennt). */
class Run {
    constructor() {
        this.base = structuredClone(fixture.states[8]);
        this.base.guild.boards = {};
        this.turns = []; // { events: [], ledger: [] }
        this.ventures = [];
    }
    state() { const s = structuredClone(this.base); for (const t of this.turns) for (const e of t.events) applyEvent(s, e); return s; }
    ledger() { return foldLedger(this.turns.flatMap((t) => t.ledger)); }
    /** Ein Zug: Engine-Events über emit; danach rastet der Prototyp erfüllte vorübergehende Ziele ein. */
    turn(input, fn) {
        const s = this.state();
        const prevMinute = s.clock.minute;
        const events = [];
        const emit = (e) => { events.push(e); applyEvent(s, e); };
        emit({ t: 'turn.begun', d: { turn: s.turn + 1, input } });
        fn?.(s, emit);
        const ledgerBefore = this.ledger();
        const ledger = this.ventures.filter((v) => v.active).flatMap((v) => latchEvents(B, s, content, v, ledgerBefore, { prevMinute }));
        this.turns.push({ events, ledger });
        return s;
    }
    revise() { this.turns.pop(); }
    assess(v) { return assess(B, this.state(), content, v, this.ledger()); }
    outcome(v) { return outcome(this.assess(v), v); }
    close(v, opts) {
        const s = this.state();
        const r = closeVenture(B, s, content, v, this.ledger(), opts);
        if (r.ok) { this.turns.push({ events: [], ledger: r.events }); v.active = false; }
        return r;
    }
}
const realm = 'realm.caelreth';
const place = (id, name, parent = realm) => ({ t: 'place.created', d: { place: { id, name, kind: 'site', parent, realm, tags: [], by: 'story', created: { turn: 0, minute: 0 } } } });
const npc = (id, name, at) => ({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, descriptors: [name.toLowerCase()], status: 'alive', at, location: at } } });
const go = (at) => ({ t: 'scene.moved', d: { at, reset_present: true, track_history: true } });
const enter = (id) => ({ t: 'scene.entered', d: { id } });
const minutes = (n) => ({ t: 'time.advanced', d: { minutes: n } });
const kill = (s, id) => knowledge.setFactEvents(s, { s: id, p: 'status', o: 'dead', source: { kind: 'engine' } });
const venture = (v) => ({ active: true, source: { branch: 'loc.glassmere' }, ...v });

// ------------------------------------------------------------------------------------------------ S1 Jagd
{
    const S = 'S1 Jagd = Enginezählung';
    const s = structuredClone(fixture.states[8]); s.guild.boards = {};
    for (const p of Object.values(s.places)) delete p.dungeon;
    const need = { branch: 'loc.glassmere', rank: 'Novice', day: 1, have: [], missing: 5, c: true, profile: 'count_hunt_clear' };
    const listings = Array.from({ length: 5 }, (_, i) => ({ title: `Pasture wolf ${i}`, client: 'farmer', rank: 'Novice', level: 1, qtype: 'minor', payout_cp: 30,
        task: 'x', desired_end_state: 'x', proof: [], objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `West pasture ${i}` }] }));
    const parsed = guild.parseBoard(JSON.stringify({ listings }), content, need, s);
    const emit = (e) => applyEvent(s, e);
    const q = s.quests[guild.bookBoard(s, content, need, parsed.listings, emit)[0]];
    resolveCommands(s, content, [{ seq: 1, type: 'quest.accept', quest: q.id }], emit, { c: true });
    const since = q.history.find((h) => h.status === 'active').turn;
    const v = venture({ id: 'proto.hunt', since, objectives: [{ id: 'o1', block: 'defeat', kind: 'wolf', qty: 1, where: 'West pasture 0', count_rule: 'killed' }] });
    const blockNow = () => B.defeat.evaluate(s, v, v.objectives[0], content).met;
    check(S, 'vor dem Sieg: Engine und Baustein nicht erfüllt', !guild.contractReady(s, content, q, { c: true }).ok && !blockNow());
    emit({ t: 'entity.created', d: { entity: { id: 'mon.proto_wolf', kind: 'creature', species: 'wolf', anchor: 'wolf', name: 'Wolf', at: 'loc.glassmere' } } });
    for (const e of kill(s, 'mon.proto_wolf')) emit(e);
    check(S, 'nach dem Sieg: Engine READY und Baustein erfüllt (gleiche Semantik)', guild.contractReady(s, content, q, { c: true }).ok && blockNow());
    // Eine Erzählbehauptung allein (quest.ready ohne Tod) ändert die feste Zählung nicht (vorhandene Regel)
    const s2 = structuredClone(s); s2.entities['mon.proto_wolf'] = { ...s2.entities['mon.proto_wolf'] };
    const pseudoAlive = structuredClone(s); for (const f of Object.values(pseudoAlive.facts)) if (f.s === 'mon.proto_wolf') f.until = { turn: s.turn, minute: s.clock.minute };
    check(S, 'ohne gebuchten Tod zählt keine Behauptung', !B.defeat.evaluate(pseudoAlive, v, v.objectives[0], content).met);
}

// ------------------------------------------------------------------------------------------------ S2 Rettung
function rescueRun() {
    const r = new Run();
    const v = venture({ id: 'proto.rescue', since: 0, objectives: [
        { id: 'o1', block: 'find', person: 'npc.proto_surveyor' },
        { id: 'o2', block: 'bring_safe', person: 'npc.proto_surveyor', place: 'loc.glassmere' }],
        tiers: { full: [['o2']], partial: [{ name: 'gefunden', needs: ['o1'] }] },
        reward: { full: { cp: 120, deeds: ['rescue:npc.proto_surveyor'], xp_per_deed: 300 }, partial: { gefunden: { cp: 40, deeds: ['found:npc.proto_surveyor'], xp_per_deed: 100 } }, xp_per_deed: 0 } });
    r.ventures.push(v);
    r.turn('setup', (s, emit) => { emit(place('proto.old_quarry', 'Old quarry')); emit(npc('npc.proto_surveyor', 'Surveyor', 'proto.old_quarry')); });
    v.since = r.state().turn;
    r.turn('I head out to the old quarry.', (s, emit) => { emit(go('proto.old_quarry')); emit(enter('npc.proto_surveyor')); });
    return { r, v };
}
{
    const S = 'S2 Rettung';
    let { r, v } = rescueRun();
    check(S, 'Antreffen rastet o1 ein', r.assess(v).find((x) => x.id === 'o1').latched === true);
    check(S, 'Ergebnis offen, Teilstufe verfügbar', r.outcome(v).result === 'open' && r.outcome(v).partial_available === 'gefunden');
    // A: sie kommt freiwillig mit
    r.turn('We walk back to Glassmere together.', (s, emit) => { emit(go('loc.glassmere')); emit(enter('npc.proto_surveyor')); });
    const a = r.close(v);
    check(S, 'A gemeinsam zurück: voll, 120 cp, eine Tat', a.ok && a.result === 'full' && a.pay === 120 && a.xp === 300);
    // B: NPC-Autonomie – sie bleibt; Alaric kehrt allein zurück
    ({ r, v } = rescueRun());
    r.turn('She refuses to leave her claim. I go back alone.', (s, emit) => { emit(go('loc.glassmere')); });
    check(S, 'B sie bleibt: kein Erfolg erfunden, weiter offen', r.outcome(v).result === 'open' && !r.close(v).ok);
    const b = r.close(v, { accept_partial: true });
    check(S, 'B freiwilliger Abschluss mit Teilergebnis „gefunden“', b.ok && b.result === 'partial' && b.pay === 40, JSON.stringify({ result: b.result, pay: b.pay }));
    // C: sie stirbt nach dem Fund
    ({ r, v } = rescueRun());
    r.turn('The rockslide.', (s, emit) => { for (const e of kill(s, 'npc.proto_surveyor')) emit(e); });
    const c = r.outcome(v);
    check(S, 'C Tod nach dem Fund: volles Ziel unmöglich, Teilstufe bleibt', c.result === 'partial' && c.tier === 'gefunden');
    // D: Behauptung ohne Weltlage
    ({ r, v } = rescueRun());
    r.turn('narrator: "she is safe in Glassmere now" (keine Events)', () => {});
    check(S, 'D erzählte Rettung ohne Zustand bucht nichts', r.assess(v).find((x) => x.id === 'o2').met === false);
}

// ------------------------------------------------------------------------------------------------ S3 Aufklärung
{
    const S = 'S3 Aufklärung';
    const r = new Run();
    const v = venture({ id: 'proto.scout', since: 0, objectives: [
        { id: 'o1', block: 'reach', place: 'proto.mine' },
        { id: 'o2', block: 'learn', s: 'proto.mine', p: 'condition' }],
        tiers: { full: [['o1', 'o2']], partial: [{ name: 'erreicht', needs: ['o1'] }] },
        reward: { full: { cp: 90, deeds: ['explored:proto.mine'], xp_per_deed: 200 }, partial: { erreicht: { cp: 20, deeds: [], xp_per_deed: 0 } } } });
    r.ventures.push(v);
    r.turn('rumour at the inn', (s, emit) => {
        emit(place('proto.mine', 'Collapsed mine'));
        emit({ t: 'claim.created', d: { claim: { id: 'c.proto.mine', s: 'proto.mine', p: 'condition', o: 'haunted', truth: 'unknown', source: { kind: 'rumor' } } } });
        emit({ t: 'knowledge.gained', d: { who: 'pc', about: 'c.proto.mine', stance: 'believes', source: 'rumor', turn: s.turn, minute: s.clock.minute } });
    });
    v.since = r.state().turn;
    check(S, 'ein Gerücht (claim) ist keine Erkenntnis', r.assess(v).find((x) => x.id === 'o2').met === false);
    r.turn('I go to the mine and look inside.', (s, emit) => {
        emit(go('proto.mine'));
        for (const e of knowledge.setFactEvents(s, { s: 'proto.mine', p: 'condition', o: 'flooded below the second gallery', source: { kind: 'story' } })) emit(e);
        const f = knowledge.truth(s, 'proto.mine', 'condition')[0];
        emit({ t: 'knowledge.gained', d: { who: 'pc', about: f.id, stance: 'knows', source: 'witnessed', turn: s.turn, minute: s.clock.minute } });
    });
    check(S, 'Ankunft und eigene Beobachtung: voll erfüllt', r.outcome(v).result === 'full');
    // Bericht: die Abgabe ist die Mitteilung; der Empfänger erwirbt Wissen erst durch diesen belegten Vorgang
    r.turn('I report to the clerk.', (s, emit) => {
        emit(go('loc.glassmere.guild_hall')); emit(enter('npc.clerk_glassmere'));
        const f = knowledge.truth(s, 'proto.mine', 'condition')[0];
        emit({ t: 'knowledge.gained', d: { who: 'npc.clerk_glassmere', about: f.id, stance: 'knows', source: 'told:pc', turn: s.turn, minute: s.clock.minute } });
    });
    const s = r.state();
    check(S, 'Bericht nutzt vorhandenes knowledge.gained (told:pc), kein Beweisgegenstand', knowledge.knows(s, 'npc.clerk_glassmere', knowledge.truth(s, 'proto.mine', 'condition')[0].id));
    check(S, 'Abschluss voll', r.close(v).result === 'full');
}

// ------------------------------------------------------------------------------------------------ S4 Überlappung
{
    const S = 'S4 Überlappung und Doppelgutschrift';
    const rescue = (id) => ({ id, objectives: [{ id: 'o1', block: 'bring_safe', person: 'npc.x', place: 'loc.glassmere' }] });
    const c1 = acceptConflict(B, [rescue('a')], rescue('b'));
    check(S, 'zweite Rettung derselben Person wird bei Annahme abgelehnt', c1?.conflict === 'a' && c1.keys[0] === 'person:npc.x');
    const hunt = (id) => ({ id, objectives: [{ id: 'o1', block: 'defeat', population: 'loc.x.den', kind: 'wolf', qty: 3 }] });
    check(S, 'zweite gezählte Jagd auf dieselbe Population abgelehnt (wie huntConflict)', acceptConflict(B, [hunt('a')], hunt('b'))?.keys[0] === 'defeat:loc.x.den');
    const scout = (id) => ({ id, objectives: [{ id: 'o1', block: 'reach', place: 'proto.mine' }] });
    check(S, 'zwei Erkundungen desselben Ortes sind erlaubt (nicht exklusiv)', acceptConflict(B, [scout('a')], scout('b')) === null);
    // Zwei Auftraggeber zahlen je für ihre Auskunft; die Tat wird nur einmal als Leistung gewürdigt
    const r = new Run();
    const mk = (id, cp) => venture({ id, since: 0, objectives: [{ id: 'o1', block: 'reach', place: 'proto.mine' }], tiers: { full: [['o1']] },
        reward: { full: { cp, deeds: ['explored:proto.mine'], xp_per_deed: 200 } } });
    const A = mk('proto.map_a', 50), Bv = mk('proto.map_b', 70);
    r.ventures.push(A, Bv);
    r.turn('setup', (s, emit) => emit(place('proto.mine', 'Collapsed mine')));
    r.turn('I go there.', (s, emit) => emit(go('proto.mine')));
    const ra = r.close(A), rb = r.close(Bv);
    check(S, 'beide Vorhaben zahlen, Tat-XP nur beim ersten', ra.pay === 50 && rb.pay === 70 && ra.xp === 200 && rb.xp === 0);
    check(S, 'erneuter Abschluss desselben Vorhabens unmöglich', r.close(A).ok === false);
}

// ------------------------------------------------------------------------------------------------ S5 Revision
{
    const S = 'S5 Revision (Swipe/Regenerate)';
    const { r, v } = rescueRun();
    r.turn('We walk back together.', (s, emit) => { emit(go('loc.glassmere')); emit(enter('npc.proto_surveyor')); });
    check(S, 'vor der Revision: o2 eingerastet', r.assess(v).find((x) => x.id === 'o2').latched === true);
    r.revise();
    check(S, 'nach Verwerfen des Zuges: o2 nicht mehr eingerastet', r.assess(v).find((x) => x.id === 'o2').met === false);
    r.turn('Alternative: I return alone.', (s, emit) => emit(go('loc.glassmere')));
    check(S, 'alternative Fortsetzung: kein Rest des verworfenen Erfolgs', r.outcome(v).result === 'open');
    // Determinismus: Neu-Falten aller Events = schrittweiser Zustand
    const inc = structuredClone(r.base); for (const t of r.turns) for (const e of JSON.parse(JSON.stringify(t.events))) applyEvent(inc, e);
    check(S, 'Neu-Falten aus serialisierten Events ist identisch', JSON.stringify(inc) === JSON.stringify(r.state()));
}

// ------------------------------------------------------------------------------------------------ S6 Bergung
{
    const S = 'S6 Bergung ohne Trophäe';
    const r = new Run();
    const v = venture({ id: 'proto.seal', since: 0, objectives: [{ id: 'o1', block: 'recover', object: 'obj.proto.seal' }], tiers: { full: [['o1']] },
        reward: { full: { cp: 80, deeds: ['recovered:obj.proto.seal'], xp_per_deed: 150 } } });
    r.ventures.push(v);
    const obj = (id, holder) => ({ t: 'object.created', d: { object: { id, name: 'Survey seal', kind: 'item', stack: false, qty: 1, unit: null, holder, source: { how: 'story' } } } });
    r.turn('setup', (s, emit) => { emit(place('proto.old_quarry', 'Old quarry')); emit(obj('obj.proto.seal', { loc: 'proto.old_quarry' })); emit(obj('obj.proto.seal_copy', { entity: 'pc' })); });
    check(S, 'gleichnamige Kopie in der Hand zählt nicht (Identität statt Name)', r.assess(v)[0].met === false);
    r.turn('I pick up the seal.', (s, emit) => { emit(go('proto.old_quarry')); emit({ t: 'object.moved', d: { id: 'obj.proto.seal', to: { entity: 'pc' } } }); });
    check(S, 'echtes Siegel in der Hand: erfüllt', r.assess(v)[0].met === true);
    r.turn('I give the seal to a stranger.', (s, emit) => emit({ t: 'object.moved', d: { id: 'obj.proto.seal', to: { entity: 'npc.clerk_glassmere' } } }));
    check(S, 'nach Weggabe nicht mehr erfüllt (kein Einrasten bei Besitz)', r.assess(v)[0].met === false);
    r.turn('It is burnt.', (s, emit) => emit({ t: 'object.consumed', d: { id: 'obj.proto.seal', by: 'fire' } }));
    check(S, 'vernichtet: unmöglich, Ergebnis gescheitert', r.outcome(v).result === 'failed');
}

// ------------------------------------------------------------------------------------------------ S7 Schutz
function guardRun(block = 'outlast') {
    const r = new Run();
    // Frist vor dem ersten Zug festlegen (vier Stunden nach Spielbeginn des Verlaufs), damit kein Zug sie vorzeitig liest
    const until = r.base.clock.minute + 240;
    const v = venture({ id: 'proto.guard', since: 0, objectives: [{ id: 'o1', block, protect: ['npc.proto_miller'], place: 'proto.mill', until }],
        tiers: { full: [['o1']] }, reward: { full: { cp: 60, deeds: ['guarded:proto.mill'], xp_per_deed: 120 } } });
    r.ventures.push(v);
    r.turn('setup', (s, emit) => { emit(place('proto.mill', 'River mill')); emit(npc('npc.proto_miller', 'Miller', 'proto.mill')); emit(go('proto.mill')); emit(enter('npc.proto_miller')); });
    return { r, v };
}
{
    const S = 'S7 Schutz bis zur Frist';
    let { r, v } = guardRun();
    r.turn('I keep watch through the night.', (s, emit) => emit(minutes(300)));
    check(S, 'anwesend über die Frist: erfüllt', r.outcome(v).result === 'full');
    ({ r, v } = guardRun());
    r.turn('I leave for the town.', (s, emit) => { emit(go('loc.glassmere')); emit(minutes(300)); });
    r.turn('I come back next morning.', (s, emit) => { emit(go('proto.mill')); emit(minutes(30)); });
    const late = r.outcome(v).result;
    // Befund: eine reine Zustandsprüfung (Uhr >= Frist und Alaric am Ort) würde die späte Rückkehr gutschreiben.
    check(S, 'BEFUND naive Fristprüfung schreibt späte Rückkehr gut (Grund für Zugkontext)', late === 'full', `Ergebnis ${late}`);
    // Korrektur: derselbe Verlauf mit outlast_window (Fristüberschreitung im Zug, Uhr zu Zugbeginn)
    const windowRun = (leave) => {
        const g = guardRun('outlast_window');
        if (leave) { g.r.turn('I leave.', (s, emit) => { emit(go('loc.glassmere')); emit(minutes(300)); }); g.r.turn('Back next morning.', (s, emit) => { emit(go('proto.mill')); emit(minutes(30)); }); }
        else g.r.turn('I keep watch through the night.', (s, emit) => emit(minutes(300)));
        return g.r.outcome(g.v).result;
    };
    check(S, 'Zugkontext: Wache über die Frist erfüllt', windowRun(false) === 'full');
    check(S, 'Zugkontext: späte Rückkehr verfallen statt gutgeschrieben', windowRun(true) === 'failed');
}

// ------------------------------------------------------------------------------------------------ S8 persönliches Ziel
{
    const S = 'S8 Persönliches Ziel (Stufe 3)';
    const r = new Run();
    const v = venture({ id: 'proto.personal', since: 0, giver: null, objectives: [{ id: 'o1', block: 'learn', s: 'npc.proto_teacher', p: 'fate' }],
        tiers: { full: [['o1']] }, reward: { full: { cp: 0, deeds: ['learned:npc.proto_teacher:fate'], xp_per_deed: 0 } } });
    r.ventures.push(v);
    r.turn('I resolve to find out what became of my old teacher.', () => {});
    check(S, 'ohne Auftraggeber, Geld oder Abgabe offen', r.outcome(v).result === 'open');
    r.turn('The hermit tells me; I find her grave.', (s, emit) => {
        for (const e of knowledge.setFactEvents(s, { s: 'npc.proto_teacher', p: 'fate', o: 'died defending the ford', source: { kind: 'story' } })) emit(e);
        const f = knowledge.truth(s, 'npc.proto_teacher', 'fate')[0];
        emit({ t: 'knowledge.gained', d: { who: 'pc', about: f.id, stance: 'knows', source: 'witnessed', turn: s.turn, minute: s.clock.minute } });
    });
    const res = r.close(v);
    check(S, 'Erkenntnis selbst ist der Erfolg; keine Zahlung, keine Pflichtabgabe', res.ok && res.pay === 0);
}

// ------------------------------------------------------------------------------------------------ S9 Alpha und Rudel
{
    const S = 'S9 Alpha parallel zur Rudeljagd';
    const r = new Run();
    const pop = 'proto.wolf_den';
    const cull = venture({ id: 'proto.cull', since: 0, objectives: [{ id: 'o1', block: 'defeat', population: pop, kind: 'wolf', qty: 2, count_rule: 'killed' }],
        tiers: { full: [['o1']] }, reward: { full: { cp: 60, deeds: [], xp_per_deed: 0 } } });
    const alpha = venture({ id: 'proto.alpha', since: 0, objectives: [{ id: 'o1', block: 'defeat_individual', entity: 'mon.proto_alpha' }],
        tiers: { full: [['o1']] }, reward: { full: { cp: 90, deeds: ['slain:mon.proto_alpha'], xp_per_deed: 150 } } });
    check(S, 'Einzelziel und Populationsjagd kollidieren nicht bei Annahme', acceptConflict(B, [cull], alpha) === null);
    const wolf = (id, extra = {}) => ({ t: 'entity.created', d: { entity: { id, kind: 'creature', species: 'wolf', anchor: 'wolf', name: 'Wolf', population_at: pop, at: pop, profile: { level: 2 }, ...extra } } });
    r.turn('setup', (s, emit) => {
        emit({ t: 'place.created', d: { place: { id: pop, name: 'Wolf den', kind: 'site', parent: realm, realm, tags: [], by: 'guild', created: { turn: 0, minute: 0 }, population: { anchor: 'wolf', species: 'wolf', levels: [1, 4] } } } });
        emit(wolf('mon.proto_alpha', { name: 'Greymane' })); emit(wolf('mon.proto_w1')); emit(wolf('mon.proto_w2'));
    });
    cull.since = alpha.since = r.state().turn;
    r.ventures.push(cull, alpha);
    const ctx = () => ({ ventures: r.ventures });
    r.turn('I kill the alpha and one wolf.', (s, emit) => { emit(go(pop)); for (const id of ['mon.proto_alpha', 'mon.proto_w1']) for (const e of kill(s, id)) emit(e); });
    const res = (v) => assess(B, r.state(), content, v, r.ledger(), ctx())[0];
    check(S, 'Alpha zählt für den Alphavertrag', res(alpha).met === true);
    check(S, 'derselbe Kill zählt nicht zusätzlich für die Rudeljagd (1/2)', res(cull).met === false && /1\/2/.test(res(cull).evidence), res(cull).evidence);
    alpha.ended = r.state().turn + 1; // Alphavertrag wird später aufgegeben
    r.turn('I give up the alpha contract.', () => {});
    check(S, 'späterer Abbruch verteilt den Kill nicht neu', res(cull).met === false);
    r.turn('I kill another wolf.', (s, emit) => { for (const e of kill(s, 'mon.proto_w2')) emit(e); });
    check(S, 'zweiter gewöhnlicher Wolf erfüllt die Rudeljagd (2/2)', res(cull).met === true, res(cull).evidence);
}

// ------------------------------------------------------------------------------------------------ Ausgabe
const out = [`Forschung D – Zielbausteine gegen ${pkg.version} (${ENGINE})`, `${pass} PASS, ${fail} FAIL`, '', ...rows].join('\n');
console.log(out);
process.exitCode = fail ? 1 : 0;
