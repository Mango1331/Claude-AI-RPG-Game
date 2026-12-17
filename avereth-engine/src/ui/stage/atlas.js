// The only atlas entry point, shared by the stage, minimap, quests and
// travel shortcuts. Opening a page or changing focus never dispatches GO.
export function mountWorldBook(container,api) {
    const host=document.createElement('div');
    host.className='avs-world';
    host.textContent='Atlas wird geöffnet …';
    container.append(host);
    let closed=false,dispose;
    import('./world/view.js').then(async view=>{
        if(closed)return;
        const sheets=await view.prepare(api);
        if(!closed)dispose=view.show(host,api,sheets);
    }).catch(error=>{
        if(closed)return;
        console.warn('[Avereth] Atlas',error);
        const retry=document.createElement('button');
        retry.textContent='Karte nicht verfügbar · Erneut öffnen';
        retry.onclick=()=>api.open('atlas',api.placeId);
        container.replaceChildren(retry);
    });
    return ()=>{closed=true;dispose?.();host.remove();};
}
