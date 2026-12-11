// @ts-check
import { esc, each, section, isSet, joinSet } from './util.js';

/** @typedef {import('./index.js').RenderContext} RenderContext */

/** @param {RenderContext} ctx */
export function renderAbout(ctx) {
  const { profile, education } = ctx.data;
  const body = `<div class="about">
<div class="about__text reveal">
${each(profile.about, (p) => `<p>${esc(p)}</p>`)}
<h3 class="eyebrow">Focus areas</h3>
<ul class="chips" role="list">${each(profile.focusAreas, (f) => `<li class="chip">${esc(f)}</li>`)}</ul>
${isSet(profile.location) ? `<p class="about__location">Based in ${esc(profile.location)}</p>` : ''}
</div>
<aside class="about__side reveal" aria-label="Education">
<div class="card card--edu">
<h3 class="eyebrow">Education</h3>
<ol class="edu" role="list">
${each(
  education,
  (e) => `<li class="edu__item">
<p class="edu__title">${esc(e.title)}</p>
${e.institution ? `<p class="edu__inst">${esc(e.institution)}</p>` : ''}
${isSet(e.detail) ? `<p class="edu__detail">${esc(e.detail)}</p>` : ''}
${joinSet([e.school, e.year]) ? `<p class="edu__detail">${joinSet([e.school, e.year])}</p>` : ''}
${isSet(e.expectedGraduation) ? `<p class="edu__detail">Expected graduation ${esc(e.expectedGraduation)}</p>` : ''}
</li>`,
)}
</ol>
</div>
</aside>
</div>`;
  return section({ id: 'about', index: '01 / About', title: 'About', body, layout: 'board' });
}
