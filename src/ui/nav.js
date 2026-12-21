// @ts-check
function initMenu() {
  const button = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#sections-nav');
  if (!(button instanceof HTMLButtonElement) || !nav) return;

  button.hidden = false;
  const expanded = () => button.getAttribute('aria-expanded') === 'true';
  const close = () => button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => button.setAttribute('aria-expanded', String(!expanded())));
  document.addEventListener('click', (event) => {
    if (expanded() && event.target instanceof Element && !button.contains(event.target)) close();
  });
  document.addEventListener('focusin', (event) => {
    if (event.target instanceof Element && event.target !== button && !nav.contains(event.target))
      close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && expanded()) {
      close();
      button.focus();
    }
  });
  window.matchMedia('(min-width: 800px)').addEventListener('change', close);
}

/** Marks the nav link of the section currently in view. */
export function initNav() {
  initMenu();
  const links = new Map(
    [...document.querySelectorAll('[data-nav]')].map((a) => [
      /** @type {HTMLElement} */ (a).dataset.nav,
      a,
    ]),
  );
  // Leadership belongs to the "Experience" nav item.
  const alias = /** @type {Record<string, string>} */ ({ leadership: 'experience' });
  const sections = [...document.querySelectorAll('main > section[id]')];
  if (!sections.length || !('IntersectionObserver' in window)) return;

  /** @param {string} id */
  const setCurrent = (id) => {
    const key = alias[id] ?? id;
    for (const [navId, a] of links) {
      if (navId === key) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
    },
    // A thin band across the middle of the viewport decides which section is "current".
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}
