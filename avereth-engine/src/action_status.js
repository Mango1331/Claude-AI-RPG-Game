// One derived view of the existing host state. Save completion alone is not turn completion.
// Arch-Paket 4 (§13.7.4): a world takeover without any usable line books the turn's standard results and blocks nothing;
// an incomplete takeover (worldIncomplete) offers "Erneut übernehmen" (a user action, never automatic) beside the next action.
export function actionStatusView({unknown=false,reserved=false,unbound=false,worldRunning=false,saving=false,saveFailed=false,worldPending=false,worldIncomplete=false,negotiation=false,incomplete=false,invalidInput=false,phase='Ready'}={}) {
    if(saveFailed)return {text:phase.startsWith('Save pending')?phase:'Save pending. Check turn',blocked:true,retry:true};
    if(worldRunning)return {text:'Updating world. Your draft will be kept',blocked:true,retry:false};
    if(saving)return {text:'Saving. Your draft will be kept',blocked:true,retry:false};
    if(invalidInput)return {text:'Action edited. Restore the original text and selection',blocked:true,retry:false};
    if(unknown) {
        const ready = !incomplete && !worldPending;
        const text = ready ? 'Provider unconfirmed. Plain combat buttons work locally. For narration or retry, check the provider first.'
            : 'Provider unconfirmed. Check the provider before resuming the unfinished reply.';
        return {text,blocked:!ready,localOnly:ready,retry:true,retryLabel:'Allow one request…'};
    }
    if(unbound) return {text:'Last input was not played. No turn spent. Select your action again or resend your text.',blocked:false,retry:false};
    if(incomplete)return {text:'Narration unconfirmed. Swipe or regenerate if interrupted',blocked:true,retry:false};
    if(worldPending)return {text:'World update pending. Check or resume turn',blocked:true,retry:true};
    if(reserved) return {text:'One request allowed in this chat. Previous completion unknown.'+(worldIncomplete?' Keep this turn or read it again.':''),
        blocked:false,retry:worldIncomplete,reread:worldIncomplete,retryLabel:'Apply again'};
    if(worldIncomplete && ['Ready','Saved'].includes(phase))return {
        text:negotiation?'Decision unconfirmed. Read this reply again without spending a turn.':'Incomplete world update · Apply again · Swipe',
        blocked:false,retry:true,reread:true,retryLabel:'Apply again'
    };
    return {text:phase==='Saved'?'Saved':phase,blocked:false,retry:false};
}

// A generated combat selection can use the existing mechanical director.
// The runtime must still prove that it produced a complete local panel.
export const localCombatInput = input => input?.mode === 'hud_roleplay' && input.generated && !input.narrate &&
    input.selection?.kind === 'attack';
export const localOnlyNotice = 'No turn spent. Choose a combat attack without added text or allow a provider request.';
