export function compass() {
    return '<svg viewBox="-25 -25 50 50" aria-hidden="true" class="avv-compass">'+
        '<circle r="18" stroke="#cbac72" fill="#11242b" stroke-width="1"/>'+
        '<circle r="15" stroke="#c39b61" fill="none" stroke-dasharray="1 3" stroke-width="3"/>'+
        '<path d="M0 -25L3 -5L22 0L3 4L0 24L-3 5L-22 0L-3 -4Z" fill="#ffda96"/>'+
        '<path d="M0 -24L0 22L-3 5L0 0L-22 0L-3 -4L0 0Z" fill="#ad7239"/>'+
        '<circle r="3" fill="#7fded2" stroke="#392616"/></svg>';
}

// Only the confirmed destination can show through the old landscape.
// A single even-odd polygon cuts a hole in the frozen travel layer.
// The brass bezel is a separate, unmasked foreground on the same timeline.
export function openIris(world,width,height,duration){
    const radius=Math.ceil(Math.hypot(width,height)*.54);
    if(!radius || !CSS.supports('clip-path','polygon(evenodd, 0 0, 100% 0, 0 100%)'))return;
    const aperture=r=>{
        const rim=Array.from({length:41},(_,i)=>{
            const theta=i*Math.PI/20;
            const x=Math.cos(theta)*r,y=Math.sin(theta)*r;
            return 'calc(50% + '+x.toFixed(2)+'px) calc(50% + '+y.toFixed(2)+'px)';
        });
        return 'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+rim.join(',')+')';
    };
    const frame=document.createElement('div');
    frame.className='avv-iris';
    frame.setAttribute('aria-hidden','true');
    const winds=Array.from({length:8},(_,i)=>
        '<path transform="rotate('+45*i+')" d="M0 -'+(i%2?109:118)+' 4 -102 0 -89 -4 -102Z" fill="#ffe4a0" stroke="#99612d" stroke-width=".6"/>').join('');
    frame.innerHTML='<svg viewBox="-100 -100 200 200" fill="none">'+
        '<circle r="100" stroke="#2a180f" stroke-opacity=".5" stroke-width="6"/>'+
        '<circle r="100" stroke="#ffe0a2" stroke-width="1"/>'+
        '<circle r="103" stroke="#e0b166" stroke-width="3" stroke-dasharray=".65 3.395"/>'+
        '<circle r="105" stroke="#d99741" stroke-width=".5"/>'+winds+'</svg>';
    frame.style.width=2*radius+'px';
    world.after(frame);
    const timing={duration,fill:'forwards',easing:'cubic-bezier(.45,.01,.42,1)'};
    world.animate([{clipPath:aperture(0)},{clipPath:aperture(radius)}],timing);
    frame.animate([{transform:'scale(0) rotate(-23deg)'},{transform:'scale(1) rotate(0deg)'}],timing);
    frame.animate([{opacity:1,offset:0},{opacity:1,offset:.6},{opacity:0}],timing);
}
