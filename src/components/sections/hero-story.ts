const timing = { intro: 3900, converge: 720, reveal: 760, stall: 1500, playGrace: 2000 };
const visibleShare = .5;
const hasInternalFragment = () => Boolean(location.hash && location.hash !== '#top');

export function startHeroStory(story: HTMLElement) {
  const frame = story.querySelector<HTMLElement>('.frame');
  const video = story.querySelector('video');
  const image = story.querySelector('img');
  const stop = story.querySelector<HTMLButtonElement>('[data-stop-motion]');
  if (!frame || !video || !image || !stop) return false;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = matchMedia('(prefers-reduced-data: reduce)');
  const connection = (navigator as Navigator & {
    connection?: EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number };
  }).connection;
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  const documentTransfer = navigation?.responseStart
    ? (navigation.responseEnd || performance.now()) - navigation.responseStart
    : 0;
  const isConstrained = () => ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '')
    || ((connection?.downlink ?? 0) > 0 && (connection?.downlink ?? 0) < 2 && documentTransfer > 1000);
  const lifecycle = new AbortController();
  const options = { signal: lifecycle.signal };
  let observer: IntersectionObserver | undefined;
  let stageTimer = 0;
  let playbackMonitor = 0;

  const complete = (reason: string, natural = false) => {
    if (lifecycle.signal.aborted) return;
    lifecycle.abort();
    observer?.disconnect();
    window.clearTimeout(stageTimer);
    window.clearInterval(playbackMonitor);
    story.dataset.completedBy = reason;

    if (natural) {
      story.dataset.concluded = '';
      video.removeAttribute('aria-hidden');
      video.setAttribute('role', 'img');
      video.setAttribute('aria-label', image.alt);
    } else if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }

    if (story.dataset.stage !== 'complete') {
      if (stop === document.activeElement) {
        stop.setAttribute('data-retain-focus', '');
        stop.addEventListener('blur', () => stop.removeAttribute('data-retain-focus'), { once: true });
      }
      stop.tabIndex = -1;
      stop.setAttribute('aria-disabled', 'true');
      stop.setAttribute('aria-label', 'Done. Animation ended');
      stop.textContent = 'Done';
      story.dataset.stage = 'complete';
    }
    story.dispatchEvent(new Event('hero-motion-end', { bubbles: true }));
  };

  const play = () => {
    story.dataset.stage = 'playing';
    const deadline = performance.now() + video.duration * 1000 + timing.playGrace;
    let lastTime = video.currentTime;
    let lastProgress = performance.now();

    playbackMonitor = window.setInterval(() => {
      const now = performance.now();
      if (video.currentTime > lastTime) {
        lastTime = video.currentTime;
        lastProgress = now;
      }
      if (now > deadline || now - lastProgress >= timing.stall) complete('stalled');
    }, 200);
    void video.play().catch(() => complete('play-rejected'));
  };

  const reveal = () => {
    // Wait for a contiguous buffer to the end. A single decoded frame does
    // not establish that the whole cinematic sequence can play smoothly.
    const ranges = video.buffered;
    const buffered = Number.isFinite(video.duration) && ranges.length === 1
      && ranges.start(0) <= .05 && ranges.end(0) >= video.duration - .08;
    if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !buffered) {
      complete('load-budget');
      return;
    }
    story.dataset.stage = 'revealing';
    stageTimer = window.setTimeout(play, timing.reveal);
  };

  const begin = (width: number) => {
    if (lifecycle.signal.aborted || story.dataset.stage !== 'complete') return;
    observer?.disconnect();
    if (isConstrained()) {
      complete('constrained-network');
      return;
    }
    const compact = width < 480;
    const source = compact ? video.dataset.compactSrc : video.dataset.src;
    if (!source) {
      complete('unsupported');
      return;
    }
    story.style.setProperty('--converge-time', `${timing.converge}ms`);
    story.style.setProperty('--reveal-time', `${timing.reveal}ms`);
    story.dataset.stage = 'intro';
    stageTimer = window.setTimeout(() => {
      story.dataset.stage = 'converging';
      stageTimer = window.setTimeout(reveal, timing.converge);
    }, timing.intro);
    video.preload = 'auto';
    video.src = source;
  };

  const staticReason = navigation?.type === 'back_forward' ? 'history'
    : hasInternalFragment() ? 'fragment'
    : document.hidden ? 'page-hidden'
    : motion.matches ? 'reduced-motion'
    : reducedData.matches || connection?.saveData ? 'reduced-data'
    : isConstrained() ? 'constrained-network'
    : !video.canPlayType('video/mp4; codecs="avc1.64001f"') ? 'unsupported'
    : undefined;
  if (staticReason) {
    complete(staticReason);
    return false;
  }

  video.addEventListener('ended', () => complete('ended', true), options);
  video.addEventListener('error', () => complete('media-error'), options);
  stop.addEventListener('click', () => {
    story.dispatchEvent(new Event('hero-motion-stop', { bubbles: true }));
  }, options);
  story.addEventListener('hero-motion-stop', () => complete('stopped'), options);
  window.addEventListener('pagehide', () => complete('page-hidden'), options);
  window.addEventListener('hashchange', () => {
    if (hasInternalFragment()) complete('fragment');
  }, options);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) complete('page-hidden');
  }, options);
  motion.addEventListener('change', () => { if (motion.matches) complete('reduced-motion'); }, options);
  reducedData.addEventListener('change', () => { if (reducedData.matches) complete('reduced-data'); }, options);
  connection?.addEventListener('change', () => {
    if (connection.saveData) complete('reduced-data');
  }, options);

  const waitForVisibility = () => {
    if (lifecycle.signal.aborted) return;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= visibleShare) {
          begin(entry.boundingClientRect.width);
        }
      }, { threshold: visibleShare });
      observer.observe(frame);
    } else {
      const rect = frame.getBoundingClientRect();
      const visibleHeight = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
      if (rect.height > 0 && visibleHeight >= rect.height * visibleShare) begin(rect.width);
      else complete('visibility-unsupported');
    }
  };

  // Give the still image a paint before the optional MP4 competes for bandwidth.
  // Starting after it decodes also avoids coupling the intro to window.load.
  void image.decode().catch(() => {}).then(() => {
    if (lifecycle.signal.aborted) return;
    requestAnimationFrame(() => requestAnimationFrame(waitForVisibility));
  });
  return true;
}

