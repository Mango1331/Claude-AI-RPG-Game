// Read-only views of each original chat. Use the evaluated run's own product functions.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const [dir,engine] = process.argv.slice(2);
const load=p=>import(pathToFileURL(path.resolve(engine,p)));
const {foldChat}=await load('src/host.js');
const {loadProductContent}=await load('tests/helpers.js');
const {availableActions}=await load('src/action_input.js');
const {boardHere,presentModel,paymentsModel,questsModel}=await load('src/ui/model/panes.js');
const {peopleModel}=await load('src/ui/model/people.js');
const {localOffers}=await load('src/trade_input.js');
const {carriedObjects,heldUnits}=await load('src/v4/trade.js');
const sceneModule=fs.existsSync(path.resolve(engine,'src/v4/scene_effects.js')) ? await load('src/v4/scene_effects.js') : null;
const content=await loadProductContent();
// For the regular arm use the same analytical denominator as K for local report rows.
// It executes those rows in order and has no inferred-arrival resolver.
const localReport = sceneModule?.localSceneDelta || (d=>!['time','arrive','overreach','place.reported','dungeon','area','guild.branch'].includes(d.type)
    && !(['person.new','creature.new'].includes(d.type) && d.present===false));
const chat=fs.readFileSync(path.join(dir,'chat.jsonl'),'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).filter(m=>!m.chat_metadata);
const ui=[],tech=[],tactics=[];
const ev=(m)=>m?.extra?.avereth?.events||[];
function afford(s) {
    const sh=s.entities?.pc?.sheet || {};
    const people=peopleModel(s,content).map(({id,label,kind,role,dead,actions})=>({id,label,kind,role,dead,
        talk:actions.talk,trade:actions.trade,offers:actions.trade?localOffers(s,id).map(o=>o.id):[],attack:actions.attack}));
    const {ground,features}=presentModel(s,content);
    return {scene:s.scene.at, people,board:boardHere(s),combat:s.encounter?.current||null,
        attackTargets:availableActions(s,content).targets.map(t=>t.id),ground,features,
        coin:sh.coin_cp??null,class:sh.class_id??sh.class??null,skills:Object.keys(sh.skills||{}),level:sh.level??null,
        held:s.entities.pc?.sheet ? carriedObjects(s,content).map(o=>[o.id,o.name,heldUnits(s,o.id)]) : [],
        quests:Object.values(s.quests||{}).map(q=>[q.id,q.title,q.status]),payments:paymentsModel(s,content),
        party:Object.entries(s.party?.members||{}).map(([id,m])=>[id,m.mode]),minute:s.clock.minute};
}
for(let i=0;i<chat.length;i++){
    const m=chat[i]; if(!m.is_user)continue;
    const rx=chat[i+1]&&!chat[i+1].is_user?chat[i+1]:null;
    const before=foldChat(chat.slice(0,i)).state,player=foldChat(chat.slice(0,i+1)).state;
    const after=rx?foldChat(chat.slice(0,i+2)).state:player;
    const turn=ui.length+1;
    const y=rx?.extra?.avereth||{}, xs=y.extraction?.raw?.deltas||[],rejections=ev(rx).filter(e=>e.t==='delta.rejected').map(e=>e.d);
    const outcome=ev(m).find(e=>e.t==='outcome.recorded')?.d?.outcome||{};
    const visitEnabled=!!(outcome.auth?.c || outcome.c) && player.meta.ruleset>=2;
    const steps=sceneModule?.sceneSteps?.(xs,player.scene.at,player,content,visitEnabled) || xs.filter(d=>d&&typeof d==='object').map(d=>({d}));
    const checkRows=(m,record)=>ev(m).filter(e=>e.t==='check.recorded'&&e.d.search).map(e=>({record,...e.d}));
    ui.push({turn,after:afford(after),beforeCoin:before.entities?.pc?.sheet?.coin_cp??null,
        playedMinutes:after.clock.minute-before.clock.minute,
        receipts:[...ev(m),...ev(rx)].filter(e=>['coin.changed','object.transferred','object.taken','quest.accepted','party.joined','party.member','party.agreement','quest.completed','creation.class_selected','creation.skills_selected'].includes(e.t))});
    const sh=after.entities?.pc?.sheet;
    tactics.push({turn,carried:sh?carriedObjects(after,content).map(o=>[o.id,o.name,heldUnits(after,o.id)]):[],equipped:sh?.equipment??{},class:sh?.base_class??sh?.class_id??sh?.class??null,
        journal:sh?questsModel(after,content).map(q=>({id:q.id,ready:q.ready,readyText:q.readyText,goals:q.goals,partial:q.partial})):[],ground:presentModel(after,content).ground,targets:availableActions(after,content).targets,
        positions:after.scene.positions,awareness:after.scene.awareness,
        people:peopleModel(after,content).map(p=>({id:p.id,name:p.label,dead:p.dead,band:p.band,talk:p.actions.talk})),
        stats:sh?.stats??null,freePoints:sh?.free_points??null,contracts:Object.values(after.quests||{}).filter(q=>q.status==='active').map(q=>({id:q.id,progress:q.progress??null})),
        affordBlocked:rx?.extra?.avereth?.extraction?.status==='failed'});
    tech.push({turn,search:[...checkRows(m,'player'),...checkRows(rx,'reply')],resolved:ev(m).filter(e=>e.t==='cmd.resolved').map(e=>e.d),
        spawned:ev(m).filter(e=>e.t==='entity.created'&&e.d.entity?.source?.why==='hunt').map(e=>e.d.entity.id),
        playerEntered:ev(m).filter(e=>e.t==='scene.entered').map(e=>e.d.id),request:y.extraction?.llm?.map(x=>x.purpose)||[],
        extraction:y.extraction?.status||null,recovery:y.extraction?.recovery??null,rejections,
        travelTurn:!!(outcome.auth?.gos?.length||outcome.auth?.local?.length||xs.some(d=>d.type==='arrive')),
        steps:steps.map(r=>({seq:r.d.seq,type:r.d.type,eligible:localReport(r.d),provided:r.d.stop??null,
            effective:r.arrival?.seq??r.stop??null,problem:r.error??null,subject:r.subject?.seq??null,details:r.d})),
        from:before.scene.at,to:after.scene.at,visits:ev(rx).filter(e=>e.t==='scene.moved').map(e=>e.d),
        minutes:after.clock.minute-before.clock.minute});
}
for(const [file,rows] of [['affordances.jsonl',ui],['mechanics.jsonl',tech],['tactics.jsonl',tactics]])
    fs.writeFileSync(path.join(dir,file),rows.map(r=>JSON.stringify(r)).join('\n')+(rows.length?'\n':''));
