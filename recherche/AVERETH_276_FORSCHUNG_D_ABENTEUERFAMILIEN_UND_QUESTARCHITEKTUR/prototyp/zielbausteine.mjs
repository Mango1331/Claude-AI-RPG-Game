// Forschung D (.276) – isolierter Offline-Prototyp: allgemeine Zielbausteine über dem gefalteten Enginezustand.
//
// KEIN Produktcode. Der Prototyp liest ausschließlich den Zustand, den der unveränderte .276-Fold aus Events erzeugt
// (state.js applyEvent / fold), und verwendet vorhandene Enginefunktionen (defeatTally, clearDone, truth, knows).
// Er schreibt eigene Prototyp-Events in ein getrenntes Ledger (objective.met, deed.credited), um zu prüfen, ob eine
// spätere Produktumsetzung mit wenigen allgemeinen Bausteinen, ohne Questskript und ohne zweite Zustandsbank auskäme.
//
// Grundregeln, die hier geprüft werden:
//  1. Ein Baustein ist eine reine Funktion (Zustand, Vorhaben, Ziel) -> {met, impossible, evidence}. Keine Erzählung,
//     kein Extractor-Claim und kein Questtext entscheiden über met.
//  2. Vorübergehende Lagen (Ankunft, gemeinsame Anwesenheit, Zeitpunkt) werden einmal als objective.met eingerastet,
//     dauerhafte Weltlagen (Tod, Besitz, Wissen, Ebenenräumung) werden bei jeder Prüfung neu gelesen.
//  3. Exklusive Zielschlüssel (Population, Person, Gegenstand, Dungeonebene) dürfen nicht in zwei aktiven Vorhaben
//     derselben Person stehen. Überlappende nichtexklusive Ziele (Ort erreichen, Wissen) sind eine bewusste Ausnahme.
//  4. Dieselbe Tat (deed key) wird höchstens einmal als Leistung gutgeschrieben, wie career.seen im Tatenbuch.
//  5. Revision: Alles ist aus Events ableitbar; ein verworfener Zug verschwindet mit seinen Events.

/** @param {object} E  die vom Prüfskript geladenen Enginemodule: { guild, living, knowledge } */
export function makeBlocks(E) {
    const statusOf = (s, id) => E.knowledge.truth(s, id, 'status')[0]?.o || s.entities[id]?.status || 'exists';
    const alive = (s, id) => !!s.entities[id] && !['dead', 'destroyed'].includes(statusOf(s, id));
    const under = (s, at, target) => {
        const seen = new Set();
        while (at && !seen.has(at)) { if (at === target) return true; seen.add(at); at = s.places[at]?.parent; }
        return false;
    };
    const pcAt = (s, place) => under(s, s.scene.at, place);
    const together = (s, id) => s.scene.present.includes('pc') && s.scene.present.includes(id);

    return {
        // Jagd/Kampf: exakt die vorhandene Enginezählung (guild.js defeatTally) über eine Pseudovertragsform.
        defeat: {
            latch: false, exclusive: (o) => [`defeat:${o.population || o.kind}`],
            evaluate(s, v, o, content, ctx = null) {
                const pseudo = { objectives: [{ verb: 'DEFEAT', what: o.kind, qty: o.qty, unit: null, where: o.where || null }],
                    history: [{ status: 'active', turn: v.since }], source: v.source || {}, ...(o.population ? { hunt: { at: o.population, age: o.age || 'adult' } } : {}),
                    ...(o.count_rule ? { count_rule: o.count_rule } : {}) };
                const t = E.guild.defeatTally(s, content, pseudo)[0];
                // Spezifisch vor allgemein (Idee 04 §7e, 30.10.2026): ein Individuum, das zum Todeszeitpunkt Ziel eines eigenen
                // aktiven Einzelauftrags war, gehört nicht zur Zählmenge der Populationsjagd. Entschieden wird nur nach
                // Annahme- und Todeszug, also replay-stabil; ein späterer Abbruch verteilt den Kill nicht neu.
                const deathTurn = (id) => E.knowledge.truth(s, id, 'status').find((f) => f.o === 'dead')?.since?.turn;
                const claimed = (ctx?.ventures || []).filter((w) => w.id !== v.id).flatMap((w) => w.objectives.filter((x) => x.block === 'defeat_individual')
                    .filter((x) => { const d = deathTurn(x.entity); return d !== undefined && d >= v.since && w.since <= d && (w.ended === undefined || w.ended >= d)
                        && s.entities[x.entity]?.population_at === o.population; }).map((x) => x.entity));
                const done = t.done - new Set(claimed).size;
                return { met: done >= t.qty, evidence: `${done}/${t.qty} (Enginezählung${claimed.length ? `, ohne Einzelziel ${claimed.join(', ')}` : ''})` };
            },
        },
        // Einzelziel (z. B. Rudelalpha): genau dieses Individuum ist nach der Annahme gestorben.
        defeat_individual: {
            latch: false, exclusive: (o) => [`entity:${o.entity}`],
            evaluate(s, v, o) {
                const f = E.knowledge.truth(s, o.entity, 'status').find((x) => x.o === 'dead');
                return { met: !!f && (f.since?.turn ?? 0) >= v.since, evidence: f ? `tot seit Zug ${f.since?.turn}` : 'lebt' };
            },
        },
        // Dungeonräumung: vorhandene Ebenenräumung mit Gutschrift (living.js clearDone).
        cleared: {
            latch: false, exclusive: (o) => [`clear:${o.dungeon}:${o.floor}`],
            evaluate(s, v, o) {
                const r = E.living.clearDone(s, { kind: 'guild_contract', clear: { dungeon: o.dungeon, floor: o.floor }, history: [{ status: 'active', turn: v.since }] });
                return { met: !!r?.ok, evidence: r?.text || 'keine Ebene' };
            },
        },
        // Erkundung: Alaric hat den Ort tatsächlich erreicht (eingerastet; die bloße Meldung eines Ortes genügt nicht).
        reach: {
            latch: true, exclusive: () => [],
            evaluate(s, v, o) { return { met: pcAt(s, o.place), evidence: `Alaric bei ${s.scene.at}` }; },
        },
        // Aufklärung: Alaric kennt eine Weltlage aus eigener Anschauung (knowledge pc, stance knows, Quelle witnessed),
        // nicht bloß als Gerücht oder Behauptung (claim). Dauerhaft lesbar, daher nicht eingerastet.
        learn: {
            latch: false, exclusive: () => [],
            evaluate(s, v, o) {
                const facts = E.knowledge.truth(s, o.s, o.p).filter((f) => !o.o || f.o === o.o);
                const k = facts.map((f) => s.knowledge.pc?.[f.id]).find((x) => x && x.stance === 'knows' && (x.turn ?? 0) >= v.since);
                return { met: !!k, evidence: k ? `${o.s} ${o.p} ${facts[0].o} (${k.source})` : 'nur unbestätigt/unbekannt' };
            },
        },
        // Suche: Alaric hat die gesuchte Person lebend angetroffen (eingerastet).
        find: {
            latch: true, exclusive: () => [],
            evaluate(s, v, o) {
                if (!alive(s, o.person)) return { met: false, impossible: true, evidence: `${o.person} tot` };
                return { met: together(s, o.person), evidence: `gemeinsam anwesend bei ${s.scene.at}` };
            },
        },
        // Rettung: die Person ist lebend an einem sicheren Ort angekommen, zusammen mit Alaric (eingerastet). Ob sie
        // mitkommt, entscheidet sie selbst; der Baustein liest nur das Ergebnis.
        bring_safe: {
            latch: true, exclusive: (o) => [`person:${o.person}`],
            evaluate(s, v, o) {
                if (!alive(s, o.person)) return { met: false, impossible: true, evidence: `${o.person} tot` };
                return { met: together(s, o.person) && pcAt(s, o.place), evidence: `${o.person} mit Alaric bei ${s.scene.at}` };
            },
        },
        // Bergung: genau dieser Gegenstand (Identität, keine Namensähnlichkeit) liegt bei der Abgabe in Alarics Händen.
        // Bewusst nicht eingerastet: Besitz kann sich ändern; die Übergabe selbst bleibt eine eigene Handlung.
        recover: {
            latch: false, exclusive: (o) => [`object:${o.object}`],
            evaluate(s, v, o) {
                const x = s.objects[o.object];
                if (!x || x.holder?.consumed || x.holder?.destroyed) return { met: false, impossible: true, evidence: 'Gegenstand verloren' };
                return { met: x.holder?.entity === 'pc', evidence: `Halter ${JSON.stringify(x.holder)}` };
            },
        },
        // Lieferung/Rückgabe: der Gegenstand ist bei der Empfangsperson (eingerastet).
        handover: {
            latch: true, exclusive: (o) => [`object:${o.object}`],
            evaluate(s, v, o) {
                const x = s.objects[o.object];
                if (!x) return { met: false, impossible: true, evidence: 'Gegenstand fehlt' };
                return { met: x.holder?.entity === o.to, evidence: `Halter ${JSON.stringify(x.holder)}` };
            },
        },
        // Schutz: zum Zeitpunkt until leben alle Geschützten und Alaric ist am Ort (eingerastet).
        outlast: {
            latch: true, exclusive: (o) => o.protect.map((p) => `guard:${p}`),
            evaluate(s, v, o) {
                const dead = o.protect.filter((p) => !alive(s, p));
                if (dead.length) return { met: false, impossible: true, evidence: `gefallen: ${dead.join(', ')}` };
                return { met: s.clock.minute >= o.until && pcAt(s, o.place), evidence: `Minute ${s.clock.minute}/${o.until}` };
            },
        },
        // Schutz mit Zugkontext (Korrektur aus S7): erfüllt nur in dem Zug, dessen Zeitbuchung die Frist überschreitet,
        // während Alaric am Ort ist; danach ohne Einrasten verfallen. ctx.prevMinute = Uhr zu Zugbeginn.
        outlast_window: {
            latch: true, exclusive: (o) => o.protect.map((p) => `guard:${p}`),
            evaluate(s, v, o, content, ctx = null) {
                const dead = o.protect.filter((p) => !alive(s, p));
                if (dead.length) return { met: false, impossible: true, evidence: `gefallen: ${dead.join(', ')}` };
                const crossed = ctx && ctx.prevMinute < o.until && s.clock.minute >= o.until;
                if (crossed && pcAt(s, o.place)) return { met: true, evidence: `Frist ${o.until} im Zug überschritten, Alaric bei ${s.scene.at}` };
                return { met: false, impossible: s.clock.minute >= o.until, evidence: s.clock.minute >= o.until ? 'Frist ohne Anwesenheit verstrichen' : `Minute ${s.clock.minute}/${o.until}` };
            },
        },
    };
}

// ------------------------------------------------------------------------------------------------ Ledger (Prototyp)
/** Mini-Fold des Prototyp-Ledgers: eingerastete Ziele und gutgeschriebene Taten. */
export function foldLedger(events) {
    const met = new Map(), deeds = new Map(), closed = new Map();
    for (const e of events) {
        if (e.t === 'objective.met') { const k = `${e.d.quest}:${e.d.objective}`; if (!met.has(k)) met.set(k, e.d); }
        else if (e.t === 'deed.credited') { if (!deeds.has(e.d.key)) deeds.set(e.d.key, e.d); }
        else if (e.t === 'venture.closed') closed.set(e.d.quest, e.d);
    }
    return { met, deeds, closed };
}

/** Bewertung aller Ziele eines Vorhabens: eingerastet oder jetzt erfüllt; unmöglich ist ein eigener Zustand. */
export function assess(blocks, s, content, v, ledger, ctx = null) {
    return v.objectives.map((o) => {
        const b = blocks[o.block];
        const latched = ledger.met.get(`${v.id}:${o.id}`);
        if (latched) return { id: o.id, met: true, latched: true, evidence: latched.evidence };
        return { id: o.id, ...b.evaluate(s, v, o, content, ctx) };
    });
}

/** Einrasten: neue objective.met-Events für vorübergehende Lagen, die jetzt erfüllt sind (idempotent). */
export function latchEvents(blocks, s, content, v, ledger, ctx = null) {
    if (ledger.closed.has(v.id)) return [];
    return assess(blocks, s, content, v, ledger, ctx).filter((r) => r.met && !r.latched && blocks[v.objectives.find((o) => o.id === r.id).block].latch)
        .map((r) => ({ t: 'objective.met', d: { quest: v.id, objective: r.id, turn: s.turn, minute: s.clock.minute, evidence: r.evidence } }));
}

/**
 * Ergebnis eines Vorhabens: full (alle Ziele einer vollen Stufe), partial (eine benannte Teilstufe), failed (ein
 * Pflichtziel unmöglich und keine Teilstufe erreicht), open. Es gibt nur vorher festgelegte Stufen, keine frei
 * erzählte Teilvergütung.
 */
export function outcome(results, v) {
    const ok = new Set(results.filter((r) => r.met).map((r) => r.id));
    const impossible = new Set(results.filter((r) => r.impossible).map((r) => r.id));
    const tierMet = (t) => t.every((id) => ok.has(id));
    if (v.tiers.full.some(tierMet)) return { result: 'full' };
    const partial = (v.tiers.partial || []).find((t) => tierMet(t.needs));
    const fullPossible = v.tiers.full.some((t) => t.every((id) => !impossible.has(id)));
    if (!fullPossible) return partial ? { result: 'partial', tier: partial.name } : { result: 'failed' };
    return partial ? { result: 'open', partial_available: partial.name } : { result: 'open' };
}

/** Annahmeprüfung: exklusive Zielschlüssel dürfen nicht in zwei aktiven Vorhaben derselben Person stehen. */
export function acceptConflict(blocks, active, candidate) {
    const keys = (v) => new Set(v.objectives.flatMap((o) => blocks[o.block].exclusive(o)));
    const mine = keys(candidate);
    for (const other of active) {
        const shared = [...keys(other)].filter((k) => mine.has(k));
        if (shared.length) return { conflict: other.id, keys: shared };
    }
    return null;
}

/**
 * Abschluss: Auszahlung des Auftraggebers je Vorhaben, Leistungsgutschrift (XP, Tatenbuch) je Tat nur einmal.
 * Gibt die Prototyp-Events zurück; das Produkt würde Geld/XP über seine bestehenden Events buchen.
 */
export function closeVenture(blocks, s, content, v, ledger, { accept_partial = false, ctx = null } = {}) {
    if (ledger.closed.has(v.id)) return { ok: false, why: 'bereits abgeschlossen', events: [] };
    const results = assess(blocks, s, content, v, ledger, ctx);
    let out = outcome(results, v);
    // Freiwilliger Abschluss mit einer bereits erreichten Teilstufe (Spielerentscheidung, z. B. Abbruch an der Gildentheke)
    if (out.result === 'open' && out.partial_available && accept_partial) out = { result: 'partial', tier: out.partial_available };
    if (!['full', 'partial'].includes(out.result)) return { ok: false, why: `Ergebnis ${out.result}`, events: [] };
    const reward = out.result === 'full' ? v.reward.full : v.reward.partial[out.tier];
    const events = [{ t: 'venture.closed', d: { quest: v.id, result: out.result, tier: out.tier || null, pay_cp: reward.cp, turn: s.turn } }];
    let xp = 0;
    for (const key of reward.deeds || []) {
        if (ledger.deeds.has(key)) continue; // dieselbe Tat wurde schon einmal gewürdigt
        events.push({ t: 'deed.credited', d: { key, quest: v.id, xp: reward.xp_per_deed, turn: s.turn } });
        xp += reward.xp_per_deed;
    }
    return { ok: true, result: out.result, tier: out.tier || null, pay: reward.cp, xp, events };
}
