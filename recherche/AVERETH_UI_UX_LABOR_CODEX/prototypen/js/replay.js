// Exakte Datenvergleiche. Nur Transport-IDs der Wahl und ihrer Teilschritte
// variieren. Reihenfolge, verschachtelte Waren-IDs und neue Felder zählen.
(function (root) {
  function equal(a,b,level='data') {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) || Array.isArray(b))
      return Array.isArray(a) && Array.isArray(b) && a.length === b.length &&
        a.every((v,i)=>equal(v,b[i],level==='steps'?'action':'data'));
    const keys = obj => Object.keys(obj).filter(k=>level!=='action'||k!=='id');
    const ka=keys(a);
    return ka.length===keys(b).length && ka.every(k=>Object.hasOwn(b,k) &&
      equal(a[k],b[k],level==='action' && k==='steps'?'steps':'data'));
  }
  function matches(chat,orig,selection,text,prefix) {
    const next=orig[chat.length], input=next?.extra?.avereth_action_input;
    if (!next?.is_user || !orig[chat.length+1] || orig[chat.length+1].is_user ||
        !equal(chat,orig.slice(0,chat.length))) return false;
    if (!selection) return !input && text != null && next.mes===text;
    return !!selection.kind && input?.base_revision===prefix && !!input?.selection &&
      equal(selection,input.selection,'action');
  }
  root.Replay={equal,matches};
})(globalThis);
