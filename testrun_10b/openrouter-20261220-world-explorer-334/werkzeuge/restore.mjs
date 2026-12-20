import fs from 'node:fs'
import {desktop} from '/workspace/continuation/avereth-engine/tools/st_live/live/desktop.mjs'
import {Tape,gateway} from '/workspace/continuation/avereth-engine/tools/st_live/live/campaign_calls.mjs'
import {project,fold,compare} from '/workspace/continuation/avereth-engine/tools/st_live/live/campaign_trace.mjs'
import {randomUUID} from 'node:crypto'
delete process.env.OPENROUTER_API_KEY
const chat=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').slice(1).map(l=>JSON.parse(l))
const tape=new Tape({localPlayer:true})
const api=await gateway(tape)
try{
await desktop(api.url,{id:randomUUID()},async d=>{
 await d.page.locator('#avs-enter').click()
 await d.page.waitForTimeout(3000)
 let c=await d.chat()
 compare('readback',project(chat),project(c))
 compare('fold',fold(chat),fold(c))
 console.log('saved',await d.verifySaved(c,{complete:true}),fold(c),c.length)
 console.log('ready',(await d.ready({requireReady:true})).ok)
 tape.check()
},chat)
}finally{await api.close()}
