// A line marker is neither an actor nor a target. Both views use the same artwork.
// Only trusted engine numbers and fixed labels enter this markup.
const rock='<path d="M7 68 13 40 31 16 70 11 89 32 97 70Z" fill="#657477" stroke="#262f39" stroke-width="3"/>'+
    '<path d="m13 40 18-24 39-5 19 21-40-4Z" fill="#b9c3b9"/><path d="m49 28 40 4 8 38-42-10Z" fill="#445360"/>'+
    '<path d="M14 41 36 32 24 61 10 66Z" fill="#83968d"/><path d="m60 29 10 15-6 10m6-10 10-2" stroke="#25343f" fill="none" stroke-width="2"/>';
function wheel(x) {
    return '<g transform="translate('+x+' 57)" stroke="#42281c"><circle r="13" fill="#75492d" stroke-width="4"/>'+
        '<circle r="11" fill="#1e2529" stroke="#c28d50" stroke-width="2"/><path d="M-10 0H10 M0 -10V10 M-7 -7 7 7 M-7 7 7 -7" stroke="#ba824a" stroke-width="2"/>'+
        '<circle r="4" fill="#efb362"/></g>';
}
function cart(n) {
    const bottles=Array.from({length:Math.min(3,n)},(_,i)=>'<g transform="translate('+(30+19*i)+' 17)">'+
        '<path d="M-3 -4H3V5L7 9V24H-7V9L-3 5Z" fill="#3ba49e" stroke="#153834" stroke-width="2"/>'+
        '<path d="M-4 0H4" stroke="#efcf83" stroke-width="6"/><path d="M-4 11V17" stroke="#bdffed" stroke-width="3"/></g>').join('');
    return '<path d="M9 33H91L86 54H14Z" fill="#492d1c" stroke="#25170f" stroke-width="3"/>'+bottles+
        '<path d="M8 36H92L87 55H13Z" fill="#a96c3e" stroke="#362316" stroke-width="3"/>'+
        '<path d="M9 37H91M12 46H88" stroke="#ecac61" stroke-width="2"/><path d="M18 37L21 53M82 37L79 53" stroke="#534943" stroke-width="5"/>'+
        '<path d="M50 38V52M43 45H57" stroke="#fff1ce" stroke-width="4"/>'+wheel(25)+wheel(75);
}
export function fieldArt(f,stock=f.stock) {
    return '<svg aria-hidden="true" viewBox="0 0 102 78"><ellipse cx="51" cy="69" rx="49" ry="7" fill="#070e18" opacity=".58"/>'+
        (f.kind==='stone'?rock:cart(stock))+'</svg>';
}

export function markerHtml(f,p,list) {
    if (!f) return '';
    const hits=p?.status==='legal' && p.strikes?.filter(x=>x.fieldImpact);
    const arrow=hits?.length ? (hits.every(x=>x.fieldImpact.bypass)?'↷ Bypass':'↔ Crossing') : f.active?'↔ Partial cover':'Empty';
    return '<div class="ac-cover-gap"'+(list?' data-list':'')+(hits?.length?' data-crossing':'')+' title="'+f.hint+'">'+
        '<small>x '+Math.floor(f.edge)+' | '+Math.ceil(f.edge)+'</small>'+fieldArt(f)+'<b>'+f.label+'</b><small>'+arrow+'</small></div>';
}

// Called once per receipt. No keyframes or timers can outlive a rewind. Stock is a
// display value derived from committed events, sampled on the normal combat clock.
export function receiptMarker(stage,field,reduced) {
    if (!field) return null;
    const node=document.createElement('div');
    node.className='ac-cover-play';
    stage.append(node);
    let stock=field.stock, prior=null;
    let half=0;
    return (beat,t,x,width)=>{
        const impacts=beat.hits.map(h=>h.fieldImpact).filter(Boolean);
        if (beat.e.kind==='steal' && beat.e.fieldImpact) impacts.push(beat.e.fieldImpact);
        const first=impacts[0],last=impacts.at(-1), age=t-beat.contact;
        const secure=beat.e.kind==='secure';
        const contact=age>=0 && (last || secure);
        if (contact && last?.after!=null) stock=last.after;
        const amount=field.kind==='stone'?'Stone':stock+' of '+field.capacity;
        const title=secure && contact?'Secured · '+amount:contact && last?.bypass?'↷ '+amount:
            contact && first.spent?first.before+' → '+stock:
            amount;
        if (title!==prior) {
            prior=title;
            node.dataset.stock=stock??'';
            node.innerHTML=fieldArt(field,stock)+'<b>'+title+'<br>x '+Math.floor(field.edge)+' | '+Math.ceil(field.edge)+'</b>';
            half=node.offsetWidth/2+5;
        }
        // The badge stays inside the film. The pointer tracks the real edge.
        const center=Math.min(width-half,Math.max(half,x));
        node.style.left=center+'px';
        node.style.setProperty('--tip',Math.max(5-half,Math.min(half-5,x-center))+'px');
        const pulse=contact && !reduced && !last?.bypass ? Math.max(0,1-age/410) : 0;
        node.style.filter=pulse?'brightness('+(1+pulse)+')':'';
        node.firstElementChild.style.transform='rotate('+(pulse*Math.cos(age/28)*6)+'deg)';
    };
}
