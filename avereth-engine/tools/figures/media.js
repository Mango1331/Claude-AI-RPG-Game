const media={};
for(const [k,url] of Object.entries({...library.sheets,...library.places})){
    const [mime,bytes]=url.split(',');
    media[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(bytes),c=>c.charCodeAt(0))],{type:mime.slice(5,-7)}));
}
delete library.sheets;
delete library.places;
let audio,buffer;
const voices=new Set();
async function enableSound(){
    if(!audio)audio=new AudioContext();
    await audio.resume();
    buffer??=await audio.decodeAudioData(Uint8Array.from(atob(library.sound.split(',')[1]),c=>c.charCodeAt(0)).buffer);
}
function silence(){for(const v of voices)v.stop();voices.clear();}
function cue(key,{gain=1}={}){
    if(!buffer||!library.bank[key]||!document.getElementById('sound').checked||!running||scrub)return;
    const source=audio.createBufferSource(),level=audio.createGain();
    source.buffer=buffer;
    level.gain.value=.28*gain;
    source.connect(level).connect(audio.destination);
    source.onended=()=>voices.delete(source);
    voices.add(source);source.start(0,...library.bank[key]);
}
