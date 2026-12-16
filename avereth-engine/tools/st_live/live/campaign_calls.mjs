import {createHash, randomUUID} from 'node:crypto';
import http from 'node:http';
import {roleOf} from './calls.mjs';

export const hash = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const keys = ['messages','max_tokens','temperature','top_p','top_k','min_p','frequency_penalty','presence_penalty',
    'repetition_penalty','seed','stop','response_format','reasoning','reasoning_effort','thinking'];
const positive = x => Number.isFinite(x) && x>0;
const integer = x => Number.isSafeInteger(x) && x>0;
const cost = x => Number.isFinite(x) && x>=0;

export function safe(data, key) {
    const text = JSON.stringify(data);
    if ((key && text.includes(key)) || /sk-or-v1-|Bearer [\w.-]{16,}|-----BEGIN .*PRIVATE KEY/.test(text))
        throw Error('possible secret, recording stopped');
    return data;
}

export function limits(config) {
    const {maxCalls,maxTokens,maxUsd,models}=config || {};
    if (!integer(maxCalls) || !integer(maxTokens) || !positive(maxUsd) || !models?.player || !models?.narrator)
        throw Error('explicit budget and models required');
    for (const [role,m] of Object.entries(models)) {
        if (!['player','narrator','plan','extract','interpret','forge','forge_repair','party_decision'].includes(role) || !/^[\w.-]+\/[\w.:-]+$/.test(m?.id) ||
            !positive(m.usdPerCall) || !integer(m.tokensPerCall) || !positive(priceCap(m).max_price.prompt)) throw Error('invalid model limits');
    }
    return {maxCalls,maxTokens,maxUsd,models:Object.fromEntries(Object.entries(models).map(([role,m])=>
        [role,{id:m.id,usdPerCall:m.usdPerCall,tokensPerCall:m.tokensPerCall}]))};
}

// One ledger for the player, ST and all auxiliary and repair calls. Debit the
// full approved per-request ceiling *before* dispatch. Never retry a failure.
export function priceCap(model) {
    // OpenRouter quotes prompt and completion per million tokens.
    const perMillion=model.usdPerCall*1e6/model.tokensPerCall;
    return {allow_fallbacks:false,max_price:{prompt:perMillion,completion:perMillion,request:0}};
}

export function validateCharge(m,r) {
    if (r.model!==m.id || r.finish!=='stop' || !integer(r.input) || !integer(r.output) || r.input+r.output!==r.tokens)
        throw Error('unexpected provider model or inconsistent usage');
    if (!cost(r.usd) || r.usd>m.usdPerCall || r.tokens>m.tokensPerCall)
        throw Error('missing cost or exceeded reservation');
}

export function liveBudget(config) {
    const budget=limits(config);
    for (const role of ['plan','extract','party_decision','forge','forge_repair','interpret'])
        if (!budget.models[role]) throw Error('missing campaign role '+role);
    if (!integer(config.maxInputs) || !integer(config.steps) || config.maxInputs>config.steps)
        throw Error('invalid input or step limit');
    if (Object.values(budget.models).some(m=>m.tokensPerCall>budget.maxTokens || m.usdPerCall>budget.maxUsd))
        throw Error('single reservation exceeds total budget');
    return {...budget,maxInputs:config.maxInputs,steps:config.steps};
}

export class Tape {
    constructor({config, liveKey, stub, beforeDispatch=()=>{}}={}) {
        this.config=config;
        this.key=liveKey;
        this.stub=stub;
        this.beforeDispatch=beforeDispatch;
        this.totals={calls:0,tokens:0,usd:0};
    }
    begin(id,expected) {
        this.check();
        this.id=id;
        this.expected=expected;
        this.calls=[];
    }
    check() {
        if (this.fault) throw this.fault;
        if (this.pending) throw Error('request still pending');
    }
    end() {
        this.check();
        if (this.expected && this.calls.length!==this.expected.length) throw Error('unused recorded response at '+this.id);
        this.id=null;
        return this.calls;
    }
    async answer(body,role=roleOf(body,true)) {
        try {
            this.check();
            if (!this.id || !Array.isArray(body.messages) || body.stream) throw Error('unexpected request');
            this.pending=true;
            const request=safe(Object.fromEntries(keys.filter(k=>body[k]!==undefined).map(k=>[k,body[k]])),this.key);
            const ref={id:this.id+'/'+this.calls.length,role,request};
            let entry;
            if (this.expected) {
                entry=this.expected[this.calls.length];
                if (!entry || hash(ref)!==hash({id:entry.id,role:entry.role,request:entry.request}) ||
                    typeof entry.response?.text !== 'string') throw Error('missing or mismatched response '+ref.id+' '+role);
            } else {
                if (!this.stub && !this.key) throw Error('offline: missing response '+ref.id);
                if (role==='other' || role==='board') throw Error('unapproved role '+role);
                const model=this.stub ? 'stub-model' : this.reserve(role,request);
                if (!this.stub) this.beforeDispatch({id:ref.id,role,reserved:this.config.models[role]});
                const url=this.stub ? this.stub.url+'/chat/completions' : 'https://openrouter.ai/api/v1/chat/completions';
                const provider=this.stub ? undefined : priceCap(this.config.models[role]);
                const start=performance.now();
                const r=await fetch(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(90000),
                    headers:{'content-type':'application/json',...(!this.stub ? {authorization:'Bearer '+this.key} : {})},
                    body:JSON.stringify({...request,model,...(!this.stub ? {provider,usage:{include:true}} : {})})});
                if (!r.ok) throw Error('provider status '+r.status);
                const {choices,usage,model:actual,id:generation,provider:servedBy}=await r.json();
                const ms=Math.round(performance.now()-start);
                const text=choices?.[0]?.message?.content;
                if (typeof text!=='string' || !text.trim() || choices[0].finish_reason!=='stop' || !integer(usage?.total_tokens))
                    throw Error('incomplete provider response or missing usage');
                const response={text,model:actual,ms,...(!this.stub ? {generation,servedBy} : {}),finish:choices[0].finish_reason,
                    input:usage.prompt_tokens,output:usage.completion_tokens,tokens:usage.total_tokens,usd:this.stub?0:usage.cost};
                if (!this.stub) validateCharge(this.config.models[role],response);
                entry=safe({...ref,model,response},this.key);
            }
            const {response}=entry;
            if (!integer(response.tokens) || !cost(response.usd)) throw Error('invalid recorded usage');
            this.totals.calls++;
            this.totals.tokens+=response.tokens;
            this.totals.usd+=response.usd;
            this.calls.push(entry);
            return response;
        } catch (e) { this.fault ||= e; throw e; }
        finally { this.pending=false; }
    }
    reserve(role,request) {
        return reserve(this.config,this.totals,role,request);
    }
}

export function reserve(c,u,role,request) {
    const m=Object.hasOwn(c.models,role) && c.models[role];
    if (!m || !integer(request.max_tokens) || request.max_tokens>=m.tokensPerCall ||
        Buffer.byteLength(JSON.stringify(request.messages))+request.max_tokens+64*request.messages.length>m.tokensPerCall ||
        u.calls+1>c.maxCalls || u.tokens+m.tokensPerCall>c.maxTokens || u.usd+m.usdPerCall>c.maxUsd)
        throw Error('unapproved role or insufficient budget for '+role);
    return m.id;
}

// ST only sees a nonce-scoped loopback endpoint. No proxy credentials,
// cookies, arbitrary headers or URLs cross this boundary.
export async function gateway(tape) {
    const prefix='/'+randomUUID()+'/v1';
    const server=http.createServer(async(req,res)=>{
        const send=(status,body)=>{
            res.writeHead(status,{'content-type':'application/json'});
            res.end(JSON.stringify(body));
        };
        if (req.method==='GET' && req.url===prefix+'/models') return send(200,{object:'list',data:[{id:'stub-model',object:'model'}]});
        if (req.method!=='POST' || req.url!==prefix+'/chat/completions') return send(404,{});
        try {
            let raw='';
            req.setEncoding('utf8');
            for await (const part of req) {
                raw+=part;
                if (raw.length>8e6) throw Error('oversize request');
            }
            const body=JSON.parse(raw);
            const role=roleOf(body,true);
            if (role==='player') throw Error('unexpected player request from host');
            const r=await tape.answer(body,role);
            send(200,{id:'campaign-'+tape.totals.calls,object:'chat.completion',model:'stub-model',
                choices:[{index:0,message:{role:'assistant',content:r.text},finish_reason:r.finish}],
                usage:{prompt_tokens:r.input,completion_tokens:r.output,total_tokens:r.tokens}});
        } catch (e) {
            tape.fault ||= e;
            send(502,{error:{message:'recording interrupted'}});
        }
    });
    await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
    return {url:'http://127.0.0.1:'+server.address().port+prefix,close:()=>new Promise(ok=>server.close(ok))};
}
