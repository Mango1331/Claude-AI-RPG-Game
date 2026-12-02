// The comparison rules of the modern replay (tools/replay/modern.mjs) without the replay itself, for its tests.
/** The changed fields of one case against its reference entry. */
export const changedFields=(a,b)=>Object.keys({...a,...b}).filter(k=>JSON.stringify(a?.[k])!==JSON.stringify(b?.[k]));
/** The prompt purposes whose fingerprints changed. */
export const changedPurposes=(a,b)=>{
    const key=p=>(p||[]).map(([purpose,h])=>purpose+':'+h);
    const x=key(a?.prompts), y=key(b?.prompts);
    return [...new Set([...x.filter(v=>!y.includes(v)),...y.filter(v=>!x.includes(v))].map(v=>v.split(':')[0]))].sort();
};
/** Whether a reasoned rule covers a change of prompt fingerprints alone: every changed purpose is one of the rule's. */
export const promptRuleCovers=(rule,a,b)=>!!rule?.reason && (rule.prompts||[]).length>0
    && changedFields(a,b).every(k=>k==='prompts') && changedPurposes(a,b).every(p=>rule.prompts.includes(p));

