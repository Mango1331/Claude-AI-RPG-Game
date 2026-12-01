// Probe G1 des Fachplans IMM: Was zeigt das heutige E5-Hintergrundmodell mit dem tatsächlichen IST-Bestand?
// Rein lesend: importiert die Engine aus einem losgelösten Worktree, faltet archivierte Testchats und wertet
// backgroundCandidates/pickBackground gegen die 97 Bilddateinamen der Nutzer-IST-Liste aus. Schreibt nichts.
//
// Aufruf: node e5_ist_probe.mjs <engine-root> <Avereth_Assetliste_IST.txt>
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const [root, istPath] = process.argv.slice(2);
const imp = (rel) => import(pathToFileURL(path.join(root, rel)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat, messageEvents } = await imp('src/host.js');
const { backgroundCandidates, pickBackground } = await imp('src/ui/model/background.js');
const { sceneFrame } = await imp('src/v4/pulse.js');
const { townExposure, placeTrade, settlementSize, dayPart } = await imp('src/v4/settlement.js');
const { settlementOf, trueDungeonOf } = await imp('src/v4/domain.js').then(async (m) => ({ ...m, ...(await imp('src/v4/dungeon.js')) }));

const content = await loadProductContent();
const ist = fs.readFileSync(istPath, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean).map((l) => l.split('\t')[0].replace(/\\/g, '/'));
const files = ist.filter((f) => f.startsWith('backgrounds/')).map((f) => f.slice('backgrounds/'.length));

const chats = {};
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(root, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
for (const [k, v] of Object.entries(SC)) chats[k] = v.chat;
chats.user20_270 = JSON.parse(gunzipSync(fs.readFileSync(path.join(root, 'tests/v4/fixtures/user20_270.json.gz')))).chat;

const chosen = new Map(), frames = new Map(), byPlaceKind = new Map(), frameFile = new Map(), parts = new Map();
let states = 0, sceneEvents = 0, fights = { encounterOpen: 0, oneMessage: 0 };
const fixedSeen = new Set();
for (const [name, chat] of Object.entries(chats)) {
    let prevAt = null;
    for (let n = 1; n <= chat.length; n++) {
        const msg = chat[n - 1];
        const ev = messageEvents(msg);
        sceneEvents += ev.filter((e) => e.t === 'scene.moved' && (e.d?.at !== undefined || e.d?.place !== undefined)).length;
        const started = ev.some((e) => e.t === 'encounter.started'), ended = ev.some((e) => e.t === 'encounter.ended');
        if (started && ended) fights.oneMessage++;
        const { state: s } = foldChat(chat, n);
        if (!s?.scene?.at || !s.places?.[s.scene.at]) continue;
        if (s.encounter) fights.encounterOpen++;
        if (s.scene.at === prevAt) continue; // one count per confirmed stay, not per message
        prevAt = s.scene.at;
        states++;
        const pick = pickBackground(backgroundCandidates(s, content), files);
        const f = pick?.file || '(kein Bild)';
        chosen.set(f, (chosen.get(f) || 0) + 1);
        const town = settlementOf(s, s.scene.at);
        const fr = `${sceneFrame(s, content)}${town ? `/${townExposure(s, content) ?? 'null'}` : ''}`;
        frames.set(fr, (frames.get(fr) || 0) + 1);
        const ff = `${fr} → ${f}`; frameFile.set(ff, (frameFile.get(ff) || 0) + 1);
        const dp = dayPart(s); parts.set(dp, (parts.get(dp) || 0) + 1);
        const p = s.places[s.scene.at];
        const k = `${p.kind}${p.by ? `·${p.by}` : ''}`;
        byPlaceKind.set(k, (byPlaceKind.get(k) || 0) + 1);
        if (['loc.ashbridge', 'loc.alderwatch', 'loc.glassmere'].includes(town)) fixedSeen.add(`${town} → ${f}`);
    }
}
const reachable = new Set([...chosen.keys()].filter((f) => f !== '(kein Bild)'));
console.log(JSON.stringify({
    chats: Object.keys(chats).length,
    stays: states,
    scene_moved_events: sceneEvents,
    fights,
    distinct_files_chosen: reachable.size,
    of_ist_backgrounds: files.length,
    chosen: Object.fromEntries([...chosen].sort((a, b) => b[1] - a[1])),
    frames: Object.fromEntries([...frames].sort((a, b) => b[1] - a[1])),
    frame_to_file: Object.fromEntries([...frameFile].sort((a, b) => b[1] - a[1])),
    day_parts: Object.fromEntries(parts),
    place_kinds: Object.fromEntries([...byPlaceKind].sort((a, b) => b[1] - a[1])),
    fixed_city_stays: [...fixedSeen].sort(),
}, null, 1));
