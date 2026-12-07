import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const worktree = resolve(process.argv[2] || '.');
const here = path => pathToFileURL(resolve(worktree,'avereth-engine',path));
const { playTurn } = await import(here('tests/helpers/movement_chain.js'));
const { rec, foldChat } = await import(here('src/host.js'));
const source = '8d8850478c3bac90ea9d35d492e18706099b96d8:testrun_10b/openrouter-20261207-codex-ab-architektur/gegenprobe/A1-19015/chat.jsonl.xz';
const packed = execFileSync('git',['show',source],{cwd:worktree});
const chat = execFileSync('xz',['-dc'],{input:packed,maxBuffer:64000000}).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
for (const [command, index] of [[54,107],[60,119]]) {
    const branch = await playTurn(chat.slice(0,index),chat[index],chat[index+1]);
    const before = foldChat(branch.chat,branch.x).state;
    const after = foldChat(JSON.parse(JSON.stringify(branch.chat))).state;
    const report = rec(branch.chat[branch.x]);
    const gift = report.extraction.raw.deltas.find(d=>d.type==='coin.gift');
    console.log(JSON.stringify({source,command,index,place:before.scene.at,giver:gift.from,present:before.scene.present.includes(gift.from),action:chat[index].mes,witness:gift.said,money:gift.money,phase:gift.phase,purse:[before.entities.pc.sheet.coin_cp,after.entities.pc.sheet.coin_cp],giftEvents:report.events.filter(e=>e.t==='coin.changed').map(e=>e.d),rejections:report.rejected.filter(r=>r.type==='coin.gift'),calls:branch.asked,errors:foldChat(branch.chat).errors}));
}
for (const [command, index] of [[49,97],[58,115],[59,117]]) {
    const branch = await playTurn(chat.slice(0,index),chat[index],chat[index+1]);
    const before = foldChat(branch.chat,branch.u).state;
    const after = foldChat(JSON.parse(JSON.stringify(branch.chat))).state;
    const changes = branch.chat.slice(branch.u).flatMap(m=>rec(m)?.events || []).filter(e=>e.t.startsWith('object.') || e.t==='coin.changed');
    console.log(JSON.stringify({source,command,index,action:chat[index].mes,place:after.scene.at,purse:[before.entities.pc.sheet.coin_cp,after.entities.pc.sheet.coin_cp],changes:changes.map(e=>({type:e.t,id:e.d.id||e.d.object?.id,holder:e.d.object?.holder||e.d.to,qty:e.d.object?.qty||e.d.qty})),calls:branch.asked,errors:foldChat(branch.chat).errors}));
}
