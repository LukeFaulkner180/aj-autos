/* Native horizontal scrolling: pause on interaction, when offscreen or for reduced motion. */
(function (root) {
  'use strict';
  if (typeof document === 'undefined') return;
  document.querySelectorAll('[data-reviews-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.reviews-track'), toggle = carousel.querySelector('[data-review-motion]');
    if (!track || !toggle) return;
    const motion = root.matchMedia?.('(prefers-reduced-motion: reduce)');
    let paused = !!motion?.matches, hovered = false, visible = false, timer;
    function schedule() {
      clearTimeout(timer);
      if (paused || hovered || !visible || document.hidden || carousel.contains(document.activeElement)) return;
      timer = setTimeout(() => { move(1); schedule(); }, 5500);
    }
    function move(direction) {
      const max = track.scrollWidth - track.clientWidth;
      if (max < 2) return;
      const step = track.querySelector('.google-review-card').getBoundingClientRect().width + 18;
      let left = track.scrollLeft + direction * step;
      if (direction > 0 && track.scrollLeft >= max - 3) left = 0;
      else if (direction < 0 && track.scrollLeft <= 3) left = max;
      track.scrollTo({ left: Math.max(0, Math.min(left, max)), behavior: motion?.matches ? 'auto' : 'smooth' });
    }
    function updateToggle() { toggle.textContent = paused ? 'Play scrolling' : 'Pause scrolling'; toggle.setAttribute('aria-pressed', String(paused)); }
    toggle.hidden = false; updateToggle();
    toggle.addEventListener('click', () => { paused = !paused; updateToggle(); schedule(); });
    carousel.querySelectorAll('[data-review-direction]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => { move(Number(button.dataset.reviewDirection)); schedule(); });
    });
    carousel.addEventListener('mouseenter', () => { hovered = true; schedule(); });
    carousel.addEventListener('mouseleave', () => { hovered = false; schedule(); });
    carousel.addEventListener('focusin', schedule);
    carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
    track.addEventListener('pointerdown', () => { paused = true; updateToggle(); schedule(); });
    document.addEventListener('visibilitychange', schedule);
    motion?.addEventListener('change', () => { paused = !!motion.matches; updateToggle(); schedule(); });
    if (typeof root.IntersectionObserver === 'function') {
      const observer = new root.IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }, { threshold: 0.2 });
      observer.observe(carousel);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
