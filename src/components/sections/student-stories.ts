const ranges = ['01–03', '04–06', '07–09'];
// Two 11% transitions leave three equal 26% reading ranges.
const transitions = [[.26, .37], [.63, .74]] as const;
const readingStops = [.13, .5, .87];
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function initStudentStories(track: HTMLElement) {
  const stage = track.querySelector<HTMLElement>('[data-story-stage]');
  const tools = track.querySelector<HTMLElement>('[data-story-tools]');
  const controls = track.querySelector<HTMLElement>('[data-chapter-controls]');
  const range = track.querySelector<HTMLElement>('[data-story-range]');
  const cue = track.querySelector<HTMLElement>('[data-scroll-cue]');
  const toggle = track.querySelector<HTMLButtonElement>('[data-story-toggle]');
  const jumps = [...track.querySelectorAll<HTMLButtonElement>('[data-story-jump]')];
  const chapters = [...track.querySelectorAll<HTMLElement>('[data-story-chapter]')];
  const images = [...track.querySelectorAll('img')];

  if (!stage || !tools || !controls || !range || !cue || !toggle || jumps.length !== ranges.length
    || chapters.length !== ranges.length || chapters.some(chapter => chapter.querySelectorAll('[data-story-profile]').length !== 3)
    || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;

  const canPin = matchMedia('(min-width: 46rem) and (min-height: 680px) and (prefers-reduced-motion: no-preference)');
  let near = false;
  let preparing = false;
  let ready = false;
  let pinned = false;
  let allRequested = false;
  let trackStart = 0;
  let scrollDistance = 1;
  let frame = 0;
  let lastDraw = '';

  const geometry = () => {
    trackStart = track.getBoundingClientRect().top + scrollY;
    scrollDistance = Math.max(1, track.offsetHeight - stage.offsetHeight);
  };

  const draw = () => {
    frame = 0;
    if (!pinned) return;
    const progress = clamp((scrollY - trackStart) / scrollDistance);
    let current = 0;
    let offset = 0;

    for (const [index, [start, end]] of transitions.entries()) {
      if (progress < start) break;
      if (progress < end) {
        const blend = (progress - start) / (end - start);
        const incoming = blend >= .5;
        current = incoming ? index + 1 : index;
        // Switch the whole chapter together so every visible portrait keeps its copy.
        offset = -4 * Math.sin(Math.PI * blend);
        break;
      }
      current = index + 1;
    }

    const drawing = current + ':' + offset;
    if (drawing === lastDraw) return;
    lastDraw = drawing;
    stage.style.setProperty('--story-offset', `${offset}px`);

    for (const [index, chapter] of chapters.entries()) {
      chapter.toggleAttribute('data-visible', index === current);
      chapter.inert = index !== current;
    }
    const label = ranges[current] + ' / 09';
    if (range.textContent !== label) range.textContent = label;
    cue.style.visibility = current === 0 ? '' : 'hidden';
    for (const [index, button] of jumps.entries()) {
      if (index === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
  };

  const schedule = () => {
    if (pinned && !frame) frame = requestAnimationFrame(draw);
  };

  const showStatic = (keepToggle: boolean) => {
    pinned = false;
    lastDraw = '';
    track.removeAttribute('data-sticky-stories');
    tools.hidden = !keepToggle;
    controls.hidden = true;
    toggle.textContent = 'Show scroll experience';
    for (const chapter of chapters) chapter.inert = false;
  };

  const updateMode = () => {
    if (!ready || !canPin.matches || allRequested) {
      showStatic(ready && canPin.matches && allRequested);
      return;
    }
    track.setAttribute('data-sticky-stories', '');
    tools.hidden = false;
    controls.hidden = false;
    toggle.textContent = 'View all 9 stories';

    if (stage.offsetHeight > (window.visualViewport?.height ?? innerHeight) + 1) {
      showStatic(false);
      return;
    }
    pinned = true;
    geometry();
    draw();
  };

  const prepare = async () => {
    if (!near || !canPin.matches || preparing || ready) return;
    preparing = true;
    images.forEach(image => { image.loading = 'eager'; });
    try {
      // Keep the readable static gallery if any supplied portrait fails.
      await Promise.all(images.map(image => image.decode()));
      ready = true;
      const rect = track.getBoundingClientRect();
      // Let a visitor already reading the static portraits opt into pinning.
      if (rect.top < -160 && rect.bottom > 0) allRequested = true;
      updateMode();
    } catch {
      showStatic(false);
    }
  };

  const proximity = new IntersectionObserver(([entry]) => {
    near = !!entry?.isIntersecting;
    void prepare();
  }, { rootMargin: '1100px 0px' });
  proximity.observe(track);

  const resize = () => {
    if (ready) updateMode();
    else void prepare();
  };
  const layout = new ResizeObserver(() => {
    if (!pinned) return;
    if (stage.offsetHeight > (window.visualViewport?.height ?? innerHeight) + 1) showStatic(false);
    else {
      geometry();
      schedule();
    }
  });
  layout.observe(stage);
  layout.observe(document.documentElement);
  window.addEventListener('resize', resize, { passive: true });
  window.visualViewport?.addEventListener('resize', resize, { passive: true });
  canPin.addEventListener('change', resize);
  window.addEventListener('scroll', schedule, { passive: true });

  toggle.addEventListener('click', () => {
    const before = toggle.getBoundingClientRect().top;
    allRequested = pinned;
    updateMode();
    const difference = toggle.getBoundingClientRect().top - before;
    if (difference) window.scrollBy({ top: difference, behavior: 'instant' });
    schedule();
  });

  for (const [index, button] of jumps.entries()) {
    button.addEventListener('click', () => {
      if (pinned) window.scrollTo({ top: trackStart + scrollDistance * readingStops[index], behavior: 'instant' });
    });
  }
}
