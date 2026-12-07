import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [root,output]=process.argv.slice(2);
const mod=rel=>import(pathToFileURL(path.resolve(root,rel)));
const {content,playTurn,EXTRACT}=await mod('tests/helpers/movement_chain.js');
const {foldChat,rec}=await mod('src/host.js');
const archive='testrun_10b/openrouter-20261207-codex-ab-architektur/ausgang/A0-19018-r1/chat.jsonl.xz';
const binary=execFileSync('git',['-C',root,'show','8d885047:'+archive],{maxBuffer:60e6});
const rows=execFileSync('xz',['-dc'],{input:binary,maxBuffer:160e6,encoding:'utf8'}).trim().split('\n').map(l=>JSON.parse(l)).filter(m=>'mes' in m);
const prefix=rows.slice(0,95), start=foldChat(prefix).state;
const q=Object.values(start.quests).find(q=>q.status==='active'&&q.objectives?.some(o=>o.block==='RECOVER'));
const a=start.anchors[q.anchors.a2], withId=structuredClone(q), a2=structuredClone(a);
const duplicate='quest.other_survey_contract';
withId.id=duplicate;withId.title='Survey Office record';a2.id='anchor.q.other_survey_contract.a2';a2.reserved='obj.q.other_survey_contract.a2';a2.owner.quest=duplicate;withId.anchors.a2=a2.id;
a2.spec.name='ivory survey strongbox';withId.objectives.find(o=>o.block==='RECOVER').what=a2.spec.name;
const seed=structuredClone(prefix);const r=rec(seed.at(-1));r.events.push({t:'scene.moved',d:{at:a.place,location:start.scene.location,with:[]}}, {t:'anchor.established',d:{anchor:a2,by:'test'}},{t:'quest.created',d:{quest:withId}});
const prereq=foldChat(seed);if(prereq.errors.length)throw Error(JSON.stringify(prereq.errors));
const attempted=[];
const difficulty=content.rules.checks.difficulty_scores,was=difficulty.moderate;difficulty.moderate=.0001;
try {
 for(const [focus,wanted] of [['ivory survey strongbox',a2.id],[a.spec.name,a.id],['strongbox',null],['whitewashed plaster',null]]){
  const text='I search for '+focus+'.';
  const trial=await playTurn(seed,text,'He examines the ground.',{plan:[{purpose:'plan',content:JSON.stringify({commands:[{seq:1,type:'activity',kind:'search',what:focus,minutes:null,until:null,quote:text}]})}],extract:[EXTRACT({expected:{1:{done:true}},deltas:[]})]});
  const after=foldChat(trial.chat),checks=rec(trial.chat[trial.u]).events.filter(e=>e.t==='check.recorded'&&e.d.search);
  const hits=[a.id,a2.id].filter(id=>after.state.anchors[id]?.bound?.self);
  attempted.push({focus,expectedAnchor:wanted,found:hits,correct:wanted?hits.length===1&&hits[0]===wanted:!hits.length,check:checks.map(e=>({roll:e.d.roll,success:e.d.success})),sameSave:JSON.stringify(after.state)===JSON.stringify(foldChat(JSON.parse(JSON.stringify(trial.chat))).state)});
 }
} finally { difficulty.moderate=was; }
fs.writeFileSync(output,JSON.stringify({sha:execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),sourceArchive:archive,variation:'Player teleported in synthetic prefix to real recovery site; second active recovery contract at that same site, independently named item. Succeeds at synthetic difficulty; no model calls.',attempted},null,2)+'\n');
