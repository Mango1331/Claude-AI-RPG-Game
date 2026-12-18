export const T=Math.PI*2,{cos,sin,abs,pow,sqrt,min,max}=Math;
export const clamp=(n,a=0,b=1)=>max(a,min(b,n)), mix=(a,b,t)=>a+(b-a)*t;
export const ease=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
export const beat=(p,a,b,c,d)=>ease(a,b,p)*(1-ease(c,d,p));
export function random(seed=411){
    let n=seed;
    return ()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);
}
export const samples=(n,s=99)=>{const r=random(s);return Array.from({length:n},()=>[r(),r(),r(),r(),r()])};
// Synchronous, scoped canvas primitives for the stage illustrations.
// Never hold a reference to a detached context outside the draw call.
export let g;
export function use(ctx,draw){const prior=g;g=ctx;g.save();g.lineJoin=g.lineCap='round';try{draw()} finally{g.restore();g=prior}}
export function layer(draw,w,h){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    use(c.getContext('2d'),draw);return c;
}
export function local(x,y,r=0,sx=1,sy=sx){g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!==1||sy!==1)g.scale(sx,sy)}
export function pop(){g.restore()}
export function alpha(a){g.save();g.globalAlpha*=clamp(a)}
export function light(mode='lighter'){g.save();g.globalCompositeOperation=mode}
function stops(l,c){c.forEach((v,i)=>Array.isArray(v)?l.addColorStop(...v):l.addColorStop(i/(c.length-1),v));return l}
export function grad(x,y,u,v,...c){return stops(g.createLinearGradient(x,y,u,v),c)}
export function rad(x,y,r,...c){return stops(g.createRadialGradient(x,y,0,x,y,r),c)}
export function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
export function finish(f,s,w=1,p){
    if(f){g.fillStyle=f;p?g.fill(p):g.fill()}
    if(s){g.lineWidth=w;g.strokeStyle=s;p?g.stroke(p):g.stroke()}
}
export function path(d,f,s,w){finish(f,s,w,typeof d==='string'?new Path2D(d):d)}
export function poly(a,f,s,w=1,close=true){
    g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
    if(close)g.closePath();finish(f,s,w)
}
export const line=(a,s,w)=>poly(a,null,s,w,false);
export function oval(x,y,rx,ry,c,s,w=1,ang=0){
    g.beginPath();g.ellipse(x,y,abs(rx),abs(ry),ang,0,T);finish(c,s,w)
}
export const dot=(x,y,r,c,s,w)=>oval(x,y,r,r,c,s,w);
export function arc(x,y,r,a,b,c,w=1){g.beginPath();g.arc(x,y,r,a,b);finish(null,c,w)}
export function glow(x,y,r,c,a=1){
    if(a<=0||r<=0)return;
    const old=g.globalAlpha;g.globalAlpha=clamp(old*a);
    box(x-r,y-r,2*r,2*r,rad(x,y,r,c+'ff',[.32,c+'68'],c+'00'));g.globalAlpha=old;
}
export function star(x,y,r,c,a=0,sy=1){local(x,y,a,r,r*sy);poly([0,-1,.16,-.16,1,0,.16,.16,0,1,-.16,.16,-1,0,-.16,-.16],c);pop()}
export function feather(x,y,angle,len,width,c,edge,vein) {
    local(x,y,angle,len/100,width/35);
    path('M0 0Q35 -36 100 -4Q34 31 0 0Z',c,edge,1);
    if(vein)path('M0 0Q62 -9 94 -4',null,vein,1.3);
    pop()
}
export const brass=['#713e2a','#fec47a','#ffefbc','#9d6335','#ffda7c','#854121'];
export function gem(x,y,r,c,s='#ffe4a0'){
    local(x,y,0,r/10);
    poly([-8,0,0,-13,8,0,0,13],c,s,1.6);poly([-6,0,0,-10,0,0],'#fff9');poly([0,10,6,0,0,0],'#15062a77');pop()
}
