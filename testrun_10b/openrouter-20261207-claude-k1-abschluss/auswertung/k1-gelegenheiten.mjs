// Natural opportunities of the K1 classes per run, from the archived events (no new model calls). Markers:
//  wahrnehmung: replies with a change of place (scene.moved/scene.entered) and an 'unaware' awareness (GPT-K-01, visit boundary)
//  trennung:    K1-only rejection 'stayed where Alaric parted from them' (GPT-K-01, presence after parting)
//  suche:       repeated-search lock lines (GPT-K-02, result line now names the booked result) and searches (activity search); extractor failures that the
//               runner continued after (GPT-K-02 failure path; the runner stops at any extractor failure, so always 0)
//  zahlung:     payments (pay, offer.accept with money, guild.register with fee) whose recipient phrase does not contain the
//               recipient's engine label/name/known_name (GPT-K-04, recipient by own role/look words), with their outcome
// Usage: node k1-gelegenheiten.mjs <engine> <key>… (reads originals/<key>/chat.jsonl.xz)
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
const [engine, ...keys] = process.argv.slice(2);
const { loadChat } = await import(`${engine}/tests/helpers/movement_chain.js`);
const { foldChat } = await import(`${engine}/src/host.js`);
const { entityLabel, personWords } = await import(`${engine}/src/knowledge.js`);
const dir = mkdtempSync(tmpdir() + '/k1g-');
const words = (x) => String(x || '').toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !/^(the|and|his|her|with|from)$/.test(w));
for (const key of keys) {
    const path = `${dir}/${key}.jsonl`; writeFileSync(path, execFileSync('xz', ['-dc', `${process.env.LAB}/originals/${key}/chat.jsonl.xz`], { maxBuffer: 1 << 30 }));
    const msgs = loadChat(path); let s = null;
    try { s = foldChat(msgs).state; } catch { /* labels unavailable */ }
    const out = { key, wahrnehmung: 0, trennung: 0, suche_ergebnis: 0, jagdsuche: 0, extraktor_weiter: 0, zahlung: 0, zahlung_fremdwort: [], };
    let turn = 0;
    for (const m of msgs) {
        if (m.is_user) turn++;
        const ev = (m.extra?.avereth?.events) || [];
        const moved = ev.some((e) => e.t === 'scene.moved' || e.t === 'scene.entered');
        if (moved && ev.some((e) => e.t === 'scene.awareness' && e.d?.level === 'unaware')) out.wahrnehmung++;
        for (const e of ev) {
            const d = e.d || {}, txt = JSON.stringify(d);
            if (e.t === 'delta.rejected' && /parted from them/.test(txt)) out.trennung++;
            if (e.t === 'cmd.resolved' && d.reason === 'searched already') out.suche_ergebnis++;
            if (e.t === 'cmd.interpreted') for (const c of d.commands || []) {
                if (c.type === 'activity' && c.kind === 'search') out.jagdsuche++;
                if (c.type !== 'pay') continue;
                out.zahlung++;
                const to = typeof c.to === 'string' ? c.to : null, phrase = c.recipient_quote || (c.to?.new ?? '');
                const ent = to && s?.entities?.[to];
                const names = ent ? [entityLabel(s, to), ent.name, ent.known_name].filter(Boolean).flatMap(words) : [];
                const pw = ent ? (personWords(s, to) || []).flatMap(words) : [];
                const pwords = words(phrase);
                if (pwords.length && !pwords.some((w) => names.includes(w))) {
                    const res = ev.find((x) => x.t === 'cmd.resolved' && x.d?.seq === c.seq && x.d?.type === 'pay');
                    out.zahlung_fremdwort.push({ turn, to: to || c.to, phrase, label: ent ? entityLabel(s, to) : null, own_word: pwords.some((w) => pw.includes(w)), status: res?.d?.status ?? null, reason: res?.d?.reason ?? null });
                }
            }
        }
    }
    console.log(JSON.stringify(out));
}
