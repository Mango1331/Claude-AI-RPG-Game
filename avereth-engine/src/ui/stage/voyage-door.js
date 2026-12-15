// The two leaves meet on the centre line. The sun and its inset split there too.
// All detail is decorative. Only a confirmed crossing opens onto the new scene.
const rivets=(x,ys)=>ys.map(y=>
    '<circle cx="'+x+'" cy="'+y+'" r="7" fill="#211814"/><circle cx="'+(x-1)+'" cy="'+(y-2)+'" r="4" fill="#d6984c"/>').join('');

function leaf(stone) {
    const boards=Array.from({length:8},(_,i)=>{
        const x=i*56,tone=(stone?['#1f2e34','#29383e','#273135']:['#432b22','#522e1d','#623823'])[i%3];
        return '<g transform="translate('+x+' 0)">'+
            '<rect fill="'+tone+'" x="2" width="54" height="800"/>'+
            '<path stroke="#d5964c66" stroke-width="2" fill="none" d="M5 0V800M9 10Q19 130 11 219T19 440T10 790 M34 0Q41 214 36 306T47 609L45 799"/>'+
            '<path stroke="#17141566" stroke-width="4" fill="none" d="M16 0Q6 157 19 246T21 500T28 810M45 0Q52 176 48 320T46 572L37 800"/></g>';
    }).join('');
    const bars=[165,636].map(y=>
        '<g transform="translate(0 '+y+')"><path d="M0 -32L343 -15L396 0L343 15L0 32Z" fill="#171c1e" stroke="#99784d" stroke-width="3"/>'+
        '<path d="M0 -24L310 -10L370 0L290 -4L0 -14Z" fill="#675843"/>'+
        [37,125,211,301].map(x=>rivets(x,[0])).join('')+'</g>').join('');
    return '<svg viewBox="0 0 450 800" preserveAspectRatio="xMaxYMid slice">'+
        '<rect width="450" height="800" fill="#160f0c"/>'+boards+bars+
        '<path d="M447 0H411V800H447Z" fill="#33281f" stroke="#cb9754" stroke-width="3"/>'+
        rivets(430,[30,104,181,253,547,619,696,770])+
        '<g transform="translate(450 400)"><circle r="126" fill="#171717" stroke="#5d4331" stroke-width="8"/>'+
        '<circle r="113" fill="#593e21" stroke="#d19445" stroke-width="4"/><circle r="93" fill="#223339" stroke="#e9b46b" stroke-width="3"/>'+
        Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+')" d="M0 -109L5 -102L0 -97L-5 -102Z" fill="#ffdd91"/>').join('')+
        '<path d="M0 -93L15 -32L51 -51L32 -15L93 0L32 15L51 51L15 32L0 93L-15 32L-51 51L-32 15L-93 0L-32 -15L-51 -51L-15 -32Z" fill="#be8446" stroke="#ffda91" stroke-width="3"/>'+
        '<path d="M0 -92L0 92L-15 32L0 0L-92 0L-31 -14L0 0L-15 -32Z" fill="#ffcd69"/>'+
        '<circle r="26" fill="#6b402a" stroke="#ffcf78" stroke-width="4"/><circle r="18" fill="#3ec3b5"/></g></svg>';
}

export function doors(stone) {
    const panel=leaf(stone);
    return '<div class="avv-door" aria-hidden="true"><div>'+panel+'</div><div>'+panel+'</div></div>';
}

export function compass() {
    return '<svg viewBox="-25 -25 50 50" aria-hidden="true" class="avv-compass">'+
        '<circle r="18" stroke="#cbac72" fill="#11242b" stroke-width="1"/>'+
        '<circle r="15" stroke="#c39b61" fill="none" stroke-dasharray="1 3" stroke-width="3"/>'+
        '<path d="M0 -25L3 -5L22 0L3 4L0 24L-3 5L-22 0L-3 -4Z" fill="#ffda96"/>'+
        '<path d="M0 -24L0 22L-3 5L0 0L-22 0L-3 -4L0 0Z" fill="#ad7239"/>'+
        '<circle r="3" fill="#7fded2" stroke="#392616"/></svg>';
}
