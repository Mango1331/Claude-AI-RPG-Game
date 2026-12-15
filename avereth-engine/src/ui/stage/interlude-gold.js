// Side elevation of the brass counter. Each column gives the centre on the
// wood, its symbolic height, and when its cascade leaves the payer's hand.
// Never instantiate a number of sprites proportional to the actual payment.
const piles = {
    loose: [[167,242,1,0],[192,246,1,2],[218,238,1,4]],
    stack: [[188,235,5,0],[155,245,1,6],[207,248,1,8]],
    heaps: [[148,237,4,0],[184,233,7,2],[219,240,3,6],[168,248,1,10]],
    hoard: [[145,227,7,0],[181,224,11,1],[217,227,8,2],[114,240,2,6],
        [163,243,4,7],[200,246,3,10],[236,243,1,12],[141,249,1,14]],
};
export function pileFor(change) {
    const n=Math.abs(change);
    if(!n || !Number.isSafeInteger(n))return null;
    return n<10?'loose':n<50?'stack':n<100?'heaps':'hoard';
}

// Milled edge, stamped face and specular on the raised rim.
const coin=`<path fill="#ad5910" stroke="#542407" stroke-width="1.5" d="M-17 0V6C-17 16 17 16 17 6V0Z"/>
    <path d="M-13 5v5m4-4v5m3-4v5m3-4v5M1 7v5m6-5v5" stroke="#ffce55" stroke-width="1.9"/>
    <ellipse rx="17" ry="7.5" fill="#ed9822" stroke="#743c0c" stroke-width="1.5"/>
    <ellipse rx="14.8" ry="6" fill="#fed85b" stroke="#fff1a7" stroke-width="1.8"/>
    <path fill="#ad5d0e" d="M0-5L8 0L0 5L-8 0Z"/><path fill="#fff3a2" d="M0-3L4 0L0 2Z"/>
    <path stroke="#fff8d2" stroke-width="1.6" d="M-15 0q1-5 12-6"/>`;
const star='<path class="avi-glint" fill="#fffbce" d="M0-19L3-3L17 0L3 3L0 17L-3 3L-17 0L-3-3Z"/>';

export function goldPile(change) {
    const kind=pileFor(change);
    if(!kind)return '';
    const columns=piles[kind].map(([x,y,count,lag],i)=>{
        const shadow=`<ellipse cx="${x}" cy="${y+8}" rx="21" ry="7" fill="#40190083" class="avi-shadow" style="--j:${lag}"/>`;
        const stack=Array.from({length:count},(_,j)=>{
            const dx=(j*7+i)%5-2;
            const face=j===count-1;
            // Toss a few over the goods. The rest rise in place on receipt
            // so that a large payment never hides the handover.
            const toss=j===0 && i<5;
            const arc=toss?`;--from:${403-x}px;--arch:${-(79+i%3*17)}px`:'';
            return `<g transform="translate(${x+dx} ${y-j*6})" style="--j:${lag+j}${arc}">
                <g class="${toss?'avi-token':'avi-stack'}">${coin}${face ? star : ''}</g></g>`;
        }).join('');
        return shadow+stack;
    }).join('');
    return `<svg viewBox="0 0 600 343" class="avi-coins" data-pile="${kind}" aria-hidden="true">
        <g transform="${change<0?'translate(600) scale(-1 1)':'translate(0)'}">${columns}</g></svg>`;
}
