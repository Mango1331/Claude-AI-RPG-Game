import { esc } from '../view/components.js';
import { durationFields } from '../model/growth.js';
import { classPaths, classOffer, classLines } from '../../v4/class_growth.js';

export function pools(rows) {
    return rows.filter(([, v, max]) => v != null && max != null).map(([k, v, max]) =>
        `<div class="bb-pool bb-${k}"><span>${k}</span><meter aria-label="${k}" min="0" max="${max || 1}" value="${v}"></meter><strong>${v} / ${max}</strong></div>`).join('');
}
export function offers({ model: { growth: g }, s, c, act, action, ask, note, select, title, browse }) {
    const information = classLines(s, c).filter(line => !line.startsWith('CLASS CHOICE') && !line.startsWith('- '));
    const links = g.links?.length ? '<h4>Linked skills · one active pair</h4>' + g.links.map(pair=>
        note((pair.active?'Active · ':'')+pair.name+' · '+pair.note) +
        (pair.key ? act(pair.active?'Deactivate':'Link '+pair.name,
            ()=>action('linkSkills',pair.active?'off':pair.key),'',!g.calm) : '')).join('') : '';
    const summary = links + '<h4>Class progression</h4>' + information.map(note).join('') +
        (g.tendencies?.length ? '<h4>Current tendencies · may change</h4>' + g.tendencies.map(note).join('') : '') +
        (g.practice?.length ? note('Used in victories · '+g.practice.join(' · ')) : '') +
        (!s.entities.pc.sheet.evolution && !classOffer(s) ? '<details><summary>Prepare a path · two distinct dangers per style</summary>'+
            note('Practice and proficiency can grow without a path. Prove a style against a worthy foe you defeat in victory, or protect an ally through victory or a successful breakout. A pack counts once per style.')+
            classPaths(s).map(x=>note(x.name+' · '+(x.earned?'earned':x.how)+(x.id==='endurance'?'':' · '+x.n+'/2')+
                ' · '+x.stat+' invested +'+x.invested+(x.last?' · '+x.last:''))+
                act(x.preferred?'Clear preference':'Prefer '+x.name,()=>action('preferClass',x.preferred?'none':x.id))).join('')+'</details>' : '')+
        note('See History for past fights and growth.');
    const type = o => o.kind === 'class' ? 'Class' : o.kind === 'passive' ? 'Passive' : o.evolution ? 'Evolution' : 'Skill';
    if (!g.offers.length) return '<div class="bb-scroll" tabindex="0">' + title('Growth', 'No open offer') + summary + '</div>';
    return browse(g.offers, o => o.name, type, o => {
        const later = o.kind === 'class';
        const paired = o.kind === 'skill' && o.options?.length > 1;
        const replacement = o.replace && select('Permanently give up', 'replacement', o.replace);
        const chosen = () => replacement?.current();
        const take = x => ask(`${x.name} as your final choice?${chosen() ? ' This replaces ' + chosen().name + ' permanently.' : ''}`,
            'Yes, select', () => action('accept', x.id, chosen()?.id || null));
        const decline = () => ask(later ? 'Defer your class choice? You can choose later with #class.' :
            paired ? 'Decline both styles permanently? Your Skill stays unchanged.' : o.name + ' permanently? This offer will not return.', later ? 'Yes, later' : 'Yes, decline', () => action('decline', o.id));
        return title(type(o), o.name) + note(o.text) + note(o.reason) + note(o.blocked) +
            (g.calm ? '' : note('Choose after combat.')) +
            (replacement?.html || '') +
            (o.options || [o]).map(x => `<section class="bb-rule">${x !== o ? `<h4>${esc(x.name)}</h4><p>${esc(x.text)}</p><p>${esc(x.reason)}</p>` : ''}
            ${act(later ? 'Choose…' : 'Accept…', () => take(x), 'bb-highlight', !g.calm || o.blocked || (replacement && !chosen()))}</section>`).join('') +
            act(later ? 'Later' : paired ? 'Decline both…' : 'Decline…', decline, '', !g.calm) + summary;
    }, { empty: 'No pending decisions.' });
}

export function learning({ model: { growth: g }, select, action, ask, act, note, title, split }) {
    const l = g.learning;
    const duration = select('Time', 'duration', g.durations, d => d.value);
    const lesson = (group, what, text) => {
        const d = duration.current();
        const task = group === 'manuals' ? { kind: 'study', material: what.id } : { kind: 'train', learn: what.key || what.id };
        action('learn', { ...task, ...durationFields(d.value) }, text, d.label);
    };
    const list = [['goals', 'Learning goals', 'Continue learning'], ['manuals', 'Manuals', 'Study'], ['teachers', 'Local teachers', 'Request lessons'],
        ['skills', 'Skills', 'Practice'], ['stats', 'Attributes', 'Train']];
    return split(title('Study & practice', 'Practice duration') +
        duration.html +
        note('Arcane workshops in towns and cities sell manuals for the six style techniques, bow techniques and Razor Cut. Equip the required gear to study.') +
        note(g.calm ? 'Practising a Skill you know runs at once, like a rest; a disturbance can cut it short. Study, goals and lessons prepare a turn.' : 'Resume learning after combat.'),
    list.filter(([group]) => l[group].length).map(([group, label, verb]) => `<h4>${label}</h4>` +
        l[group].map(what => {
            const text = what.name || what.label;
            const start = () => group === 'teachers' ? action('teach', what.id) : lesson(group, what, text);
            const abandon = () => ask('Abandon this goal and lose your learning points? ' + text, 'Yes, abandon', () => action('abandonGoal', what.id));
            return `<div class="bb-lesson"><span>${esc(text)}${what.why ? '<small> · '+esc(what.why)+'</small>' : ''} ${what.forecasts?.[duration.current()?.value] ? '<small>'+esc(what.forecasts[duration.current().value])+'</small>' : ''}</span>${act(verb, start, '', !!what.why || !g.calm || (group !== 'teachers' && !duration.current()))}
                ${group === 'goals' ? act('Abandon…', abandon, 'bb-warn', !g.calm) : ''}</div>`;
        }).join('')).join(''));
}
