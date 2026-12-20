// ADAPTER FOR TESTS AND TOOLS ONLY – no engine path (Architektur-Paket 4, Fachplan §13.7.1).
//
// Recorded and scripted extractor answers of the old contract are one JSON object {"scene", "expected", "deltas": […]}.
// The engine reads only JSON Lines now (src/v4/extract.js parseExtraction, the one reader). This converter turns such an
// old answer into the lines of the current contract so that recorded runs (tools/replay/replay.mjs, tools/corpus/run.mjs)
// and scripted test answers (tests/v4/harness.js) can still be played. Every answer it converts is an ADAPTED MOCK: the
// callers mark it so. The originals and the archives are never changed; the conversion runs on the copy handed over.
//
// What it does (old → new):
//   expected[k]            → {"type":"answer","step":k, …} without arrived/at/approach (his ways arrive by default);
//                            arrived false → {"type":"halt","step":k} (Arch-P5: an arrive at a new place, or at a known
//                            stop on the realm road "realm.…", beside it is where he stopped on the way, the old form of a
//                            halt; User16 M18/M28, User17 M16, b17-warrior#62), except where the old answer shows the
//                            step did end: an arrive at a known place id off the road (his goal, a gate, the town he went
//                            out into: the default arrival) or at a new place inside one (101 World: a part of the hunting
//                            area he went to; no batch answer), another step of the answer arrived (the arrive is that
//                            step's, b19-warrior#74), or the step's own "at" is the new place (the find of his search,
//                            b19-warrior#196); an answer without any arrive keeps arrived false a halt (hotfix_721).
//                            Until Arch-P5 any arrive kept the halt out.
//                            Korrekturrunde 1 (K1-04/K1-09): the halt line carries no minutes. The old contract had no
//                            minutes for it, and its arrived false did not tell a stop on the way (b16-rogue-sale#58: he
//                            went upstream and stopped at the island) from a way never begun (b17-rogue#228,
//                            b19-warrior#332: the reply ends before he sets out). The engine therefore books half the way's
//                            flat time and has him on the way, as for any halt without minutes. No minutes are made up from
//                            the prose to improve a historic replay; the current contract tells "0 when he never set out"
//                            (content/deltas.json), so the never-begun way of these records is a historic artifact
//   arrive at {new: …}     → place {known:"here", alaric_here:true};   arrive at a known id → nothing (the default arrival)
//   person.new             → person {ref, name, role, desc, here, …} (+ position {who, band} for its band)
//   person.named           → person {id, name};  enter → person {id, here:true};  leave → gone {who}
//   creature.new           → creature {…, young} without population, life stage or bands (+ position lines for the bands)
//   object.new/.move/.mark → object / object_moved / object {ref, mark}
//   place.reported         → place {known:"told"|"here", alaric_here}; guild.branch → place {function:"guild_hall"}
//   area, scene, seq, cluster, scope, evidence of position/aware/intent/hostile → dropped; a quest claim's depends_on
//   cites the line numbers its steps became
//   an answer object with no line left → {"type":"nothing"} (Arch-P5, GPT-P34-06: the report of nothing is explicit)
import { extractJsonObject } from '../src/v4/json.js';

const PLACE_KINDS = ['realm', 'region', 'wilderness', 'settlement', 'district', 'site', 'interior'];
const drop = (o, keys) => Object.fromEntries(Object.entries(o).filter(([k, v]) => !keys.includes(k) && v !== undefined));

/** Is this text already an answer of the line contract (one object with a "type" per line)? */
export function isJsonLines(text) {
    const lines = String(text ?? '').split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return false;
    return lines.every((l) => { try { const v = JSON.parse(l); return v && typeof v === 'object' && !Array.isArray(v) && typeof v.type === 'string'; } catch { return false; } });
}

/**
 * The old answer (object, or its text) as JSON Lines text of the current contract. A text that holds no old answer object
 * (garbage, an empty answer, lines already) is returned as it is.
 */
export function toJsonLines(old) {
    let value = old;
    if (typeof old === 'string') {
        if (!old.trim() || isJsonLines(old)) return old;
        const parsed = extractJsonObject(old);
        if (!parsed.value || typeof parsed.value !== 'object' || (!('deltas' in parsed.value) && !('expected' in parsed.value))) return old;
        value = parsed.value;
    }
    if (!value || typeof value !== 'object') return typeof old === 'string' ? old : '';
    const out = [];
    const deltas = (Array.isArray(value.deltas) ? value.deltas : []).filter((d) => d && typeof d === 'object')
        .map((d, i) => ({ d, i })).sort((a, b) => (Number(a.d.seq) || 0) - (Number(b.d.seq) || 0) || a.i - b.i).map((x) => x.d);
    const placeLines = new Map();
    // a place reference of the old contract as a ref of the new one: a known id stays; {new: …} becomes a place line
    const placeRef = (ref, known = 'told', extra = {}) => {
        if (typeof ref === 'string') return ref;
        const n = ref && typeof ref === 'object' ? ref.new : null;
        if (typeof n === 'string') return n;
        if (!n || typeof n !== 'object' || typeof n.name !== 'string') return null;
        const parent = n.parent != null ? placeRef(n.parent, known === 'here' ? 'here' : 'told') : null;
        const key = `${n.name}|${parent ?? ''}`;
        if (!placeLines.has(key)) {
            const line = { type: 'place', ref: n.name, name: n.name, kind: PLACE_KINDS.includes(n.kind) ? n.kind : 'site', known, ...(parent ? { parent } : {}), ...extra };
            placeLines.set(key, line);
            out.push(line);
        } else Object.assign(placeLines.get(key), extra);
        return n.name;
    };
    // Arch-P5: only an arrive at a known place id off the realm road (the default arrival there) keeps a step's arrived false
    // from being a halt
    const anyArrive = deltas.some((d) => d.type === 'arrive');
    const offRoad = (id) => typeof id === 'string' && !/^realm\./.test(id);
    const knownArrive = deltas.some((d) => d.type === 'arrive' && (offRoad(d.at) || offRoad(d.at?.new?.parent)));
    const otherArrived = Object.values(value.expected && typeof value.expected === 'object' ? value.expected : {}).some((e) => e?.arrived === true);
    // the line each old step became (its own line, not a place line it brought along): a quest claim's depends_on cites it
    const lineOf = new Map();
    for (const d of deltas) {
        const x = drop(d, ['seq', 'scene', 'depends_on']);
        const start = out.length;
        if (Array.isArray(d.depends_on)) x.depends_on = d.depends_on.map((seq) => lineOf.get(String(seq)) ?? String(seq));
        switch (d.type) {
            case 'arrive':
                if (d.at && typeof d.at === 'object') placeRef(d.at, 'here', { alaric_here: true });
                break;
            case 'area':
                break;
            case 'person.new': {
                // a new place the old delta named for where they are is a place line of its own (told), then the person away there
                const away = d.present === false ? { where: d.at != null ? placeRef(d.at, 'told') : null } : undefined;
                out.push(drop({ type: 'person', ref: d.ref, name: d.name ?? undefined, role: d.role ?? undefined, desc: d.desc ?? undefined,
                    here: d.present !== false, away, armed: d.armed ?? undefined, individual_rank: d.individual_rank ?? undefined, threat: d.threat ?? undefined,
                    relevant: d.relevant ?? undefined, unseen: d.unseen ?? undefined }, []));
                if (d.present !== false && d.band && d.ref) out.push({ type: 'position', who: d.ref, band: d.band });
                break;
            }
            case 'person.named':
                out.push({ type: 'person', id: d.who, name: d.name });
                break;
            case 'enter':
                out.push({ type: 'person', id: d.who, here: true });
                break;
            case 'leave':
                out.push({ type: 'gone', who: d.who });
                break;
            case 'creature.new': {
                out.push(drop({ type: 'creature', life:d.life ?? 'alive', ref: d.ref, species: d.species, count: d.count ?? undefined, desc: d.desc ?? undefined,
                    young: d.life_stage === 'young' ? true : undefined, here: d.present !== false, anchor: d.anchor ?? undefined, threat: d.threat ?? undefined,
                    armed: d.armed ?? undefined, stronger: d.stronger ?? undefined, individual_rank: d.individual_rank ?? undefined, unseen: d.unseen ?? undefined,
                    more: d.more ?? undefined, across: d.across ?? undefined }, []));
                const count = Number.isInteger(d.count) ? d.count : 1;
                if (d.present !== false && d.ref) {
                    if (Array.isArray(d.bands) && d.bands.length === count && count > 1 && new Set(d.bands).size > 1) d.bands.forEach((band, i) => out.push({ type: 'position', who: `${d.ref} ${i + 1}`, band }));
                    else if (d.band || (Array.isArray(d.bands) && d.bands[0])) out.push({ type: 'position', who: d.ref, band: d.band || d.bands[0] });
                }
                break;
            }
            case 'object.new':
                out.push(drop({ ...x, type: 'object' }, []));
                break;
            case 'object.move':
                out.push(drop({ type: 'object_moved', object: typeof d.object === 'string' ? d.object : d.object?.new ?? null, to: d.to, qty: d.qty ?? undefined, said: d.said ?? undefined }, []));
                break;
            case 'object.mark':
                out.push({ type: 'object', ref: d.object, name: String(d.object), mark: d.mark, ...(d.by ? { holder: d.by } : {}) });
                break;
            case 'place.reported': {
                const here = d.alaric_here === true;
                const ref = placeRef(d.place, here ? 'here' : 'told', drop({ ...(here ? { alaric_here: true } : {}), by: d.by ?? undefined, how: d.how ?? undefined, where: d.where ?? undefined, false: d.false ?? undefined }, []));
                if (typeof d.place === 'string' && ref) out.push(drop({ type: 'place', ref, name: ref, known: here ? 'here' : 'told', alaric_here: here || undefined, by: d.by ?? undefined, how: d.how ?? undefined, where: d.where ?? undefined, false: d.false ?? undefined }, []));
                break;
            }
            case 'guild.branch': {
                const ref = placeRef(d.place, 'here', { function: 'guild_hall' });
                if (typeof d.place === 'string' && ref) out.push({ type: 'place', ref, name: ref, known: 'here', function: 'guild_hall' });
                break;
            }
            case 'passage':
                out.push(drop({ ...x, from: d.from == null ? undefined : placeRef(d.from, 'told'), to: typeof d.to === 'string' ? d.to : d.to?.new?.name ?? d.to?.new ?? d.to }, []));
                break;
            case 'dungeon':
                out.push(drop({ ...x, place: d.place == null ? undefined : placeRef(d.place, 'told') }, []));
                break;
            case 'position': case 'aware': case 'intent': case 'hostile':
                out.push(drop(x, ['cluster', 'scope', 'evidence']));
                break;
            default:
                out.push(x);
        }
        const own = out.slice(start).findIndex((l) => l.type !== 'place');
        if (out.length > start && d.seq != null) lineOf.set(String(d.seq), String(start + (own >= 0 ? own : 0) + 1));
    }
    for (const [k, e] of Object.entries(value.expected && typeof value.expected === 'object' && !Array.isArray(value.expected) ? value.expected : {})) {
        if (!e || typeof e !== 'object' || Array.isArray(e)) continue;
        // (with no arrive in the answer at all, arrived false is the halt as until Arch-P5; the exceptions read the arrives)
        if (e.arrived === false && (!anyArrive || (!knownArrive && !otherArrived && !(e.at && typeof e.at === 'object')))) out.push({ type: 'halt', step: Number.isInteger(Number(k)) ? Number(k) : null });
        const rest = drop(e, ['arrived', 'at', 'approach']);
        out.push({ type: 'answer', step: String(k), ...rest });
    }
    // Arch-P5 (GPT-P34-06): an old answer object with no line in it was a report of nothing (the old contract's explicit
    // {"expected": {}, "deltas": []}); the current contract says so in its one line
    if (!out.length) out.push({ type: 'nothing' });
    return out.map((l) => JSON.stringify(l)).join('\n');
}
