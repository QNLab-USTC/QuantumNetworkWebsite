{
  const hero = document.querySelector('.lab-hero');
  const stage = hero.querySelector('.lab-hero-inner');
  const slides = stage.querySelectorAll('.lab-slide');
  const controls = hero.querySelector('.lab-slide-controls');
  const dots = controls.querySelectorAll('.lab-slide-dot');
  const toggle = controls.querySelector('.lab-slide-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !reducedMotion.matches;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (playing && !document.hidden) {
      timer = setTimeout(() => move(1), 7000);
    }
  }

  function move(step) {
    if (!step) return schedule();
    stage.classList.add('has-moved');
    stage.classList.toggle('is-reversed', step < 0);
    slides[current].inert = true;
    dots[current].removeAttribute('aria-current');
    current = (current + step + slides.length) % slides.length;
    slides[current].inert = false;
    dots[current].setAttribute('aria-current', 'true');
    schedule();
  }

  function setPlaying(enabled) {
    playing = enabled;
    toggle.setAttribute('aria-label', playing ? toggle.dataset.pause : toggle.dataset.play);
    toggle.querySelector('i').className = playing ? 'ion-pause' : 'ion-play';
    stage.setAttribute('aria-live', playing ? 'off' : 'polite');
    schedule();
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => move(index - current)));
  controls.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => move(Number(button.dataset.step)));
  });
  controls.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
  toggle.addEventListener('click', () => setPlaying(!playing));
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => setPlaying(!reducedMotion.matches));

  let start;
  stage.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
    clearTimeout(timer);
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (start) {
      const end = event.changedTouches[0];
      const distance = start.clientX - end.clientX;
      if (Math.abs(distance) > Math.max(45, Math.abs(start.clientY - end.clientY))) {
        move(Math.sign(distance));
      }
    }
    schedule();
  });
  stage.addEventListener('touchcancel', schedule);

  controls.hidden = false;
  setPlaying(playing);
}
