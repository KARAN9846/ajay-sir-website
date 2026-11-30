const timing = { intro: 3900, converge: 720, reveal: 760, stall: 1500, playGrace: 2000 };

export function startHeroStory(story: HTMLElement) {
  const video = story.querySelector('video');
  const image = story.querySelector('img');
  if (!video || !image || story.dataset.stage !== 'intro') return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = matchMedia('(prefers-reduced-data: reduce)');
  const connection = (navigator as Navigator & {
    connection?: EventTarget & { saveData?: boolean };
  }).connection;
  const lifecycle = new AbortController();
  const options = { signal: lifecycle.signal };
  const started = Number(story.dataset.started);
  const at = (offset: number) => Math.max(0, started + offset - performance.now());
  let stageTimer = 0;
  let playbackMonitor = 0;

  story.dataset.initialized = '';
  story.style.setProperty('--converge-time', `${timing.converge}ms`);
  story.style.setProperty('--reveal-time', `${timing.reveal}ms`);

  const complete = (reason: string, natural = false) => {
    if (lifecycle.signal.aborted) return;
    lifecycle.abort();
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

  const load = () => {
    if (at(timing.intro) === 0) return;
    const compact = story.getBoundingClientRect().width < 480;
    const source = compact ? video.dataset.compactSrc : video.dataset.src;
    if (!source) {
      complete('unsupported');
      return;
    }
    video.preload = 'auto';
    video.src = source;
  };

  video.addEventListener('ended', () => complete('ended', true), options);
  video.addEventListener('error', () => complete('media-error'), options);
  story.addEventListener('hero-motion-stop', () => complete('stopped'), options);
  window.addEventListener('pagehide', () => complete('page-hidden'), options);
  window.addEventListener('hashchange', () => {
    if (location.hash && location.hash !== '#top') complete('fragment');
  }, options);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) complete('page-hidden');
  }, options);
  motion.addEventListener('change', () => { if (motion.matches) complete('reduced-motion'); }, options);
  reducedData.addEventListener('change', () => { if (reducedData.matches) complete('reduced-data'); }, options);
  connection?.addEventListener('change', () => { if (connection.saveData) complete('reduced-data'); }, options);

  if (motion.matches || reducedData.matches || connection?.saveData || document.hidden) {
    complete('static-preference');
    return;
  }
  if (!video.canPlayType('video/mp4; codecs="avc1.64001f"')) {
    complete('unsupported');
    return;
  }

  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { ...options, once: true });

  stageTimer = window.setTimeout(() => {
    story.dataset.stage = 'converging';
    stageTimer = window.setTimeout(reveal, timing.converge);
  }, at(timing.intro));
}

