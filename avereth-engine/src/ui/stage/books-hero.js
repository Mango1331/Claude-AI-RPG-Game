import { esc } from '../view/components.js';
import { durationFields } from '../model/growth.js';
import { classLines } from '../../v4/class_growth.js';

export function pools(rows) {
    return rows.filter(([, v, max]) => v != null && max != null).map(([k, v, max]) =>
        `<div class="bb-pool bb-${k}"><span>${k}</span><meter aria-label="${k}" min="0" max="${max || 1}" value="${v}"></meter><strong>${v} / ${max}</strong></div>`).join('');
}
export function offers({ model: { growth: g }, s, c, act, action, ask, note, select, title, browse }) {
    const information = classLines(s, c).filter(line => !line.startsWith('CLASS CHOICE') && !line.startsWith('- '));
    const summary = '<h4>Klassenentwicklung</h4>' + information.map(note).join('');
    const type = o => o.kind === 'class' ? 'Klasse' : o.kind === 'passive' ? 'Passiv' : o.evolution ? 'Evolution' : 'Fähigkeit';
    if (!g.offers.length) return '<div class="bb-scroll" tabindex="0">' + title('Entwicklung', 'Kein offenes Angebot') + summary + '</div>';
    return browse(g.offers, o => o.name, type, o => {
        const later = o.kind === 'class';
        const replacement = o.replace && select('Dafür dauerhaft aufgeben', 'replacement', o.replace);
        const chosen = () => replacement?.current();
        const take = x => ask(`${x.name} endgültig wählen?${chosen() ? ' Dafür geht ' + chosen().name + ' für immer verloren.' : ''}`,
            'Ja, wählen', () => action('accept', x.id, chosen()?.id || null));
        const decline = () => ask(later ? 'Die Klassenwahl verschieben? Sie bleibt mit #class verfügbar.' :
            o.name + ' endgültig ablehnen? Das Angebot kehrt nicht zurück.', later ? 'Ja, später' : 'Ja, ablehnen', () => action('decline', o.id));
        return title(type(o), o.name) + note(o.text) + note(o.blocked) +
            (g.calm ? '' : note('Die Entscheidung wartet bis nach dem Kampf.')) +
            (replacement?.html || '') +
            (o.options || [o]).map(x => `<section class="bb-rule">${x !== o ? `<h4>${esc(x.name)}</h4><p>${esc(x.text)}</p>` : ''}
            ${act(later ? 'Wählen …' : 'Annehmen …', () => take(x), 'bb-highlight', !g.calm || o.blocked || (replacement && !chosen()))}</section>`).join('') +
            act(later ? 'Später' : 'Ablehnen …', decline, '', !g.calm) + summary;
    }, { empty: 'Aktuell steht keine Entscheidung an.' });
}

export function learning({ model: { growth: g }, select, action, ask, act, note, title, split }) {
    const l = g.learning;
    const duration = select('Zeit', 'duration', g.durations, d => d.value);
    const lesson = (group, what, text) => {
        const d = duration.current();
        const task = group === 'manuals' ? { kind: 'study', material: what.id } : { kind: 'train', learn: what.key || what.id };
        action('learn', { ...task, ...durationFields(d.value) }, text, d.label);
    };
    const list = [['goals', 'Lernziele', 'Weiterlernen'], ['manuals', 'Handbücher', 'Studieren'], ['teachers', 'Lehrer vor Ort', 'Unterricht erbitten'],
        ['skills', 'Fähigkeiten', 'Üben'], ['stats', 'Eigenschaften', 'Trainieren']];
    return split(title('Lernen & Üben', 'Übungsdauer') +
        duration.html +
        note(g.calm ? 'Üben oder Studieren bereitet einen Spielzug vor. Erst mit dem Senden läuft die Spielzeit weiter.' : 'Lernen ist nach dem Kampf wieder möglich.'),
    list.filter(([group]) => l[group].length).map(([group, label, verb]) => `<h4>${label}</h4>` +
        l[group].map(what => {
            const text = what.name || what.label;
            const start = () => group === 'teachers' ? action('teach', what.id) : lesson(group, what, text);
            const abandon = () => ask('Lernziel aufgeben? Die investierten Lernpunkte gehen verloren. ' + text, 'Ja, aufgeben', () => action('abandonGoal', what.id));
            return `<div class="bb-lesson"><span>${esc(text)}</span>${act(verb, start, '', !g.calm || (group !== 'teachers' && !duration.current()))}
                ${group === 'goals' ? act('Aufgeben …', abandon, 'bb-warn', !g.calm) : ''}</div>`;
        }).join('')).join(''));
}
