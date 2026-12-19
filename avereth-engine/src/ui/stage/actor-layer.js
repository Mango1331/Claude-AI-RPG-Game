import {retireActor} from './continuity.js';
import {battleArt} from './combat-art.js';

// Only this layer owns the drawing. Buttons, focus, callbacks, permitted
// actions and captions are always rebound from the current revision. Reuse
// never crosses a host, a change of costume, a ward or a change of pose mode.
const drawings=new WeakMap();
export function actorLayer(host,mode,look){
    const previous=new Map(), slots=[];
    for(const node of host.querySelectorAll('[data-continuity] svg')){
        const drawing=drawings.get(node);
        if(drawing)previous.set(drawing.id,drawing);
    }
    function add(actor){
        const {id,kind,label,role,archetype,weapon,book,species,grade,armor,shield,stowed,resident,dress,older,stout}=actor;
        const figure={id,kind,label,role,archetype,weapon,book,species,grade,armor,shield,stowed,resident,dress,older,stout};
        const costume=kind==='pc'?look:null;
        const key=JSON.stringify([mode,figure,costume]);
        let drawing=previous.get(id);
        if(drawing?.key===key)previous.delete(id);
        else{
            const {basis,jointed,html}=battleArt(figure,{look:costume});
            const template=host.ownerDocument.createElement('template');
            template.innerHTML=html;
            const node=template.content.firstElementChild;
            drawing={id,key,basis,jointed,node};
            drawings.set(node,drawing);
        }
        slots.push(drawing);
        return drawing;
    }
    function mount(root,selector){
        // Detached elements with infinite WAAPI tracks can remain on the
        // document timeline. Only the exact retained instance may keep them.
        for(const {node} of previous.values())retireActor(node);
        root.querySelectorAll(selector).forEach((slot,i)=>{
            const {node}=slots[i];
            if(node!==slot.firstElementChild)slot.replaceChildren(node);
        });
    }
    return {add,mount};
}
