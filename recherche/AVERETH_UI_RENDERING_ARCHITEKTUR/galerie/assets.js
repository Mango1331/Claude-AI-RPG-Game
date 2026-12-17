// Blob-URLs halten die großen Bilder aus allen neu erzeugten DOM-Knoten heraus.
const urls=new Map();
function asset(key){
    if(urls.has(key))return urls.get(key);
    const base=archive.assets[key];
    if(!base)throw new Error('Fehlendes Medium · '+key);
    const type={webp:'image/webp',png:'image/png',woff2:'font/woff2',wav:'audio/wav'}[key.split('.').at(-1)];
    const binary=atob(base),bytes=new Uint8Array(binary.length);
    for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);
    const url=URL.createObjectURL(new Blob([bytes],{type}));
    urls.set(key,url);
    delete archive.assets[key];
    return url;
}
// Die Produktmodule adressieren Medien relativ zu ihrer Quelldatei. Unbenutzte
// Fallbacks (etwa das Bestiarium) werden zwar deklariert, aber nie abgerufen.
class LocalAsset extends URL {
    constructor(path,base){
        super((urls.has(path)||archive.assets[path])?asset(path):'about:blank',base);
    }
}
const picture=name=>asset('./scenery/'+name+'.webp');
const sheets=archive.sheets.map(text=>text.replace(/url\(['"](\.\/[^'"]+)['"]\)/g,(_,name)=>'url("'+asset(name)+'")'));
const fonts=document.createElement('style');
fonts.textContent=sheets[0].match(/@font-face\s*\{[^}]*\}/g).join('\n');
document.head.append(fonts);
