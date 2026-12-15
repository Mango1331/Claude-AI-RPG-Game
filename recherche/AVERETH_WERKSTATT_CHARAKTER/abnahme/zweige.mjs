// node zweige.mjs /pfad/zum/avereth-engine  ·  no network or access to ST
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]);
const load=f=>import(pathToFileURL(resolve(root,f+'.js')));
const {loadProductContent}=await load('tests/helpers');
const {reconcileRevisions,previousRevision}=await load('src/v4/revisions');
const {foldChat}=await load('src/host');
const {atelierModel}=await load('src/ui/stage/atelier/model');
const {scribe}=await load('src/ui/stage/atelier/buch');
const archive=JSON.parse(gunzipSync(readFileSync(resolve(root,'tests/ui/fixtures/scenarios.json.gz')))).scenarios.s10_charakter.chat;
const content=await loadProductContent();
const local=new Map();
Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)}});
const book=scribe({action:(key,text,cls,attrs)=>attrs,pressed:b=>String(b),hint:()=>''});
function read(chat,profile){
    const {state,failures}=foldChat(chat);
    const model=atelierModel({state,chat,content,profile,historyEnd:failures[0]?.index});
    book.init(model);
    return model.book.flatMap(b=>b.rows);
}
for(const mode of ['edit','swipe','regenerate']){
    let chat=structuredClone(archive);
    reconcileRevisions(chat);
    const rows=read(chat,mode);
    const keys=[46,84,86].map(n=>rows.find(e=>e.n===n).id);
    const check=values=>assert.deepEqual(keys.map(id=>book.mark(id).trim()==='true'),values);
    check([false,false,false]);
    for(const k of keys)book.command('keep',k);
    check([true,true,true]);
    const original=structuredClone(chat[82]),old=previousRevision(chat[82]);
    if(mode==='swipe')chat[82].swipe_id++;
    if(mode==='edit')chat[82].mes+=' (edit)';
    if(mode==='regenerate')chat[82]={mes:'New reply',is_user:false,extra:{}};
    reconcileRevisions(chat,82,old);
    assert.ok(chat[83].avereth_inactive && chat[85].avereth_inactive);
    chat=JSON.parse(JSON.stringify(chat));
    reconcileRevisions(chat);
    assert.ok(!read(chat,mode).some(e=>e.n>83));
    check([true,false,false]);
    chat[82]=original;
    reconcileRevisions(chat);
    read(chat,mode);check([true,true,true]);
    read(chat,'other');check([false,false,false]);
    console.log(mode,'OK · M46, M84, M86 · branch, reload, restore, separate campaign');
}
