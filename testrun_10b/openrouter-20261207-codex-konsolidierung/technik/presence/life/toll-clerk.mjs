// Reprocess the archived player/narrator turn through the actual host, then fold, reload and inspect affordances.
// node toll-clerk.mjs <engine directory> <repository containing the docs commit>
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, repo, variant] = process.argv.slice(2);
const load = name => import(pathToFileURL(path.resolve(engine, name)));
const { playTurn, content } = await load('tests/helpers/movement_chain.js');
const { foldChat } = await load('src/host.js');
const { peopleModel } = await load('src/ui/model/people.js');
const { attackTargetHere } = await load('src/v4/scene_handles.js');
const archive = 'testrun_10b/openrouter-20261207-codex-ab-architektur/ausgang/A0-19018-r1/chat.jsonl.xz';
const raw = execFileSync('git', ['-C',repo,'show','8d885047:'+archive]);
const lines = execFileSync('xz',['-dc'],{input:raw,maxBuffer:40e6}).toString().trim().split('\n');
const chat = lines.map(l=>JSON.parse(l)).filter(m=>'mes' in m);
const player = 57, reply = 58;
const modelReply = structuredClone(chat[reply]);
if (variant === 'explicit') modelReply.mes += ' The toll clerk was dead.';
const turn = await playTurn(chat.slice(0,player),chat[player],modelReply);
const {state,errors} = foldChat(JSON.parse(JSON.stringify(turn.chat)));
const record=turn.chat[turn.x].extra.avereth;
const clerk=Object.values(state.entities).find(e=>e.source_ref==='npc.toll_clerk' || e.id.includes('toll_clerk'));
const card=peopleModel(state,content).find(e=>e.id===clerk?.id);
console.log(JSON.stringify({archive,variant:variant || 'original',player:chat[player].mes,reply_index:reply,at:state.scene.at,status:clerk?.status ?? null,id:clerk?.id ?? null,card:card ?? null,rejected:record.rejected,attackTarget:attackTargetHere(state,clerk?.id),events:record.events.map(e=>e.t),errors,calls:turn.asked},null,2));
