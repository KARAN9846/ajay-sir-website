export function initCareerExplorer(explorer: HTMLElement) {
  const tablist = explorer.querySelector<HTMLElement>('[data-stage-tabs]');
  const status = explorer.querySelector<HTMLElement>('[data-selection-status]');
  const panels = [...explorer.querySelectorAll<HTMLElement>('[data-stage-panel]')];
  const tabs = [...explorer.querySelectorAll<HTMLButtonElement>('[data-stage-tab]')];
  if (!tablist || !status || !tabs.length || tabs.length !== panels.length) return;

  const stages = tabs.map((tab, index) => {
    const panel = panels[index];
    return {
      tab,
      panel,
      id: panel.id,
      choices: panel.querySelector<HTMLFieldSetElement>('.choices'),
      radios: [...panel.querySelectorAll<HTMLInputElement>('input[type="radio"]')],
      details: [...panel.querySelectorAll<HTMLDetailsElement>('[data-pathway-detail]')],
      branches: [...panel.querySelectorAll('[data-career-branch]')],
    };
  });
  if (stages.some(({ id, tab, choices, radios, details, branches }) =>
    tab.dataset.stageTab !== id || !choices || !radios.length
      || radios.length !== details.length || radios.length !== branches.length
  )) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let transition: Animation | undefined;
  let activeStage = -1;

  const reveal = (element: HTMLElement) => {
    transition?.cancel();
    if (motion.matches || typeof element.animate !== 'function') return;
    transition = element.animate(
      [{ opacity: .82, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
      { duration: 230, easing: 'cubic-bezier(.22,.72,.26,1)' },
    );
  };

  const selectStage = (index: number, animate: boolean) => {
    if (activeStage === index) return;
    activeStage = index;
    status.textContent = '';
    for (const [i, { tab, panel }] of stages.entries()) {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.hidden = !active;
    }
    if (animate) reveal(stages[index].panel);
  };

  const activateTab = (index: number) => {
    selectStage(index, true);
    const hash = '#' + stages[index].id;
    if (location.hash !== hash) history.pushState(null, '', hash);
  };

  const indexForHash = () => stages.findIndex(({ id }) => location.hash === '#' + id);
  const syncFragment = () => {
    const index = indexForHash();
    if (index < 0 && location.hash && location.hash !== '#' + explorer.id) return;
    const next = Math.max(index, 0);
    const moveFocus = tablist.contains(document.activeElement);
    selectStage(next, false);
    if (moveFocus) stages[next].tab.focus({ preventScroll: true });
  };

  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Educational stage');

  for (const [i, stage] of stages.entries()) {
    const { tab, panel, id, choices, radios, details, branches } = stage;
    if (!choices) continue;
    // The same fragment points to the stage article in the static fallback
    // and to its visible tab once enhanced.
    panel.id = id + '-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', id);
    panel.removeAttribute('tabindex');
    tab.id = id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);

    tab.addEventListener('click', () => activateTab(i));
    tab.addEventListener('keydown', (event) => {
      let next: number;
      switch (event.key) {
        case 'ArrowLeft': next = (i + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': next = (i + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      activateTab(next);
      tabs[next].focus();
    });

    for (const [j, detail] of details.entries()) {
      detail.open = true;
      detail.toggleAttribute('data-current', j === 0);
      branches[j].toggleAttribute('data-current', j === 0);
      radios[j].checked = j === 0;
    }
    choices.hidden = false;
    choices.inert = false;
    choices.addEventListener('change', (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.checked) return;
      const j = radios.indexOf(input);
      if (j < 0) return;
      for (const [k, detail] of details.entries()) {
        detail.toggleAttribute('data-current', k === j);
        branches[k].toggleAttribute('data-current', k === j);
      }
      const title = details[j].querySelector('h4')?.textContent?.trim();
      status.textContent = title ? 'Showing ' + title + '.' : '';
      const body = details[j].querySelector<HTMLElement>('.detail-body');
      if (body) reveal(body);
    });
  }

  selectStage(Math.max(indexForHash(), 0), false);
  explorer.setAttribute('data-career-ready', '');
  explorer.setAttribute('data-career-enhanced', '');
  tablist.hidden = false;
  tablist.inert = false;
  window.addEventListener('hashchange', syncFragment);
  window.addEventListener('popstate', syncFragment);
  motion.addEventListener('change', () => { if (motion.matches) transition?.cancel(); });

  const initial = indexForHash();
  if (initial >= 0) {
    requestAnimationFrame(() => {
      if (indexForHash() === initial) tabs[initial].scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }

  const intro = explorer.querySelector<HTMLElement>('.section-intro');
  if (intro && !motion.matches && 'IntersectionObserver' in window && typeof intro.animate === 'function') {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;
      const entrance = intro.animate(
        [{ opacity: .76, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }],
        { duration: 440, easing: 'ease-out' },
      );
      const stop = () => { if (motion.matches) entrance.cancel(); };
      motion.addEventListener('change', stop);
      void entrance.finished.catch(() => {}).then(() => motion.removeEventListener('change', stop));
    }, { threshold: .15 });
    observer.observe(intro);
  }
}
