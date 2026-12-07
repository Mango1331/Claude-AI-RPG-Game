import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [chatfile,arm]=process.argv.slice(2);
const mod=p=>import(pathToFileURL(path.resolve(arm,'avereth-engine',p)));
const {prepareGenerationAsync}=await mod('src/v4/runtime.js');const {foldChat}=await mod('src/host.js');
const {bare}=await mod('tests/helpers/movement_chain.js');const {loadProductContent}=await mod('tests/helpers.js');
const ch=fs.readFileSync(chatfile,'utf8').trim().split('\n').map(JSON.parse).filter(m=>!m.chat_metadata);
const u=ch.map((m,i)=>m.is_user?i:null).filter(n=>n!=null)[5],p=ch[u].extra.avereth.plan.raw,content=await loadProductContent();
const before=foldChat(ch,u).state;
const answer=JSON.parse(p.at(-1)),corrected=structuredClone(answer);
const pay=corrected.commands.find(c=>c.type==='pay');pay.amount_cp=20;
for(const [mode,answers] of [['original',p],['nur-zahlenfehler-korrigiert',[JSON.stringify(corrected)]],['nur-registrierung',[JSON.stringify({...answer,commands:answer.commands.filter(c=>c.type==='guild.register')})]]]){
 const c=structuredClone(ch.slice(0,u));c.push(bare(ch[u]));c[u].is_system=false;const queue=[...answers],gaps=[];
 const r=await prepareGenerationAsync(c,content,{llm:async spec=>{if(!queue.length){gaps.push(spec.purpose);throw Error('kein weiteres Original');}return {content:queue.shift(),finish_reason:'stop'};}});
 const s=foldChat(c).state;console.log(JSON.stringify({mode,provided:answers,gaps,unused:queue.length,route:r.action,notice:r.notice,coinBefore:before.entities.pc.sheet.coin_cp,coinAfter:s.entities.pc.sheet.coin_cp,decisions:s.decisions.map(d=>[d.kind,d.status,d.id]),events:c[u].extra?.avereth?.events?.filter(e=>['coin.changed','guild.registered','cmd.resolved','decision.opened'].includes(e.t))}));
}
