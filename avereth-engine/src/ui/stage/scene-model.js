// Display dependencies only. No chat records, DOM, timing or game decisions.
// A draft changes controls, loading the atlas does not change a pose.
export function sceneModel({mode,encounter,dead,prep,controls,gesture,planning,motion,combatReady}){
    const fight=!dead && (!!encounter || prep);
    const kind=mode==='creation'?'creation':fight && combatReady?'combat':'tableau';
    const {choice,minor,direction,draft,busy}=controls;
    const input=kind==='combat'?[choice,minor,direction,draft?.selection,planning]:
        kind==='tableau'?[!!gesture,draft?.selection?.kind,draft?.selection?.stealth]:null;
    return {fight,kind,key:JSON.stringify([kind,fight,motion,busy,input])};
}

// A playback can receive sound/display handles but never a player command,
// mutable sheet, ST message, model call or persistence function.
export function playbackOptions({motion,pace,setPace,battle,look,framing,sfx,silence,onBattleEnd}){
    return {motion,pace,setPace,battle,look,framing,sfx,silence,onBattleEnd};
}
