// A second real turn (testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz, message 321):
// the archived plan and the archived extractor report ("town, then hall") on .275, with one synthetic hidden trap in the
// first room on the way out.
import fs from 'node:fs'; import zlib from 'node:zlib';
import { content, plan, scripted, outcomeOf, springs, lines, evs, rec, foldChat, prepareGenerationAsync, processReplyAny, runExtraction, scores, SURE } from './lib.mjs';
import { dungeonOf, trueDungeonOf, wayBetween } from '../src/v4/dungeon.js';
import { livingOf } from '../src/v4/living.js';
const FILE = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz';
const all = zlib.gunzipSync(fs.readFileSync(FILE)).toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
const I = 321;
const chat = structuredClone(all.slice(0, I + 2));
const before = foldChat(chat, I).state;
const at = before.scene.at, d = dungeonOf(before, at);
const cmds = rec(chat[I]).events.find((e) => e.t === 'cmd.interpreted').d.commands;
const raw = rec(chat[I + 1]).extraction?.raw;
console.log('player:', JSON.stringify(chat[I].mes.slice(0, 200)));
console.log('at', at, '| dungeon', d, 'living:', !!livingOf(before, trueDungeonOf(before, at)));
console.log('archived plan:', JSON.stringify(cmds.map((c) => [c.type, c.to || c.quest || null])), '| archived arrivals:', JSON.stringify(raw.deltas.filter((x) => x.type === 'arrive').map((x) => x.at)));
const target = cmds.filter((c) => c.type === 'go' && typeof c.to === 'string').at(-1).to;
const way = wayBetween(before, at, target);
console.log('way out:', JSON.stringify(way.path?.map((p) => p.split('.').at(-1))));
const T = way.path[1];
const host = chat.slice(0, I).findLast((m) => !m.is_user && rec(m)?.events?.length);
rec(host).events.push({ t: 'feature.set', d: { feature: { id: 'feat.99', at: T, name: 'loose stair tread', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'moderate', harm: 'hp', on: null, since: { turn: 1, minute: 1 }, found: null, history: [], by: 'test' } } });
await scores({ moderate: SURE }, async () => {
    delete chat[I].extra.avereth;
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(plan(cmds.map(({ within, ...c }) => c))) });
    const o = outcomeOf(chat, I);
    if (!o) { console.log('player turn not authorized on .275:', JSON.stringify(r).slice(0, 400), JSON.stringify(rec(chat[I])?.plan?.error || null)); return; }
    console.log('on .275:', o.resolutions.map((x) => `${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`).join(' '), '| springs', JSON.stringify(springs(o).map((k) => ({ seq: k.seq, at: k.at, passed: k.passed, pathEnd: k.path.at(-1) }))));
    delete chat[I + 1].extra.avereth; delete chat[I + 1].extra.display_text;
    const pr = processReplyAny(chat, I + 1, content, {});
    if (pr.extract) await runExtraction(chat, I + 1, content, scripted([{ purpose: 'extract', content: JSON.stringify(raw) }]));
    const s = foldChat(chat).state;
    console.log('after the archived reply: moved', JSON.stringify(evs(chat, I + 1, 'scene.moved').map((e) => e.d.at)), '| at', s.scene.at, '| trap', s.features['feat.99'].hidden ? 'STILL HIDDEN' : 'found', '/', s.features['feat.99'].status, '| checks', evs(chat, I + 1, 'check.recorded').length);
});
