// Input comes from a visible person or a projected combat figure. The eye
// describes the last recorded perception, never odds or an attack preview.
const marks={
    aware:['Hat Alaric bemerkt','<path d="M1 9Q10 -3 19 9Q10 21 1 9Z"/><circle cx="10" cy="9" r="3" fill="currentColor"/>'],
    suspicious:['Misstrauisch','<path d="M1 8Q10 5 19 8Q10 19 1 8ZM14 2l4 -1"/><circle cx="12" cy="9" r="2" fill="currentColor"/>'],
    unaware:['Ahnungslos','<path d="M2 6Q10 16 18 6M5 9l-2 3m7 -1v4m5 -6 2 3"/>'],
    unknown:['Unbekannt','<path d="M1 9Q10 -3 19 9Q10 21 1 9Z" stroke-dasharray="3 3"/><path d="M8 7a2 2 0 1 1 3 2l-1 1m0 2v.1"/>']
};
export function perception(value){
    const key=Object.hasOwn(marks,value)?value:'unknown';
    const [label,eye]=marks[key];
    return `<span class="avs-eye" data-awareness="${key}" title="Wahrnehmung · ${label}"><svg width="18" height="16" viewBox="0 0 20 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">${eye}</svg>${label}</span>`;
}
