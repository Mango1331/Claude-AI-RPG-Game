// Architekturtransformation, Korrekturrunde 1 (§13.10.4): K1-06 (GPT-P5-05, Claude-Abschlussreview §7) – reservierte
// Questobjekte und gewöhnliche Neuanlage. Originalfall E-questobjekt (Zielkorpus, A0-24042 #46/#48): Alaric steht in Sennas
// alter Köhlerhütte, wo das reservierte Ding seines aktiven Vertrags (Senna's tin coo, anchor a2) gefunden werden kann und
// noch nicht gefunden ist; die letzte Antwort zeigt es als „metal, small, lying on its side“. Er hebt „the small metal object
// lying near the wall“ auf. Geprüft wird die Wiederherstellung §13.6 (src/v4/unlisted.js): Questobjekte entstehen nie über
// unlisted, und ein erkennbar gemeintes Questobjekt wird nicht durch eine gewöhnliche Neuanlage der Engine ersetzt; tatsächlich
// andere Dinge bleiben möglich. Der Zustand ist der ORIGINALE (gefaltet, Goldfassung wie tools/corpus/run.mjs --gold); die
// Plannerfelder (unlisted) sind SYNTHETIC in der Form des geltenden Vertrags, ohne Provider.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { unlistedDecision } from '../../src/v4/unlisted.js';
import { recording } from '../../tools/gold/convert.mjs';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

const content = await loadProductContent();
const DOC = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../corpus/target/originals/A0-24042.json.gz', import.meta.url))));
const CHAT = recording(DOC.chat);
const AT = CHAT.findIndex((m) => m.is_user && /small metal object lying near the wall/.test(m.mes));
const HUT = 'loc.glassmere.sennas_old_kiln_hut';
const COO = 'anchor.q.a_weavers_tin_coo_at_the_kiln_hut.a2';
const RECENT = CHAT[AT - 1].mes;
/** The state before his message at the hut (the original record), and the take of the planner's contract. */
const atTheHut = () => structuredClone(foldChat(CHAT.slice(0, AT)).state);
const take = (name, unlisted = { kind: 'object', name, here: true }) => ({ seq: 2, type: 'take', object: { new: name }, qty: 1, quote: `pick up ${name}`, unlisted });
const made = (r) => (r?.events || []).filter((e) => e.t === 'object.created').map((e) => e.d.object.name);

test('K1-06 Ausgangslage: der Originalzustand – er steht in der Hütte, das reservierte Ding ist noch nicht gefunden, die letzte Antwort zeigt ein kleines Metallding', () => {
    const s = atTheHut();
    assert.equal(s.scene.at, HUT);
    assert.equal(s.anchors[COO].place, HUT);
    assert.deepEqual(s.anchors[COO].bound, {});
    assert.equal(s.objects[s.anchors[COO].reserved], undefined, 'no thing of that identity yet');
    assert.match(RECENT, /metal, small, lying on its side/);
});

test('K1-06 Gegenprobe: der Originalwortlaut („the small metal object near the wall“; die Antwort zeigt nur „metal, small“) wird mit dem geltenden Vertrag nicht angelegt – nicht in der Szene, kein Ersatz (die Ersatzbuchung von A0 kam aus dem alten Plannerbefehl ohne unlisted und der alten Extractorantwort mit zwei Dingen)', () => {
    const r = unlistedDecision(atTheHut(), content, take('small metal object near the wall'), { recent: RECENT });
    assert.deepEqual([r.result.status, r.result.reason, made(r)], ['clarify', 'not in the scene', []]);
});

// the narrator is told the contract's thing that may be found here with its description (guild.js; anchor a2 spec.desc
// "a small engraved tin measuring cup, green with age"): the last reply showing it in those words (SYNTHETIC addition)
const SHOWN = `${RECENT}\n\nNear the wall lay a small engraved tin cup, green with age.`;

test('K1-06 rot→grün: das erkennbar gemeinte Questobjekt in den Worten der Antwort („tin cup“, seine Beschreibung) wird am Fundort nicht als gewöhnliches Ding neu angelegt – seine Aufnahme entscheidet die Geschichte, deren Antwort es mit der reservierten ID bindet', () => {
    for (const name of ['tin cup', 'small engraved tin cup']) {
        const r = unlistedDecision(atTheHut(), content, take(name), { recent: SHOWN });
        // until K1: an ordinary "tin cup" made on the floor of the hut and taken – the replacement of the contract's thing
        assert.equal(r, null, `${name}: no restoration – his TAKE of the new thing goes to the story (commands.js take: "if it is there")`);
    }
});

test('K1-06 rot→grün: das Questobjekt bei seinem eigenen Namen am Fundort wird weder hergestellt noch abgewiesen – die Geschichte entscheidet, ob er es findet', () => {
    for (const name of ["Senna's tin coo", 'tin coo']) {
        // until K1: refused as "not found" – no tin coo within his reach, although he stands where it may be found
        assert.equal(unlistedDecision(atTheHut(), content, take(name), { recent: SHOWN }), null, name);
    }
});

test('K1-06 Gegenprobe: dasselbe Questobjekt an einem anderen Ort – weder Herstellung noch Ersatz (§13.6)', () => {
    const s = atTheHut();
    s.scene.at = s.places[HUT].parent;
    assert.ok(s.scene.at && s.scene.at !== HUT);
    const named = unlistedDecision(s, content, take("Senna's tin coo"), { recent: SHOWN });
    assert.deepEqual([named.result.status, named.result.reason, made(named)], ['refused', 'not found', []]);
    // where it cannot be found, a tin cup of the story is another thing: an ordinary one, as before
    assert.deepEqual(made(unlistedDecision(s, content, take('tin cup'), { recent: SHOWN })), ['tin cup']);
});

test('K1-06 Gegenprobe: ist das Vertragsding schon gefunden (gebunden, in seiner Hand), wird ein gewöhnliches Ding der letzten Antwort wie bisher angelegt und genommen', () => {
    const s = atTheHut();
    const id = s.anchors[COO].reserved;
    s.objects[id] = { id, name: "Senna's tin coo", kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: ['quest.a_weavers_tin_coo_at_the_kiln_hut'] };
    s.anchors[COO].bound = { self: { ref: id } };
    const r = unlistedDecision(s, content, take('tin cup'), { recent: SHOWN });
    assert.deepEqual(made(r), ['tin cup']);
    assert.equal(r.command.object, r.events[0].d.object.id);
});

test('K1-06 Gegenprobe (Rückfrage) und rot→grün (Ding der Antwort): ein tatsächlich anderes Ding am Fundort bleibt frei – was nicht in der Szene ist, bleibt eine Rückfrage; ein Ding der Antwort geht an die Geschichte statt sofort angelegt zu werden (kein Ersatz, keine Ähnlichkeitsprüfung)', () => {
    const absent = unlistedDecision(atTheHut(), content, take('silver ring'), { recent: SHOWN });
    assert.deepEqual([absent.result.status, made(absent)], ['clarify', []]);
    // until K1: an ordinary "debris" made at once; now his TAKE of it stands and the story tells what he gets – the extractor
    // books it as an ordinary thing (anchor:null), the contract's thing only as that very thing
    assert.equal(unlistedDecision(atTheHut(), content, take('debris'), { recent: SHOWN }), null);
});

/** His turn at the hut with the take of the planner, then the reply's answer (SYNTHETIC lines, ADAPTED MOCK). */
function takeAndFind(name, line) {
    const t = playerTurnV4(atTheHut(), content, `I pick up the ${name} by the wall.`, { c: true, msg: AT, recent: SHOWN, commands: [take(name)] });
    const r = replyTurnV4(t.state, content, { scene: null, expected: { 2: { taken: true } }, deltas: [line] },
        { msg: AT + 1, prose: 'He lifted the little tin cup out of the debris: Senna\'s tin coo, green with age.' });
    return { t, r, mine: Object.values(r.state.objects).filter((o) => o.holder?.entity === 'pc' && !o.id.startsWith('obj.slip.') && /cup|coo/i.test(o.name)).map((o) => o.id) };
}

test('K1-06 rot→grün Ende zu Ende: sein TAKE des „tin cup“ am Fundort steht offen; die Antwort, die ihn das Vertragsding finden lässt, bindet es mit der reservierten ID – kein gewöhnliches „tin cup“ in seiner Hand statt seiner; sein TAKE des Dings nimmt es (Antwort SYNTHETIC, ADAPTED MOCK)', () => {
    const reserved = atTheHut().anchors[COO].reserved;
    const { t, r, mine } = takeAndFind('tin cup', { seq: 1, type: 'object.new', name: "Senna's tin coo", kind: 'item', qty: 1, unit: null, holder: 'pc', anchor: reserved });
    assert.deepEqual(t.events.filter((e) => e.t === 'cmd.resolved').map((e) => [e.d.seq, e.d.type, e.d.status]), [[2, 'take', 'authorized']]);
    assert.deepEqual(t.events.filter((e) => e.t === 'object.created'), [], 'nothing made in his turn');
    // found and bound where he is (.282 K2: his TAKE's words do not name it); until K1 an ordinary "tin cup" was made in his
    // hands beside it by the bare confirmation of his TAKE – the replacement of E-questobjekt
    assert.equal(r.state.anchors[COO].bound?.self?.ref, reserved);
    assert.deepEqual(r.state.objects[reserved].holder, { loc: HUT });
    assert.deepEqual(mine, []);
    assert.ok(r.events.every((e) => !(e.t === 'object.created' && e.d.object.source?.how === 'taken')));
    // the next turn: his TAKE of it by its id (the follow-up of E-questobjekt) takes it, and he holds that one thing
    const next = playerTurnV4(r.state, content, "I pick up Senna's tin coo from the floor.", { c: true, msg: AT + 2, commands: [{ seq: 1, type: 'take', object: reserved, qty: 1, quote: "I pick up Senna's tin coo from the floor." }] });
    assert.deepEqual(Object.values(next.state.objects).filter((o) => o.holder?.entity === 'pc' && !o.id.startsWith('obj.slip.') && /cup|coo/i.test(o.name)).map((o) => o.id), [reserved]);
});

test('K1-06 rot→grün (eigener Name, bis K1 als „not found“ abgewiesen) und Gegenprobe (anderes Ding) Ende zu Ende: nennt sein TAKE das Vertragsding, nimmt er es mit der Antwort in die Hand; eine Antwort mit einem anderen gewöhnlichen Ding gibt ihm dieses (Antwort SYNTHETIC, ADAPTED MOCK)', () => {
    const reserved = atTheHut().anchors[COO].reserved;
    const own = takeAndFind("Senna's tin coo", { seq: 1, type: 'object.new', name: "Senna's tin coo", kind: 'item', qty: 1, unit: null, holder: 'pc', anchor: reserved });
    assert.deepEqual(own.mine, [reserved]);
    const other = takeAndFind('tin cup', { seq: 1, type: 'object.new', name: 'tin cup', kind: 'item', qty: 1, unit: null, holder: 'pc', anchor: null });
    assert.equal(other.r.state.anchors[COO].bound?.self, undefined, 'the contract thing stays to be found');
    assert.equal(other.mine.length, 1);
    assert.equal(other.r.state.objects[other.mine[0]].name, 'tin cup');
});
