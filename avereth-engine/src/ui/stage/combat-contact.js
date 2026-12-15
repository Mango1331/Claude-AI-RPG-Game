// Screen-space anchors only. The SVG matrices already contain pose, facing,
// perspective shortening, camera movement and the responsive stage scale.
const points={sword:[0,-88],knife:[0,-51],axe:[24,-61],club:[0,-69],spear:[1,-99],staff:[0,-86],focus:[0,-73]};
export function weaponAnchors(face) {
    const svg=face.querySelector('.avs-rig');
    const joint=name=>svg?.querySelector('[data-joint="'+name+'"]');
    const weapon=svg?.dataset.weapon;
    const hand=joint(weapon==='bow'?'farHand':'hand');
    const nock=weapon==='bow'?joint('arrow'):null;
    const blade=weapon==='bow'?null:joint('weaponScale');
    const [x,y]=points[weapon] || [0,0];
    return box=>{
        const m=hand?.getScreenCTM();
        if(!m)return null;
        const grip={x:m.e-box.x,y:m.f-box.y};
        const tipMatrix=blade?.getScreenCTM() || m;
        const tip={x:grip.x+x*tipMatrix.a+y*tipMatrix.c,y:grip.y+x*tipMatrix.b+y*tipMatrix.d};
        const arrow=nock?.getScreenCTM();
        return {tip,grip,launch:arrow ? {x:arrow.e-box.x,y:arrow.f-box.y}:grip};
    };
}

// A near blow can be shared by several occupants of the same coordinate.
// Pull the active pair into the foreground. Their markers and coordinates
// stay put. Anyone between them is still there but behind this contact.
export function closeup(b,t,from,targets,shift) {
    if(!from || from.type!=='skeleton' || from.f.weapon || b.recipe.fx!=='strike' ||
        b.e.band!=='ENGAGED' || targets.length!==1 || targets[0].place.x!==from.place.x)return null;
    const target=targets[0],x=shift(from),y=shift(target);
    const u=Math.max(0,Math.min(1,t<b.contact ? t/b.contact : 1-(t-b.contact)/Math.min(795,b.duration-b.contact)));
    const amount=u*u*(3-2*u);
    const delta=Math.sign(y-x)*Math.max(0,Math.abs(y-x)-from.height*.48)*amount;
    return a=>{
        if(a===from)return {dx:delta*.78,dy:amount*a.height*.038,opacity:1};
        if(a===target)return {dx:-delta*.22,dy:0,opacity:1};
        if((shift(a)-x)*(shift(a)-y)<0)return {dx:0,dy:-a.height*.15*amount,opacity:1-.73*amount};
        return null;
    };
}
