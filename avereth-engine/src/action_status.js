// One derived view of the existing host state. Save completion alone is not turn completion.
// Arch-Paket 4 (§13.7.4): a world takeover without any usable line books the turn's standard results and blocks nothing;
// an incomplete takeover (worldIncomplete) offers "Erneut übernehmen" (a user action, never automatic) beside the next action.
export function actionStatusView({unknown=false,worldRunning=false,saving=false,saveFailed=false,worldPending=false,worldIncomplete=false,incomplete=false,invalidInput=false,phase='Bereit'}={}) {
    if(unknown)return {text:'Remoteabschluss unbekannt – kein automatischer neuer Versuch',blocked:true,retry:true};
    if(saveFailed)return {text:phase.startsWith('Speichern offen')?phase:'Speicherung offen – Abschluss prüfen',blocked:true,retry:true};
    if(worldRunning)return {text:'Weltabgleich läuft; Text bleibt als Entwurf erhalten',blocked:true,retry:false};
    if(saving)return {text:'Speichern läuft; Text bleibt als Entwurf erhalten',blocked:true,retry:false};
    if(invalidInput)return {text:'Gebuchte Eingabe geändert – Originaltext und Auswahl wiederherstellen',blocked:true,retry:false};
    if(incomplete)return {text:'Erzählung unbestätigt – bei Abbruch per Swipe oder Regenerate neu erzählen',blocked:true,retry:false};
    if(worldPending)return {text:'Weltabgleich offen – Abschluss prüfen / fortsetzen',blocked:true,retry:true};
    if(worldIncomplete && ['Bereit','Gespeichert'].includes(phase))return {text:'Weltübernahme unvollständig · erneut übernehmen · Swipe',blocked:false,retry:true,retryLabel:'Erneut übernehmen'};
    return {text:phase==='Gespeichert'?'Gespeichert':phase,blocked:false,retry:false};
}
