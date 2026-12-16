// Representative original requests and replies for the report (no credentials: requests are recorded message arrays only).
import fs from 'node:fs';
import { turns } from './select.mjs';
const { contractModules } = await import('/home/user/cma/avereth-engine/src/v4/contract_modules.js');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const rows = ['E5', 'E6', 'E7', 'E8', 'E10', 'E1', 'E2'].flatMap(e => fs.readFileSync(`results/${e}.jsonl`, 'utf8').split('\n').filter(Boolean).map(JSON.parse)).filter(r => r.ok);
const t288 = turns.find(t => t.key === 'ivo:288');
const msgs = t288.narr.request.messages;
const label = (m, i) => m.content.startsWith('[AVERETH ENGINE') ? 'engine' : m.content === '[Start a new Chat]' ? 'newchat' : i === 0 ? 'style(preset)' : i === 1 ? 'lore(world_info)' : i === 2 ? 'contract(card)' : i === msgs.length - 1 ? 'output(preset)' : 'history';
fs.writeFileSync(`${OUT}/narrator_ivo288_originalanfrage.json`, JSON.stringify({ situation: 'ivo:288', source: 'testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/ivo.gz', messages: msgs.map((m, i) => ({ part: label(m, i), role: m.role, chars: m.content.length, content: m.content })) }, null, 1));
const sit = contractModules(msgs, 'situational');
const eng = msgs.find(m => m.content.startsWith('[AVERETH ENGINE')).content;
const md = [`# Beispiel Narrator · ivo:288 (Szene)\n`, `Originalanfrage: \`narrator_ivo288_originalanfrage.json\` (${msgs.length} Nachrichten, ${msgs.reduce((n, m) => n + m.content.length, 0)} Zeichen).`,
  `Variante B (situativer Vertrag) entfernt hier: ${sit.removed.join(', ')} = ${sit.chars} Zeichen.\n`, '## Engine-Block dieses Zuges\n', '```', eng, '```\n'];
const pick = [['ORIG', null], ['A', 1], ['B', 1], ['C0', 1], ['CH', 1], ['CH', 2], ['D-dsflash', 2], ['D-kimi', 1], ['D-gemma31', 1]];
for (const [v, rep] of pick) {
  if (v === 'ORIG') { md.push(`## Originalantwort der Aufzeichnung\n`, t288.narr.response.text.trim(), ''); continue; }
  const r = rows.find(r => r.role === 'narrator' && r.situation === 'ivo:288' && r.variant === v && r.rep === rep);
  if (!r) continue;
  md.push(`## ${v} · Wiederholung ${rep} · ${r.model} @ ${r.provider} · Reasoning ${r.reasoningSet} · Prompt ${r.prompt_tokens} · Ausgabe ${r.completion_tokens} (davon Reasoning ${r.reasoning_tokens ?? 0}) · erster Text ${r.firstContentMs} ms · gesamt ${r.ms} ms (OpenRouter, nicht Featherless)\n`, r.content.trim(), '');
}
fs.writeFileSync(`${OUT}/narrator_ivo288_antworten.md`, md.join('\n'));
// extractor ivo:211 and a planner example
for (const [key, role, field, file] of [['ivo:211', 'extract', 'extract', 'extractor_ivo211'], [null, 'plan', 'plan', 'planner_beispiel']]) {
  const t = key ? turns.find(t => t.key === key) : turns.find(t => t.plan && rows.some(r => r.role === 'plan' && r.situation === t.key && r.variant === 'A') && /accept|take|travel|go/i.test(JSON.stringify(t.plan.request.messages.at(-1).content).slice(-600)));
  const reps = rows.filter(r => r.role === role && r.situation === t.key).map(r => ({ variant: r.variant, rep: r.rep, model: r.model, reasoning: r.reasoningSet, completion_tokens: r.completion_tokens, reasoning_tokens: r.reasoning_tokens, ms: r.ms, content: r.content }));
  fs.writeFileSync(`${OUT}/${file}.json`, JSON.stringify({ situation: t.key, request: t[field].request.messages.map(m => ({ role: m.role, chars: m.content.length, content: m.content })), original_response: t[field].response.text, replays: reps }, null, 1));
  console.log(file, t.key, reps.length);
}
console.log('ok');
