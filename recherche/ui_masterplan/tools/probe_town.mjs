// Folds an archived chat (optionally up to message index) and prints presence, party and place-structure views. Read-only.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import {pathToFileURL} from 'node:url';
const [root, c, upto] = process.argv.slice(2);
const url = (p) => pathToFileURL(path.join(root, p)).href;
const {engineAt} = await import(url('tools/replay/replay.mjs'));
const {host, content} = await engineAt(root);
const raw = c.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(c)).toString('utf8') : fs.readFileSync(c, 'utf8');
let chat = raw.trim().split('\n').slice(1).map(JSON.parse);
if (upto) chat = chat.slice(0, Number(upto) + 1);
const s = host.foldChat(chat).state;
const K = await import(url('src/knowledge.js'));
const H = await import(url('src/v4/scene_handles.js'));
const P = await import(url('src/party.js'));
const PA = await import(url('src/v4/party_actions.js'));
const CAT = await import(url('src/v4/catalog.js'));
const C = await import(url('src/commands.js'));
const ST = await import(url('src/v4/settlement.js'));
const D = await import(url('src/v4/domain.js'));
const KR = await import(url('src/v4/known_routes.js'));
const j = (x, n = 900) => JSON.stringify(x).slice(0, n);
console.log('META', j(s.meta), 'seed', s.rng.seed, 'minute', s.clock.minute, 'dayPart', ST.dayPart(s), 'size', ST.settlementSize(s, content));
console.log('SCENE', JSON.stringify(s.scene));
console.log('lineage', D.lineage(s, s.scene.at), 'placePath', D.placePath(s, s.scene.at));
console.log('--- present');
for (const id of s.scene.present.filter(x => x !== 'pc')) {
  const e = s.entities[id];
  console.log(id, '| name:', JSON.stringify(e.name), 'known_name:', JSON.stringify(e.known_name), '| entityLabel:', K.entityLabel(s, id), '| playerLabel:', K.playerLabel(s, id), '| sceneHandle:', H.sceneHandle(s, content, id), '| personLabel:', CAT.personLabel(s, content, id));
  const {sheet, card, profile, ...rest} = e;
  console.log('   entity (sheet/profile omitted):', j(rest, 1200));
  console.log('   has sheet:', !!sheet, sheet ? j({level: sheet.level, class: sheet.class, training: sheet.training, hp: sheet.hp, coin_cp: sheet.coin_cp, stats: sheet.stats, skills: Object.keys(sheet.skills || {}), generated: sheet.generated}, 600) : '', 'profile:', profile ? j(profile, 300) : null);
}
console.log('--- partyControls', JSON.stringify(PA.partyControls(s), null, 1));
console.log('--- partyView full'); console.log(P.partyView(s, content).join('\n'));
console.log('--- partySummary'); console.log(P.partySummary(s).join('\n'));
console.log('--- party raw', JSON.stringify(s.party, null, 1).slice(0, 5000));
console.log('--- knownRoutes', KR.knownRoutes(s));
console.log('--- catalogPlaces', JSON.stringify(CAT.catalogPlaces(s)));
console.log('--- routePlaces', JSON.stringify(CAT.routePlaces(s)));
console.log('--- places by:reply/guild'); for (const p of Object.values(s.places).filter(p => !['content','engine'].includes(p.by))) console.log('  ', j(p, 500));
const first = s.scene.present.find(x => x !== 'pc');
if (first) { console.log('--- #npc', H.sceneHandle(s, content, first)); console.log(C.runCommands(s, content, '#npc ' + H.sceneHandle(s, content, first)).panels.join('\n')); }
for (const m of Object.values(s.party?.members || {})) { console.log('--- #npc', s.entities[m.who].name); console.log(C.runCommands(s, content, '#npc ' + s.entities[m.who].name).panels.join('\n')); }
console.log('--- services', j(s.services, 1500)); console.log('--- offers', j(Object.values(s.offers).map(o => ({id: o.id, seller: o.seller, at: o.at, status: o.status, lines: o.lines.map(l => [l.what, l.kind, l.service, l.price_cp])})), 2500));
console.log('--- threads', j(Object.values(s.threads), 2000));
