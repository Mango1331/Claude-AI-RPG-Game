// All landscapes share continental coordinates. Wards share only the
// local city sheet. Use exactly the adjacent, visible outlines supplied
// by the projection, without inventing pins for off-sheet discoveries.
const vertices=new WeakMap();
function outline(o) {
    if(!vertices.has(o))vertices.set(o,o.d.match(/-?[\d.]+,-?[\d.]+/g).map(s=>s.split(',').map(Number)));
    return vertices.get(o);
}

export function neighboringPlates(db,ids) {
    return ids.map((id,i)=>{
        const o=db[id];
        const key=o.t==='ward'||o.t==='wild'?o.up:id;
        const [x,y,w,h]=db[key].box||[0,0,1500,1100];
        const img=new URL('./plates/'+key+'.webp',import.meta.url).href;
        return `<g><clipPath id="edge${i}"><path d="${o.d}"/></clipPath>
            <image href="${img}" clip-path="url(#edge${i})" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>
            <path class="hit neighbor" d="${o.d}" data-id="${id}" vector-effect="non-scaling-stroke"/></g>`;
    }).join('');
}

// Label the visible slice of the real polygon. Use the shared edge when
// the neighboring region's centroid lies outside the current view.
export function edgeLabel(o,pixel,view,free,used,width){
    const {W,H}=view;
    const points=outline(o).map(pixel);
    const [u,v]=pixel(o.p);
    const center=[Math.max(width+9,Math.min(W-width-9,u)),Math.max(23,Math.min(H-23,v))];
    const spots=[];
    const step=12;
    for(let y=22;y<H-22;y+=step){
        const xs=[];
        for(let i=0,j=points.length-1;i<points.length;j=i++){
            const [a,b]=points[i],[c,d]=points[j];
            if((b>y)!==(d>y))xs.push(a+(c-a)*(y-b)/(d-b));
        }
        xs.sort((a,b)=>a-b);
        for(let i=1;i<xs.length;i+=2){
            const left=Math.max(0,xs[i-1]),right=Math.min(W,xs[i]);
            for(let x=left+4;x<right;x+=step){
                const px=Math.min(W-width-10,Math.max(width+10,x));
                const score=Math.hypot(x-center[0],y-center[1])+Math.abs(px-x)+
                    Math.max(0,width-Math.min(right-x,x-left));
                spots.push({x:px,y,score});
            }
        }
    }
    const label=spots.sort((a,b)=>a.score-b.score).find(p=>free(p.x,p.y,width,14));
    if(label)used.push([label.x,label.y,width,14]);
    return label;
}
