// Offline. Reale und kontrafaktische Lesungen laufen auf getrennten Chatkopien.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { gunzipSync } from 'node:zlib'

assert(process.argv[2], 'node replay.mjs /pfad/zu/avereth-engine [IrisR]')
const engine = resolve(process.argv[2])
const root = fileURLToPath(new URL('../', import.meta.url))
const archive = resolve(root, 'kampagnen/IrisR')
const run = resolve(process.argv[3] || (existsSync(archive) ? archive : resolve(root, 'IrisR')))
const sha = data => createHash('sha256').update(data).digest('hex')
const tree = dir => {
    const files = readdirSync(dir, {recursive:true}).sort().filter(f => statSync(resolve(dir,f)).isFile())
    return sha(JSON.stringify(files.map(f => [f.replaceAll('\\','/'), sha(readFileSync(resolve(dir,f)))])))
}
const hashes = {src:tree(resolve(engine,'src')), content:tree(resolve(engine,'content'))}
assert.equal(hashes.src, 'a860a96c149538dc700d12cdadf6e68cf0b2dab806511b892d3ea2c22f07353e', 'src von 1e330921 erforderlich')
assert.equal(hashes.content, '644d1e6e9a5f7cc02eb094b4f894a294e1cc02b494f0bb8ec426c69f692de064', 'content von 1e330921 erforderlich')
function rows(name) {
    const path = resolve(run,name)
    const bytes = readFileSync(existsSync(path) ? path : path + '.gz')
    const plain = bytes[0]===31 && bytes[1]===139 ? gunzipSync(bytes) : bytes
    hashes[name] = sha(plain)
    return plain.toString('utf8').trim().split('\n').map(line => JSON.parse(line))
}
const tape = rows('tape.jsonl.gz')
const chat = rows('tape.jsonl.gz.raw.jsonl').slice(1)
const receipts = rows('tape.jsonl.gz.raw.jsonl.receipts')
const calls = s => receipts.filter(r => r.id.startsWith(tape[s].id+'/'))
assert.equal(tape[0].commit, '82df5df709c000f157ce23e7cf9782e1744488b3')
const mod = file => import(pathToFileURL(resolve(engine,'src',file)).href)
const {foldChat, messageEvents} = await mod('host.js')
const {validateState} = await mod('validate.js')
const {loadContentPack} = await mod('content.js')
const {extractJsonObject} = await mod('v4/json.js')
const {negotiators, reactionError} = await mod('v4/surrender.js')
const {reopenExtraction, rereadableReply, runExtraction, extractionRequest} = await mod('v4/runtime.js')
const c = await loadContentPack(async name => JSON.parse(readFileSync(resolve(engine,'content',name),'utf8')))
const id = 44
const cut = i => structuredClone(chat.slice(0,i+1))
const tags = m => messageEvents(m).map(e => e.t)
function checked(copy) {
    const {state,errors} = foldChat(copy)
    assert.deepEqual(errors, [])
    assert.deepEqual(validateState(state,c), [])
    assert.equal(JSON.stringify(foldChat(JSON.parse(JSON.stringify(copy))).state), JSON.stringify(state))
    return state
}
const before = checked(cut(43))
const offer = before.encounter.negotiation
const tusk = 'obj.loot.old_boar.tusk.f'
assert.deepEqual(offer.terms.map(({object,qty,mode}) => [object,qty,mode]), [['coin',50,'offer'],[tusk,2,'offer']])
assert.deepEqual(offer.released, [])
assert.deepEqual(negotiators(before).map(n => n.id), [offer.target])
assert.deepEqual(tags(chat[id]), ['extract.failed'])
const failed = checked(cut(44))
assert.deepEqual(failed, {...before,last:{...before.last,extract_error:chat[id].extra.avereth.extraction.error}})
assert.deepEqual(checked(cut(46)), failed)
const rx = calls(6).filter(r => r.role==='extract')
assert.equal(rx.length,2)
assert.deepEqual(rx[0].request,rx[1].request)
assert.equal(rx[0].response.text,rx[1].response.text)
assert(rx.every(r => r.response.finish==='stop'))
const meta = chat[id].extra.avereth.extraction
const prose = chat[id].mes
const original = extractJsonObject(rx[0].response.text).value
assert.equal(original.offer,offer.id)
assert.equal(original.choice,'accept')
assert.equal(original.speaker,offer.target)
assert.deepEqual(original.members.map(m => m.id), [offer.target])
assert.deepEqual(original.terms,[])

// Nur die beiden Zitatfelder aus der unveränderten Narration befüllen.
const evidence = prose.split('\n').at(-1)
assert.equal(evidence, 'The robber accepts the offer.')
assert.equal(prose.split(evidence).length,2)
const fixed = {...original, evidence, members:[{...original.members[0], evidence}]}
const fixedText = rx[0].response.text
    .replace(JSON.stringify(original.evidence), JSON.stringify(evidence))
    .replace(JSON.stringify(original.members[0].evidence), JSON.stringify(evidence))
assert.deepEqual(extractJsonObject(fixedText).value,fixed)
const long = prose.slice(prose.indexOf('"Tusks I can sell.'))
assert.equal(long.replaceAll('\n\n',' '),original.evidence)
assert.equal(long.split('\n\n')[0]+' ... '+evidence,original.members[0].evidence)
assert(!prose.includes(original.evidence))
assert(!prose.includes(original.members[0].evidence))
const check = r => reactionError(before,c,r,prose)
const validation = {
    beideOriginale:rx.map(r => check(extractJsonObject(r.response.text).value)),
    langerOriginalabschnittMitUmbruechenUndKurzerTeilnehmerbeleg:check({...fixed,evidence:long}),
    nurHauptbelegErsetzt:check({...original,evidence}),
    beideBelegeErsetzt:check(fixed)
}
assert.deepEqual(validation.beideOriginale,[meta.error,meta.error])
assert.equal(validation.langerOriginalabschnittMitUmbruechenUndKurzerTeilnehmerbeleg,'Quote the identified speaker actually accepting or refusing this offer.')
assert.equal(validation.nurHauptbelegErsetzt,'Unknown participant or missing literal evidence.')
assert.equal(validation.beideBelegeErsetzt,null)

function summary(state) {
    const {hp,gold,xp,inventory} = state.entities.pc.sheet
    const coin = state.objects['obj.surrender_coin_t21']
    return {turn:state.turn, minute:state.clock.minute, rng:state.rng.n, hp,gold,xp,
        mode:state.mode, negotiation:state.encounter?.negotiation?.stage ?? null,
        end:state.last.outcome.ended?.reason ?? null, dead:!!state.last.outcome.ended?.pc_dead,
        xpAwarded:state.last.outcome.ended?.xp_awarded ?? null,
        oldTusks:[state.objects[tusk].holder.entity,state.objects[tusk].qty],
        ordinaryTusks:inventory['obj.loot.boar.tusk.f'], pouch:inventory.small_pouch,
        transferredCoin:coin ? [coin.holder.entity,coin.qty] : null}
}
async function replay(last, corrected) {
    const copy = cut(last)
    assert.equal(rereadableReply(copy),id)
    assert(reopenExtraction(copy,id,c))
    const req = extractionRequest(copy,id,c)
    assert(req.negotiation)
    assert.deepEqual(req.messages,rx[0].request.messages)
    const requests = []
    const result = await runExtraction(copy,id,c,async m => {
        const n = requests.push(m)-1
        const reply = rx[n].response
        return {content:corrected ? fixedText : reply.text, finish_reason:reply.finish}
    })
    assert.deepEqual(requests.map(m=>m.purpose),corrected ? ['extract'] : ['extract','extract_emergency'])
    requests.forEach((m,i) => {
        assert.deepEqual(m.messages,rx[i].request.messages)
        assert.equal(m.maxTokens,rx[i].request.max_tokens)
        assert.equal(m.temperature,rx[i].request.temperature)
    })
    const state = checked(copy)
    const events = tags(copy[id])
    assert.equal(result.applied,corrected)
    if (!corrected) {
        assert.equal(result.failed,meta.error)
        assert.deepEqual(events,['extract.failed'])
        assert.deepEqual(state,failed)
    } else {
        assert.deepEqual(summary(state), {...summary(before),gold:0,mode:'story',negotiation:null,
            end:'negotiated',xpAwarded:0,oldTusks:[offer.target,2],transferredCoin:[offer.target,50]})
        assert.equal(state.encounter,null)
        assert.equal(events.filter(t => t==='transaction.completed').length,1)
        assert.equal(events.filter(t => t==='object.moved').length,1)
        assert.equal(events.at(-1),'extract.applied')
        assert.equal(reopenExtraction(copy,id,c),false)
    }
    return {result,events,state:summary(state),stateSha256:sha(JSON.stringify(state))}
}
const asSent = await replay(44,false)
assert.equal(asSent.stateSha256,tape[6].state)
const after44 = await replay(44,true)
const after46 = await replay(46,true)
assert.deepEqual(after44,after46)

// Die Schaltfläche im Text und die anklickbaren Elemente im Runner getrennt prüfen.
const screens = []
for (let s=7; s<=13; s++) {
    const [p,...other] = calls(s)
    assert.equal(p.role,'player')
    const {screen} = JSON.parse(p.request.messages.at(-1).content)
    const action = tape[s].action
    const visible = screen.panel.includes('Apply again')
    const clickable = screen.controls.some(k => k.label.includes('Apply again'))
    assert(visible && !clickable)
    if (action.kind==='click') assert.equal(screen.controls.find(k=>k.key===action.key).label,action.label)
    if (s<13) assert.equal(tape[s].state,tape[6].state)
    screens.push({step:s,visible,clickable,action:action.label ?? action.text,roles:other.map(r=>r.role)})
}
assert.equal(tape[8].revision,tape[9].revision)
assert.equal(calls(9).length,1)
const plans = calls(8).filter(r=>r.role==='plan').map(r=>r.response)
assert.equal(plans[0].finish,'length')
assert.equal(plans[0].text,'')
const command = extractJsonObject(plans[1].text).value.commands[0]
assert.equal(command.type,'surrender')
assert.deepEqual([tags(chat[45]),tags(chat[46])],[[],[]])
assert(chat[46].mes.includes('Response pending. Regenerate or end negotiations.'))
const {kind,accept} = chat[47].extra.avereth_action_input.selection
assert.deepEqual({kind,accept},{kind:'negotiation_answer',accept:false})
const reread = [44,46,47,48].map(i => [i,rereadableReply(cut(i)),reopenExtraction(cut(i),id,c)])
assert.deepEqual(reread,[[44,44,true],[46,44,true],[47,-1,false],[48,-1,false]])
const real = checked(cut(47))
const {actor,skill,strikes:[{target,final,hp_before,hp_after}]} = real.last.outcome.records[0]
assert.deepEqual([actor,skill,target,final,hp_before,hp_after],[offer.target,'rogue.long_lunge','pc',26,17,0])
assert(real.last.outcome.ended.pc_dead)
const finalState = checked(cut(48))
assert.equal(finalState.entities.pc.sheet.hp,0)
assert.equal(sha(JSON.stringify(finalState)),tape[13].state)
const {max_tokens,temperature,reasoning_effort} = rx[0].request
const responses = rx.map(({response:{model,servedBy,ms,finish,input,output,usd,text}}) =>
    ({model,servedBy,ms,finish,input,output,usd,sha256:sha(text)}))
console.log(JSON.stringify({
    quelle:{lauf:tape[0].commit,replay:'1e3309211466b9d48691230ccb8d039d1b879379',sha256:hashes},
    M44:{version:meta.version,ms:meta.ms,offer,original,max_tokens,temperature,reasoning_effort,responses,
        usd:responses.reduce((sum,r)=>sum+r.usd,0).toFixed(9),validation,asSent},
    verlauf:{screens,S8:{firstLimit:plans[0].output,command},reread,
        M47:{kind,accept,actor,skill,target,final,hp_before,hp_after,state:summary(real)}},
    kontrafaktisch:{fixed,after44,after46}
},null,2))
