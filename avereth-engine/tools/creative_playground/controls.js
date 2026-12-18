export const S={page:0,time:0,p:0,stamp:0,mouse:[720,450],down:false,stone:0};
export const $=id=>document.getElementById(id);
export const head=(no,t,body)=>'<div><span class="over">'+no+'</span><h1>'+t+'</h1><p class="lead">'+body+'</p></div>';
export function set(name,body,cls='choices'){return '<fieldset><legend>'+name+'</legend><div class="'+cls+'">'+body+'</div></fieldset>'}
export const button=(key,i,label,on=false,cls='')=>'<button type="button" class="'+cls+(on?' on':'')+'" data-key="'+key+'" data-i="'+i+'"'+(cls.includes('cta')?'':' aria-pressed="'+on+'"')+'>'+label+'</button>';
export const options=(k,labels,n)=>labels.map((l,i)=>button(k,i,l,n===i)).join('');
export const choices=(title,k,labels,n,cls)=>set(title,options(k,labels,n),cls);
export const action=(key,label,extra='')=>'<div class="action">'+extra+button(key,0,label,false,'cta')+'</div>';
export const hint=t=>'<p class="hint">'+t+'</p>';
export const card=(t,b)=>'<div class="card"><strong>'+t+'</strong><p>'+b+'</p></div>';
export const select=(title,k,labels,n)=>'<label><span class="barlabel">'+title+'</span><select data-key="'+k+'">'+labels.map((l,i)=>'<option value="'+i+'" '+(n===i?'selected':'')+'>'+l+'</option>').join('')+'</select></label>';
export const stoneNames=['Smaragd','Rubin','Opal'];
export const jewels=[['#2af6cd','#178e9b','#133350'],['#ff986e','#da405a','#521640'],['#c6c7ff','#886aff','#302559']];
export function stones(){return choices('Flügelglas','stone',stoneNames.map((s,i)=>'<i class="dot" style="--color:'+jewels[i][0]+'"></i>'+s),S.stone)}
let audio;
export function toggleSound() {
    if(!audio)audio=new AudioContext();
    if(audio.state==='running'&&$('sound').ariaPressed==='true')audio.suspend();
    else {audio.resume();chord(220)}
}
export function note(hz,len=.6,v=.055,delay=0,ratio=1,kind='sine'){
    if(!audio || audio.state==='suspended' || document.hidden)return;
    const o=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delay;
    o.type=kind;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*ratio,t+len);
    gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(v,t+.025);gain.gain.exponentialRampToValueAtTime(.00001,t+len);
    o.connect(gain);gain.connect(audio.destination);o.start(t);o.stop(t+len+.01)
}
export function chord(hz=330){[1,1.5,2.24,2.985].forEach((a,i)=>note(hz*a,1.5-i*.1,.052-i*.008,i*.064))}
