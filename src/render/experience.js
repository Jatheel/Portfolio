// @ts-check
import { esc, each, section, isSet, joinSet } from './util.js';

/** @typedef {import('./index.js').RenderContext} RenderContext */
/** @typedef {import('../data/types.js').Role} Role */

/**
 * Timeline entry drawn as a solder pad on a trace.
 * @param {Role} r @param {number} i @param {'h3'|'h4'} [heading]
 */
export function timelineItem(r, i, heading = 'h3') {
  const where = joinSet([r.org, r.place, r.type]);
  return `<li class="timeline__item reveal" data-pad="${i}">
<span class="timeline__pad" aria-hidden="true"></span>
<div class="timeline__card card">
${isSet(r.period) ? `<p class="timeline__period">${esc(r.period)}</p>` : ''}
<${heading} class="timeline__title">${esc(r.title)}</${heading}>
${where ? `<p class="timeline__org">${where}</p>` : ''}
<p class="timeline__desc">${esc(r.description)}</p>
</div>
</li>`;
}

/** @param {RenderContext} ctx */
export function renderExperience(ctx) {
  const body = each(['Professional', 'Teaching'], (group) => {
    const roles = ctx.data.experience.filter((role) => role.group === group);
    return `<section class="experience-group">
<h3>${esc(group)}</h3>
<ol class="timeline" role="list">${each(roles, (role) => timelineItem(role, ctx.data.experience.indexOf(role), 'h4'))}</ol>
</section>`;
  });
  return section({
    id: 'experience',
    index: '04 / Experience',
    title: 'Experience',
    body,
    layout: 'trace',
  });
}
