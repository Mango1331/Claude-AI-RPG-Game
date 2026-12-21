// From avereth-engine: node <path>/anschluss.mjs <path to W3 kampagnen>
// Only original saves and recorded extractions, no service. Message numbers start at 0.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const load=p=>import(resolve(p));
const {foldChat}=await load('src/host.js');
const {loadProductContent}=await load('tests/helpers.js');
const {applyEvent}=await load('src/state.js');
const {playerTurn}=await load('src/engine.js');
const {applyWorld}=await load('src/v4/world.js');
const c=await loadProductContent();
const archive=name=>gunzipSync(readFileSync(resolve(process.argv[2],name,'tape.jsonl.gz.raw.jsonl.gz'))).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const fold=(chat,i)=>foldChat(chat.slice(0,i+1)).state;
const book=(s,events)=>{for(const e of events)applyEvent(s,e);return s;};
const reload=s=>JSON.parse(JSON.stringify(s));

const {validateState}=await load('src/validate.js');
const {partyControl,partyControls}=await load('src/v4/party_actions.js');
const {turnPanel}=await load('src/display.js');
const {statusModel}=await load('src/ui/model/status.js');
const {tradeOf}=await load('src/v4/counter.js');
const {bookOf,tradeDraft,tradeCommands,boundTradeCommand}=await load('src/trade_input.js');
const {resolveCommands}=await load('src/v4/commands.js');
const {atlasPlaces}=await load('src/v4/geography.js');
const {huntingGrounds}=await load('src/ui/stage/world/grounds.js');
const {rangePreview}=await load('src/v4/ranges.js');
const valid=s=>assert.deepEqual(validateState(s,c),[]);
const log=x=>console.log(JSON.stringify(x));
const refold=(before,r)=>{
    const after=book(reload(before),reload(r.events));
    assert.deepEqual(after,reload(r.state));
    valid(after);
    return after;
};

const db={};
for(const id of atlasPlaces.keys()) {
    const p=rangePreview(id);
    if(p) db[id]={id,n:p.name,guide:true};
}
const model={db,visited:new Set(['all']),chain:()=>['world','all']};
const list=f=>huntingGrounds(model,c,'all',f).map(x=>x.id);
const E=list({rank:'E'}),packs=new Set(list({sign:'pack'})),mixed=E.filter(id=>packs.has(id)),qualified=list({rank:'E',sign:'pack'});
log({Atlas:'Kontrollprojektion aller öffentlichen Profile, keine freigeschaltete Karte',total:Object.keys(db).length,
    E:E.length,E_and_any_pack:mixed.length,E_pack:qualified.length,excluded:mixed.filter(id=>!qualified.includes(id))});
assert.deepEqual([E.length,mixed.length,qualified.length],[148,132,99]);

const f=archive('Flint'),friend='npc.foray.22';
const b=fold(f,102);
const retreat=playerTurn(b,c,f[103].mes,{intent:{kind:'flee',together:true},c:true});
let s=refold(b,retreat);
const foe=s.party.members[friend].lastContact.danger[0];
assert.deepEqual(retreat.outcome.ended.escaped,['pc']);
assert.equal(retreat.outcome.records.at(-1).escape.roll,65);
log({Flint:103,lastContact:s.party.members[friend].lastContact,roll:retreat.outcome.records.at(-1),panel:turnPanel(s,c),original104:fold(f,104).scene.present});
// Use recorded player and local events past the split. Re-apply all available
// original extractor deltas instead of the resulting recorded world events.
for(let i=104;i<=118;i++){
    const m=f[i],rec=m.extra.avereth,raw=rec?.extraction?.raw;
    if(m.is_user||!raw) {
        s=book(reload(s),rec?.events||[]);
        valid(s);
    } else {
        const x=applyWorld(s,c,raw,{msg:i,prose:m.mes});
        s=refold(s,x);
        log({Flint:i,reapplied:true,at:s.scene.at,present:s.scene.present,rejected:x.rejected.map(t=>t.rule),snaps:x.snaps,corrections:x.corrections});
    }
    assert.ok(!s.scene.present.includes(friend));
    assert.equal(s.party.members[friend].mode,'wait');
}
assert.ok(s.scene.present.includes(foe));
assert.equal(s.entities[foe].profile.hp,360);
log({Flint:118,foe,hp:s.entities[foe].profile.hp,HUD:statusModel(s,c).party.find(o=>o.id===friend)});
const hit={kind:'attack',skill:'mage.flame_lance',target:foe};
const step=(s,intent)=>refold(s,playerTurn(s,c,'',{intent,c:true}));
let a=reload(s);
for(let i=0;i<8;i++){
    a=step(a,hit);
    log({Flint:'Kontrolle ab M118, Flame Lance',round:i+1,hero:a.entities.pc.sheet.hp,boss:a.encounter?.combatants[foe].current.hp??a.entities[foe].profile.hp,osric:a.scene.present.includes(friend)});
    if(!a.encounter)break;
}
assert.equal(a.entities.pc.status,'dead');
assert.ok(!a.scene.present.includes(friend));
const again=step(step(s,hit),{kind:'flee'});
log({Flint:'Erneuter Rückzug nach 1 Angriff',pcEscaped:again.last.outcome.ended?.pc_escaped,pcHP:again.entities.pc.sheet.hp,osric:again.scene.present.includes(friend)});
assert.ok(!again.scene.present.includes(friend));
// Separate branch, only artificial condition: a wounded boss, no free kill.
const branch=reload(s);
branch.entities[foe].profile.hp=1;
const won=step(branch,hit);
assert.equal(won.entities[foe].status,'dead');
assert.ok(won.scene.present.includes(friend));
assert.equal(won.party.members[friend].mode,'wait');
const follow=partyControls(won,c).find(x=>x.act==='follow' && x.ref===friend);
assert.ok(follow);
const result=await partyControl(won,c,{...follow,source:'#party follow '+friend});
const together=book(reload(won),result.events);
valid(together);
assert.equal(together.party.members[friend].mode,'follow');
assert.equal(together.party.members[friend].lastContact,null);
assert.equal(s.entities[friend].sheet.xp,together.entities[friend].sheet.xp);
log({Flint:'Kontrollzweig mit 1 Boss-HP vor dem Angriff',present:won.scene.present,mode:won.party.members[friend].mode,action:follow,after:together.party.members[friend].mode,osricXP:together.entities[friend].sheet.xp});

const k=archive('Kite'),gold=s=>s.entities.pc.sheet.gold;
for (const i of [16,18,34,36,50,114]){
    const m=k[i],pre=fold(k,i-1);
    const r=applyWorld(pre,c,m.extra.avereth.extraction.raw,{msg:i,prose:m.mes});
    const post=refold(pre,r);
    if(i===16){
        assert.equal(post.entities['npc.ludger_garside'].trade,'loot');
        log({Kite:i,reportedTrade:post.entities['npc.ludger_garside'].trade,originalTrade:fold(k,i).entities['npc.ludger_garside'].trade??null});
        continue;
    }
    const o=r.events.find(e=>e.t==='offer.created' && e.d.offer.bid).d.offer;
    const shown=bookOf(post,c).find(row=>row.offer===o.id);
    log({Kite:i,buyer:o.seller,trade:tradeOf(post,o.seller,c),terms:o.terms,original:fold(k,i).offers[o.id].price_gold,
        booked:o.price_gold,shown:shown?.price,notice:r.system.filter(x=>x.startsWith('CONFIRMED PRICE'))});
    assert.equal(gold(post),gold(pre));
    assert.equal(o.price_gold,({18:12,34:10,36:14,50:10,114:40})[i]);
    if(i===36){assert.notEqual(o.terms,'firm');continue}
    assert.equal(shown.price,o.price_gold);
    if(i===34)continue;
    const draft={kind:'trade.accept',party:o.seller,offer:o.id,rows:o.lines.map(l=>({id:l.id,units:l.qty}))};
    const {selection,label}=tradeDraft(post,c,draft);
    assert.equal(selection.total_gold,shown.price);
    const commands=tradeCommands(selection).map(command=>boundTradeCommand(selection,command,label));
    const state=reload(post),events=[];
    const emit=e=>{events.push(e);applyEvent(state,e)};
    emit({t:'turn.begun',d:{turn:state.turn+1,input:label}});
    resolveCommands(state,c,commands,emit,{c:true,msg:i+1,text:label});
    const after=refold(post,{events,state});
    assert.equal(gold(after)-gold(post),shown.price);
    assert.ok(!tradeDraft(after,c,draft).ok);
    for(const l of o.lines)assert.equal(after.objects[l.object].holder.entity,o.seller);
    log({Kite:i+1,control:'isolierte UI-Annahme des angepassten Gebots',label,before:gold(post),after:gold(after),objects:o.lines.map(l=>l.object)});
}
