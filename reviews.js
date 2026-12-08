/* Automatic scrolling with native swipe/arrow navigation and no playback controls. */
(function (root) {
  'use strict';
  if (typeof document === 'undefined') return;
  document.querySelectorAll('[data-reviews-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.reviews-track');
    if (!track) return;
    const motion = root.matchMedia?.('(prefers-reduced-motion: reduce)');
    let touching = false, visible = false, timer;
    function schedule() {
      clearTimeout(timer);
      if (motion?.matches || touching || !visible || document.hidden || carousel.contains(document.activeElement)) return;
      timer = setTimeout(() => { move(1); schedule(); }, 4200);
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
    carousel.querySelectorAll('[data-review-direction]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => { move(Number(button.dataset.reviewDirection)); schedule(); });
    });
    carousel.addEventListener('focusin', schedule);
    carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
    track.addEventListener('pointerdown', () => { touching = true; schedule(); });
    root.addEventListener('pointerup', () => { touching = false; schedule(); });
    root.addEventListener('pointercancel', () => { touching = false; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    motion?.addEventListener('change', schedule);
    if (typeof root.IntersectionObserver === 'function') {
      const observer = new root.IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }, { threshold: 0.2 });
      observer.observe(carousel);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
