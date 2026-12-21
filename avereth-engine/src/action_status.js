// One derived view of the existing host state. Save completion alone is not turn completion.
// Arch-Paket 4 (§13.7.4): a world takeover without any usable line books the turn's standard results and blocks nothing;
// an incomplete takeover (worldIncomplete) offers "Erneut übernehmen" (a user action, never automatic) beside the next action.
export function actionStatusView({unknown=false,worldRunning=false,saving=false,saveFailed=false,worldPending=false,worldIncomplete=false,negotiation=false,incomplete=false,invalidInput=false,phase='Ready'}={}) {
    if(unknown)return {text:'Provider status unknown. Automatic retry disabled.',blocked:true,retry:true};
    if(saveFailed)return {text:phase.startsWith('Save pending')?phase:'Save pending. Check turn',blocked:true,retry:true};
    if(worldRunning)return {text:'Updating world. Your draft will be kept',blocked:true,retry:false};
    if(saving)return {text:'Saving. Your draft will be kept',blocked:true,retry:false};
    if(invalidInput)return {text:'Action edited. Restore the original text and selection',blocked:true,retry:false};
    if(incomplete)return {text:'Narration unconfirmed. Swipe or regenerate if interrupted',blocked:true,retry:false};
    if(worldPending)return {text:'World update pending. Check or resume turn',blocked:true,retry:true};
    if(worldIncomplete && ['Ready','Saved'].includes(phase))return {
        text:negotiation?'Decision unconfirmed. Read this reply again without spending a turn.':'Incomplete world update · Apply again · Swipe',
        blocked:false,retry:true,reread:true,retryLabel:'Apply again'
    };
    return {text:phase==='Saved'?'Saved':phase,blocked:false,retry:false};
}
