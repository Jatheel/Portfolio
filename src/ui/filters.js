// @ts-check
/** Category filter for project cards; the bar stays hidden without JS. */
export function initFilters() {
  const bar = document.querySelector('[data-filters]');
  const cards = /** @type {HTMLElement[]} */ ([
    ...document.querySelectorAll('[data-project-list] > [data-category]'),
  ]);
  const status = document.querySelector('[data-filter-status]');
  if (!(bar instanceof HTMLElement) || !cards.length) return;

  const buttons = /** @type {HTMLButtonElement[]} */ ([...bar.querySelectorAll('[data-filter]')]);
  bar.hidden = false;
  const toggle = document.querySelector('[data-project-toggle]');
  const extra = cards.filter((card) => !card.classList.contains('project-card--featured'));
  let expanded = false;

  /** @param {string} value */
  function select(value) {
    let shown = 0;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter === value));
    for (const card of cards) {
      const match =
        value === 'all' ? expanded || !extra.includes(card) : card.dataset.category === value;
      card.classList.toggle('is-filtered-out', !match);
      if (match) shown += 1;
    }
    if (toggle instanceof HTMLButtonElement) {
      toggle.hidden = value !== 'all' || !extra.length;
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.textContent = expanded ? 'Show fewer projects' : 'More projects';
    }
    if (status) status.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}`;
  }

  toggle?.addEventListener('click', () => {
    expanded = !expanded;
    select('all');
    if (expanded) {
      extra[0].tabIndex = -1;
      extra[0].focus({ preventScroll: true });
    }
  });
  select('all');

  bar.addEventListener('click', (e) => {
    const btn = /** @type {HTMLElement} */ (e.target).closest('[data-filter]');
    if (btn instanceof HTMLButtonElement) select(btn.dataset.filter ?? 'all');
  });
}
