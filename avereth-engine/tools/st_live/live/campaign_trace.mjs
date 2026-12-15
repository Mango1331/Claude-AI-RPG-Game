import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {gzipSync,gunzipSync} from 'node:zlib';
import {ENGINE_VERSION, NARRATOR_CONTRACT_REVISION} from '../../../src/util.js';
import {PLANNER_VERSION} from '../../../src/v4/planner.js';
import {EXTRACTOR_VERSION} from '../../../src/v4/extract.js';
import {FORGE_VERSION} from '../../../src/v4/forge.js';
import {BOARD_VERSION} from '../../../src/v4/guild.js';
import {foldChat,messageEvents} from '../../../src/host.js';
import {ENGINE} from './lib.mjs';
import {WORLD_FILE} from './profile.mjs';
import {ST_COMMIT} from '../sandbox.mjs';
import {preset} from './desktop.mjs';
import {hash,safe} from './campaign_calls.mjs';

export function versions() {
    const file = f=>hash(fs.readFileSync(f,'utf8'));
    const tree = dir=>{
        const root=path.join(ENGINE,dir);
        return hash(fs.readdirSync(root,{recursive:true}).sort().filter(f=>fs.statSync(path.join(root,f)).isFile())
            .map(f=>[f.replaceAll('\\','/'),file(path.join(root,f))]));
    };
    return {engine:ENGINE_VERSION, src:tree('src'), content:tree('content'), regex:tree('regex'),
        host:file(path.join(ENGINE,'index.js')), style:file(path.join(ENGINE,'style.css')),
        lore:file(WORLD_FILE), preset:file(preset), st:ST_COMMIT,
        delta:JSON.parse(fs.readFileSync(path.join(ENGINE,'content/deltas.json'),'utf8')).version,
        forge:FORGE_VERSION, plan:PLANNER_VERSION, extract:EXTRACTOR_VERSION, board:BOARD_VERSION, narrator:NARRATOR_CONTRACT_REVISION};
}

export function commit() {
    return execFileSync('git',['rev-parse','HEAD'],{cwd:ENGINE,encoding:'utf8'}).trim();
}

function pick(o,keys) {
    return Object.fromEntries(keys.filter(k=>o?.[k]!==undefined).map(k=>[k,o[k]]));
}

// Keep active engine inputs, revisions and booked events. The live models,
// generated panels, per-call clocks, settings and ST account are not a save.
export function project(chat) {
    return chat.map(m=>{
        const r=m.extra?.avereth;
        const extra=pick(m.extra,['avereth_action_input','avereth_reply_parent']);
        if (r) extra.avereth={...pick(r,['v','build','input_hash','action_input_hash','text_hash','route']),
            events:(r.events || []).map(e=>{
                if (!['cmd.interpreted','extract.applied','extract.failed'].includes(e.t)) return e;
                const {ms,...d}=e.d;
                return {...e,d};
            })};
        return {...pick(m,['mes','avereth_unplayed','avereth_parent','avereth_fork','avereth_inactive']),
            is_user:!!m.is_user,is_system:!!m.is_system,swipe_id:m.swipe_id??0,extra};
    });
}

export function fold(chat) {
    const {state,errors}=foldChat(chat);
    if (errors.length || chat.flatMap(messageEvents).filter(e=>e.t==='campaign.started').length!==1)
        throw Error('invalid campaign or fold');
    return hash(state);
}

export function delta(old,chat) {
    let from=0;
    while (from<old.length && from<chat.length && hash(old[from])===hash(chat[from])) from++;
    return {from,tail:chat.slice(from)};
}

export function compare(kind,expected,actual) {
    if (hash(actual)!==hash(expected)) throw Error('divergent '+kind+' ['+hash(expected).slice(0,10)+' / '+hash(actual).slice(0,10)+']');
}

// A large prompt segment is written once. References only point backwards
// within this recording. The digest chain always covers the expanded form.
export function segments(record,seen,reading=false) {
    const row=structuredClone(record);
    for (const call of row.calls || []) for (const m of call.request.messages) {
        if (reading && m.content?.segment) {
            const text=seen.get(m.content.segment);
            if (!text) throw Error('missing prompt segment');
            m.content=text;
        } else if (typeof m.content==='string' && m.content.length>1024) {
            const id=hash(m.content);
            if (!reading && seen.has(id)) m.content={segment:id};
            else seen.set(id,reading?m.content:true);
        }
    }
    return row;
}

export function append(file,record,key,seen) {
    const bytes=gzipSync(JSON.stringify(segments(safe(record,key),seen))+'\n');
    fs.writeFileSync(file,bytes,{flag:record.type==='start'?'wx':'a',mode:0o600,flush:true});
}

export function read(file) {
    const seen=new Map();
    const [head,...rows]=gunzipSync(fs.readFileSync(file)).toString().trim().split('\n').map(line=>segments(JSON.parse(line),seen,true));
    if (head.format!=='avereth-stage-1' || head.type!=='start') throw Error('unknown recording');
    const end=rows.at(-1)?.type==='end'?rows.pop():null;
    return {head,steps:rows,end};
}

export function audit({head,steps,end},partial=false) {
    if (!/^[0-9a-f-]{36}$/.test(head.campaign.id)) throw Error('invalid campaign identity');
    compare('product and contracts',head.versions,versions());
    let last=hash(head), chat=head.opening;
    const byRole=Object.create(null),totals={calls:0,tokens:0,usd:0};
    compare('opening',head.state,fold(chat));
    for (const [i,s] of steps.entries()) {
        const id=head.campaign.id+'/'+(i+1);
        if (s.type!=='step' || s.id!==id || s.previous!==last || !s.saved || s.patch.from>chat.length)
            throw Error('broken checkpoint '+id);
        for (const [n,c] of s.calls.entries()) {
            if (c.id!==id+'/'+n || !c.role || !Array.isArray(c.request.messages) || typeof c.response?.text!=='string' ||
                !Number.isSafeInteger(c.response.tokens) || !Number.isFinite(c.response.usd)) throw Error('broken response '+id);
            const meter=byRole[c.role]??={calls:0,tokens:0,usd:0};
            meter.calls++;
            meter.tokens+=c.response.tokens;
            meter.usd+=c.response.usd;
            totals.calls++;
            totals.tokens+=c.response.tokens;
            totals.usd+=c.response.usd;
        }
        chat=chat.slice(0,s.patch.from).concat(s.patch.tail);
        compare('revision '+id,s.revision,hash(chat));
        compare('fold '+id,s.state,fold(chat));
        last=hash(s);
    }
    if (end) compare('end',end,{type:'end',last,totals,state:fold(chat)});
    else if (!partial) throw Error('incomplete recording');
    const events={};
    for (const e of chat.flatMap(messageEvents)) events[e.t]=(events[e.t]||0)+1;
    return {campaign:head.campaign.id,complete:!!end,steps:steps.length,
        local:steps.filter(s=>s.local).length,inputs:steps.reduce((n,s)=>n+s.inputs.length,0),
        byRole,totals,events,revision:hash(chat),state:fold(chat)};
}
