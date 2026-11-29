// G2/G3 offline feasibility: re-apply the stored extraction of archived replies on their archived prefix with a given
// engine checkout (no provider: the recorded raw extraction answers). Prints, per reply, where Alaric ends, the people
// created with their place, the places created and the refused deltas.
// Usage: node repro.mjs <engine root (avereth-engine)> <testrun_10b> [cases.json]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
const [root, runs, casesFile] = process.argv.slice(2);
const here = path.dirname(new URL(import.meta.url).pathname);
const cases = JSON.parse(fs.readFileSync(casesFile || path.join(here, 'cases.json'), 'utf8'));
const { engineAt, normalizeEvent } = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const { host, runtime, content, version } = await engineAt(root);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'g23-'));
// a case names its chat as archive + member (tar.gz or zip), or as src "<file>[::<member>]" (find_candidates.py)
const chatOf = (c) => {
    const [file, member] = c.src ? c.src.split('::') : [c.archive, c.member];
    const full = path.join(runs, file);
    let text;
    if (!member) text = file.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    else {
        const dir = path.join(tmp, file.replace(/[^a-z0-9]+/gi, '_'));
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
            if (file.endsWith('.zip')) execFileSync('unzip', ['-q', full, '-d', dir]); else execFileSync('tar', ['xzf', full, '-C', dir]);
        }
        text = fs.readFileSync(path.join(dir, member), 'utf8');
    }
    return text.split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => m && 'mes' in m);
};
const out = [];
for (const c of cases) {
    const msgs = chatOf(c);
    const i = c.index;
    const raw = structuredClone(msgs[i].extra.avereth.extraction.raw);
    // a negative probe: the same archived answer with its scene and new people told elsewhere (cases_negative.json)
    if (c.patch) {
        if ('scene' in c.patch) raw.scene = c.patch.scene;
        for (const d of raw.deltas) {
            if (d.type === 'person.new') Object.assign(d, c.patch.person || {});
            if (c.patch.drop?.includes(d.type)) d.type = 'drop';
        }
        raw.deltas = raw.deltas.filter((d) => d.type !== 'drop');
    }
    const apply = async () => {
        const chat = structuredClone(msgs.slice(0, i + 1));
        delete chat[i].extra.avereth;
        runtime.processReplyAny(chat, i, content, {});
        await runtime.runExtraction(chat, i, content, async () => JSON.stringify(raw));
        return chat;
    };
    const chat = await apply();
    const fold = host.foldChat(chat);
    const ev = host.rec(chat[i]).events;
    // swipe/regenerate: the same reply applied again on the same prefix gives the same events; reload: the saved chat
    // folds from its records to the same state
    const again = host.rec((await apply())[i]).events;
    const strip = (es) => JSON.stringify(es.map(normalizeEvent)); // the replay's own normalization (timings, versions)
    const reload = host.foldChat(JSON.parse(JSON.stringify(chat)));
    const s = fold.state;
    const row = {
        id: c.id, g2: c.g2, g3: c.g3, errors: fold.errors.length, swipeStable: strip(again) === strip(ev),
        reloadStable: JSON.stringify(reload.state) === JSON.stringify(fold.state), at: s.scene.at,
        places: ev.filter((e) => e.t === 'place.created').map((e) => `${e.d.place.id} (${e.d.place.name}; in ${e.d.place.parent})`),
        people: ev.filter((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').map((e) => e.d.entity.id),
        present: s.scene.present.filter((x) => x !== 'pc'),
        placed: Object.fromEntries(ev.filter((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').map((e) => [e.d.entity.id, { at: s.entities[e.d.entity.id]?.at ?? null, location: s.entities[e.d.entity.id]?.location ?? null }])),
        duplicates: Object.values(Object.groupBy(Object.values(s.places), (p) => `${p.parent}|${String(p.name).toLowerCase().replace(/^the /, '')}`)).filter((g) => g.length > 1).map((g) => g.map((p) => p.id)),
        rejected: ev.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type}:${e.d.rule}`),
        moved: ev.filter((e) => e.t === 'scene.moved').map((e) => e.d.at || e.d.place),
    };
    out.push(row);
}
console.log(JSON.stringify({ version, cases: out }, null, 1));
fs.rmSync(tmp, { recursive: true, force: true });
