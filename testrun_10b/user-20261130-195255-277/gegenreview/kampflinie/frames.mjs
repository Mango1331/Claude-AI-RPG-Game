// Kampflinien-Prototypen (User22-Gegenreview): Bilddaten aus den echten Encounter-Snapshots der Originale.
// Alle Bänder rechnet die Produktfunktion lineBand (src/party_line.js); das HTML zeigt nur diese Daten an und hat keine
// eigene Geometrie. Aufruf: node frames.mjs <engine-root> <originals/chat.jsonl> > frames.json
import fs from 'node:fs';
const [E, CHAT] = process.argv.slice(2);
const { lineBand } = await import(E + '/src/party_line.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const frames = [], seen = {};
for (let m = 0; m < chat.length; m++) {
    const msg = chat[m], ev = msg.extra?.avereth?.events || [];
    for (const e of ev) {
        if (e.t !== 'encounter.started' && e.t !== 'encounter.updated') continue;
        const enc = e.d.encounter, label = (id) => enc.combatants[id]?.name || id;
        const prev = seen[enc.id] || 0, log = enc.log || [];
        const x = enc.line.x, ids = Object.keys(x);
        const sel = msg.extra?.avereth_action_input?.selection || null;
        const main = sel?.kind === 'phase' ? sel.steps?.[0] : sel;
        const skill = main?.skill ? content.skills.get(main.skill) : null;
        const pcTarget = main?.target || null;
        // Felder der Linie: Band von Alaric zu einem gedachten Punkt bei x, ebenfalls mit lineBand
        const cells = [];
        for (let k = enc.line.lo; k <= enc.line.hi; k++) cells.push({ x: k, band: lineBand({ x: { pc: x.pc, p: k } }, 'pc', 'p') });
        frames.push({
            fight: enc.id, M: m, round: enc.round, current: label(enc.current), order: enc.order.map(label), lo: enc.line.lo, hi: enc.line.hi, cells,
            selection: main ? { skill: skill?.name || main.skill, range: skill?.range?.band || null, area: skill?.range?.area || null, target: pcTarget ? label(pcTarget) : null, then: sel?.kind === 'phase' ? sel.steps.slice(1).map((s) => s.kind + (s.dir ? ' ' + s.dir : '')) : [] } : null,
            text: msg.extra?.avereth_action_input?.text || msg.mes,
            combatants: ids.map((id) => { const c = enc.combatants[id]; return { id, label: label(id), side: id === 'pc' ? 'pc' : c.side, x: x[id], hp: c.current.hp, max: c.fixed.max_hp, down: !!c.current.defeated,
                toPc: lineBand(enc.line, 'pc', id), toTarget: pcTarget && x[pcTarget] !== undefined ? lineBand(enc.line, pcTarget, id) : null }; }),
            events: log.slice(prev).map((r) => ({ round: r.round, actor: label(r.actor), kind: r.kind, change: r.change || null, target: r.target ? label(r.target) : null,
                skill: r.skill_name || null, dmg: (r.strikes || []).map((k) => ({ target: label(k.target), final: k.final })) })),
        });
        seen[enc.id] = log.length;
    }
}
console.log(JSON.stringify(frames, null, 1));
