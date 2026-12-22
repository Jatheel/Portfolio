// @ts-check
import { esc, each, icon, cvDownload, isSet, extLink } from './util.js';

/** @typedef {import('./index.js').RenderContext} RenderContext */

/**
 * Monogram on a chip outline; used until a photo is confirmed.
 * @param {string} initials
 */
function monogram(initials) {
  const pins = [18, 34, 50, 66, 82]
    .map(
      (p) =>
        `<line x1="${p}" y1="4" x2="${p}" y2="14"/><line x1="${p}" y1="86" x2="${p}" y2="96"/><line x1="4" y1="${p}" x2="14" y2="${p}"/><line x1="86" y1="${p}" x2="96" y2="${p}"/>`,
    )
    .join('');
  return `<svg class="monogram" viewBox="0 0 100 100" width="120" height="120" role="img" aria-label="${esc(initials)} monogram">
<g class="monogram__pins">${pins}</g>
<rect class="monogram__body" x="14" y="14" width="72" height="72" rx="8"/>
<circle class="monogram__notch" cx="26" cy="26" r="3"/>
<text class="monogram__text" x="50" y="58" text-anchor="middle">${esc(initials)}</text>
</svg>`;
}

/**
 * @param {RenderContext} ctx
 */
function avatar(ctx) {
  const { profile } = ctx.data;
  const img = isSet(profile.photo)
    ? ctx.picture(String(profile.photo), profile.name, 'hero__photo')
    : '';
  return img || monogram(profile.initials);
}

/** Seven copper leads per edge carry signals away from the chip. */
function chipTraces() {
  const banks = [0, 90, 180, 270].map((angle, side) => {
    const pads = [];
    const pulses = [];
    const leads = Array.from({ length: 7 }, (_, i) => {
      const y = 178 + i * 24;
      const bend = (i + side) % 3 === 0 ? 5 : 0;
      const end = 38 + ((i * 17 + side * 11) % 62);
      const path = `M 154 ${y} h -28 l -8 ${bend} H ${end}`;
      // Round caps turn zero-length segments into dots, all in one path per side.
      pads.push(`M${end} ${y + bend}h0`);
      if ((i + side) % 3 === 1) {
        pulses.push(
          `<path d="${path}" pathLength="100" class="chip__pulse chip__pulse--${i + side}"/>`,
        );
      }
      return path;
    }).join('');
    return `<g transform="rotate(${angle} 250 250)">
<path d="${leads}" class="chip__trace"/>
<path d="${leads}" class="chip__nodes"/>
<path d="${pads.join('')}" stroke="currentColor" stroke-width="5.6" stroke-linecap="round"/>
${pulses.join('')}</g>`;
  });
  return `<svg aria-hidden="true" viewBox="0 0 500 500" class="chip__traces" fill="none">
${banks.join('')}
<rect x="154" y="154" width="192" height="192" class="chip__outline"/>
<rect x="154" y="154" width="192" height="192" class="chip__outline chip__nodes"/>
</svg>`;
}

/**
 * Hero numbers are computed from the data so they cannot drift from the truth.
 * @param {RenderContext} ctx
 */
export function heroStats(ctx) {
  const { projects, profile, lankaTourRecords } = ctx.data;
  return [
    { value: projects.length, label: 'total projects' },
    { value: profile.modelsEvaluatedMinimum, suffix: '+', label: 'models evaluated' },
    { value: Math.floor(lankaTourRecords / 1000), suffix: 'K+', label: 'data records processed' },
  ];
}

/** @param {RenderContext} ctx */
export function renderHero(ctx) {
  const { profile } = ctx.data;
  const [firstRole] = profile.roles;
  const titles = profile.title.split(' · ');
  const middle = Math.ceil(titles.length / 2);
  const title = [titles.slice(0, middle), titles.slice(middle)]
    .filter((group) => group.length)
    .map((group) => esc(group.join(' · ')))
    .join('<span class="hero__divider"> · </span>');

  return `<section class="hero" id="hero" aria-labelledby="hero-title" data-layout="chip">
<div class="hero__inner">
<div class="hero__chip">${chipTraces()}${avatar(ctx)}</div>
<div class="hero__copy">
<h1 class="hero__title" id="hero-title">${esc(profile.name)}</h1>
<p class="hero__role">${title}</p>
<p class="hero__intro">${esc(profile.intro)}</p>
<p class="hero__rotator">I build
<span class="rotator" data-rotator data-words="${esc(JSON.stringify(profile.roles))}" aria-hidden="true">${esc(firstRole)}</span>
<span class="visually-hidden">${esc(profile.roles.join(', '))}</span></p>
<div class="hero__ctas">
<a class="btn btn--primary" href="#projects">See projects ${icon('arrow')}</a>
${cvDownload(ctx) || `<a class="btn btn--ghost" href="#contact">Get in touch ${icon('mail')}</a>`}
</div>
<dl class="stats">
${each(
  heroStats(ctx),
  (s) => `<div class="stat">
<dt class="stat__label">${esc(s.label)}</dt>
<dd class="stat__value"><span data-count="${s.value}">${s.value}</span>${s.suffix ?? ''}</dd>
</div>`,
)}
</dl>
<div class="hero__profiles">
${extLink(profile.linkedin, 'LinkedIn')}
${extLink(profile.github, 'GitHub')}
${extLink(profile.huggingFace, 'Hugging Face')}
</div>
</div>
</div>
</section>`;
}
