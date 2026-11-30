// The real user turn of 04.11.2026 (testrun_10b/archiv/user-20261104-162404, message 51: "i walk back to the dungeon entrance
// and leave. i then head back to the adventurers guild and turn in the quest") replayed on .275 with its archived plan and
// its archived extractor report, plus ONE synthetic hidden trap in the first room on his way out.
import fs from 'node:fs';
import { content, plan, scripted, outcomeOf, springs, lines, evs, rec, foldChat, prepareGenerationAsync, processReplyAny, runExtraction, scores, SURE } from './lib.mjs';
import { dungeonOf, trueDungeonOf, wayBetween } from '../src/v4/dungeon.js';
import { livingOf } from '../src/v4/living.js';
const FILE = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/user-20261104-162404/originals/chat.jsonl';
const all = fs.readFileSync(FILE, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
const chat = structuredClone(all.slice(0, 53));
const before = foldChat(chat, 51).state;
const at = before.scene.at, d = dungeonOf(before, at);
const way = wayBetween(before, at, 'loc.glassmere.guild_hall');
console.log('ruleset', before.meta?.ruleset, 'runtime', before.meta?.runtime, '| at', at, '| dungeon', d, 'living:', !!livingOf(before, trueDungeonOf(before, at)), '| way out', JSON.stringify(way.path?.map((p) => p.split('.').at(-1))));
const cmds = rec(chat[51]).events.find((e) => e.t === 'cmd.interpreted').d.commands;
const raw = rec(chat[52]).extraction?.raw;
console.log('archived plan:', JSON.stringify(cmds.map((c) => [c.type, c.to || c.quest])), '| archived report arrivals:', JSON.stringify(raw.deltas.filter((x) => x.type === 'arrive').map((x) => x.at)), 'expected', JSON.stringify(raw.expected));
const T = way.path[1];
// the synthetic hidden trap (an event appended to the record of the reply before, as tests/ui/ui1_travel.test.js does)
const host = chat.slice(0, 51).findLast((m) => !m.is_user && rec(m)?.events?.length); rec(host).events.push({ t: 'feature.set', d: { feature: { id: 'feat.99', at: T, name: 'loose crystal shard', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'moderate', harm: 'hp', on: null, since: { turn: 1, minute: 1 }, found: null, history: [], by: 'test' } } });
await scores({ moderate: SURE }, async () => {
    delete chat[51].extra.avereth;
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(plan(cmds.map(({ within, ...c }) => c))) });
    const o = outcomeOf(chat, 51);
    if (!o) { console.log('player turn not authorized on .275:', JSON.stringify(r).slice(0, 500), JSON.stringify(rec(chat[51])?.plan?.error || null)); return; }
    console.log('on .275:', o.resolutions.map((x) => `${x.type}:${x.status}`).join(' '), '| springs', JSON.stringify(springs(o)));
    for (const l of lines(o).filter((l) => /HIDDEN|THE WAY/.test(l))) console.log('   ·', l.slice(0, 300));
    delete chat[52].extra.avereth; delete chat[52].extra.display_text;
    const pr = processReplyAny(chat, 52, content, {});
    if (pr.extract) await runExtraction(chat, 52, content, scripted([{ purpose: 'extract', content: JSON.stringify(raw) }]));
    const s = foldChat(chat).state;
    console.log('after the archived reply: at', s.scene.at, '| trap', s.features['feat.99'].hidden ? 'STILL HIDDEN' : 'found', '/', s.features['feat.99'].status, '| checks', evs(chat, 52, 'check.recorded').length, '| rejected', JSON.stringify(evs(chat, 52, 'delta.rejected').map((e) => `${e.d.item?.type}:${e.d.rule}`)));
});
