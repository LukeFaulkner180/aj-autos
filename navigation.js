/* Modest navigation hints. Native links remain responsible for navigation. */
(function (root) {
  'use strict';
  function prefetchTarget(href, current) {
    try {
      const from = new URL(current), to = new URL(href, from);
      if (!['http:', 'https:'].includes(to.protocol) || to.origin !== from.origin) return null;
      const folder = from.pathname.slice(0, from.pathname.lastIndexOf('/') + 1);
      if (!to.pathname.startsWith(folder)) return null;
      const filename = to.pathname.slice(folder.length);
      if (!/^(?:|index\.html|used-cars\.html|services\.html|about\.html|reviews\.html|contact\.html|privacy\.html|vehicle\.html|car-[a-z0-9-]+\.html)$/.test(filename)) return null;
      if (to.pathname === from.pathname && to.search === from.search) return null;
      to.hash = '';
      return to.href;
    } catch { return null; }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { prefetchTarget };
  if (typeof document === 'undefined') return;
  const prepared = new Set();
  let timer;
  const allowed = () => !document.hidden && !root.navigator?.connection?.saveData && !['slow-2g', '2g'].includes(root.navigator?.connection?.effectiveType);
  function prepare(link, delay) {
    clearTimeout(timer);
    if (!link || !allowed()) return;
    const target = prefetchTarget(link.getAttribute('href'), location.href);
    if (!target || prepared.has(target) || prepared.size >= 8 || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    timer = setTimeout(() => {
      if (!allowed()) return;
      prepared.add(target);
      const hint = document.createElement('link'); hint.rel = 'prefetch'; hint.href = target;
      document.head.appendChild(hint);
    }, delay);
  }
  document.addEventListener('pointerover', event => prepare(event.target.closest?.('a[href]'), 100));
  document.addEventListener('focusin', event => prepare(event.target.closest?.('a[href]'), 0));
  document.addEventListener('pointerout', event => { if (event.target.closest?.('a[href]')) clearTimeout(timer); });
  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-load-map]');
    if (!button) return;
    const frame = button.closest('.map-frame'), map = frame?.querySelector('[data-map-src]');
    if (!map || !map.dataset.mapSrc?.startsWith('https://maps.google.com/maps?')) return;
    map.src = map.dataset.mapSrc; map.hidden = false;
    frame.querySelector('.map-placeholder').hidden = true;
  });
})(typeof window !== 'undefined' ? window : globalThis);
