/* Prepare public destinations while keeping the browser in charge of navigation. */
(function (root) {
  'use strict';
  function prefetchTarget(href, current) {
    try {
      const from = new URL(current), to = new URL(href, from);
      if (!['http:', 'https:'].includes(to.protocol) || to.origin !== from.origin) return null;
      const folder = from.pathname.slice(0, from.pathname.lastIndexOf('/') + 1);
      if (!to.pathname.startsWith(folder)) return null;
      const filename = to.pathname.slice(folder.length);
      if (!/^(?:|index\.html|used-cars\.html|services\.html|about\.html|contact\.html|privacy\.html|vehicle\.html|car-[a-z0-9-]+\.html)$/.test(filename)) return null;
      const homePath = path => path.replace(/\/index\.html$/, '/');
      if (homePath(to.pathname) === homePath(from.pathname) && to.search === from.search) return null;
      to.hash = '';
      return to.href;
    } catch { return null; }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { prefetchTarget };
  if (typeof document === 'undefined') return;

  const prepared = new Set();
  const supportsRules = root.HTMLScriptElement?.supports?.('speculationrules');
  let timer;
  function allowed() {
    const connection = root.navigator?.connection;
    return !document.hidden && !document.prerendering && !connection?.saveData
      && !['slow-2g', '2g'].includes(connection?.effectiveType);
  }
  function targetForLink(link) {
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return null;
    return prefetchTarget(link.getAttribute('href'), location.href);
  }
  function prefetch(targets) {
    if (!allowed()) return;
    const urls = [...new Set(targets)].filter(url => url && !prepared.has(url)).slice(0, 10 - prepared.size);
    if (!urls.length) return;
    urls.forEach(url => prepared.add(url));
    if (supportsRules) {
      const rules = document.createElement('script');
      rules.type = 'speculationrules';
      rules.textContent = JSON.stringify({ prefetch: [{ source: 'list', urls, eagerness: 'immediate' }] });
      document.head.appendChild(rules);
      return;
    }
    for (const url of urls) {
      const hint = document.createElement('link');
      hint.rel = 'prefetch';
      hint.href = url;
      document.head.appendChild(hint);
    }
  }
  function prepareLink(link, delay) {
    clearTimeout(timer);
    const target = targetForLink(link);
    if (!target || !allowed() || prepared.has(target)) return;
    if (delay) timer = setTimeout(() => prefetch([target]), delay);
    else prefetch([target]);
  }
  function prepareMenuPages() {
    // Warm document HTML after the current page has loaded, including on touchscreens.
    if (!allowed() || root.navigator?.connection?.effectiveType === '3g') return;
    const links = [...document.querySelectorAll('#primary-nav a[href]')];
    const targets = links.map(targetForLink).filter(url => url && !new URL(url).search);
    prefetch(targets);
  }
  function prepareAfterLoad() {
    if (root.requestIdleCallback) root.requestIdleCallback(prepareMenuPages, { timeout: 650 });
    else setTimeout(prepareMenuPages, 100);
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', prepareAfterLoad, { once: true });
  else if (document.readyState === 'complete') prepareAfterLoad();
  else root.addEventListener('load', prepareAfterLoad, { once: true });

  document.addEventListener('pointerover', event => prepareLink(event.target.closest?.('a[href]'), 100));
  document.addEventListener('focusin', event => prepareLink(event.target.closest?.('a[href]'), 0));
  document.addEventListener('pointerdown', event => {
    if (event.button === 0) prepareLink(event.target.closest?.('a[href]'), 0);
  });
  document.addEventListener('pointerout', event => {
    if (event.target.closest?.('a[href]')) clearTimeout(timer);
  });

  // Keep Maps off the initial request path, even when the browser's lazy-loading
  // distance would start the embed far below the first screen.
  const map = document.querySelector('template[data-interactive-map]');
  if (map) {
    const showMap = () => map.replaceWith(map.content);
    if (!root.IntersectionObserver) showMap();
    else {
      const observer = new root.IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        showMap();
      }, { rootMargin: '240px' });
      observer.observe(map.parentElement);
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
