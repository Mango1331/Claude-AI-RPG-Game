// Optional, offline action_finance probe installed in a detached test runner only.
import fs from 'node:fs';
export async function hostFerry({page,send,idle,calls,onReload}) {
    const source=fs.readFileSync(process.env.AVERETH_STUDY_FERRY,'utf8').trim().split('\n').map(JSON.parse).filter(m=>!m.chat_metadata);
    const users=source.map((m,i)=>m.is_user?i:null).filter(n=>n!=null), prefix=source.slice(0,users[25]), pay=source[users[25]].mes;
    const card=pay.slice(5),offer='offer.t50.6';
    const original=await page.evaluate(()=>JSON.parse(JSON.stringify(SillyTavern.getContext().chat)));
    async function install(messages) {
        await page.evaluate(async rows=>{const c=SillyTavern.getContext();c.chat.splice(0,c.chat.length,...rows.map(m=>({...m,name:m.is_user?c.name1:c.name2})));delete c.chatMetadata.pending_action_input;await c.saveChat();await c.reloadCurrentChat();},messages);
        onReload();await idle();
    }
    const snapshot=()=>page.evaluate(async ({card,offer})=>{
        const {foldChat,foldBlock}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const c=SillyTavern.getContext(),f=foldChat(c.chat),s=f.state;
        return {blocked:!!foldBlock(f),coin:s.entities.pc.sheet.coin_cp,hasCard:s.decisions.some(d=>d.id===card),
            quote:s.offers[offer].status, receipts:c.chat.flatMap(m=>m.extra?.avereth?.events||[]).filter(e=>e.t==='transaction.completed'&&e.d.decision===card).length};
    },{card,offer});
    try {
        await install(prefix);const before=await snapshot(),routing=calls.length;
        await send(pay);const paid=await snapshot();await send(pay);
        await page.evaluate(async()=>{const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});onReload();await idle();
        const restored=await snapshot();
        const checks={originalCard:!before.blocked&&before.coin===38&&before.hasCard&&before.quote==='open',
            exactSingleDebit:!paid.blocked&&paid.coin===36&&!paid.hasCard&&paid.quote==='accepted'&&paid.receipts===1,
            reloadAndRepeat:JSON.stringify(paid)===JSON.stringify(restored), nativeOnceNoModel:routing===calls.length};
        fs.writeFileSync(process.env.AVERETH_STUDY_FERRY_RESULT,JSON.stringify({before,paid,restored,checks},null,2));
        return checks;
    }finally{await install(original);}
}
