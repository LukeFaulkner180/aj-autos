# Loading improvements - 8 December 2026

The client reported delays when switching between site pages. These changes keep the existing design and native page links while reducing requests, image bytes and repeated inventory processing.

## Independent baseline

Google PageSpeed Insights mobile tests against the published GitHub Pages preview before this change:

| Page | Performance | First contentful paint | Largest contentful paint | Blocking time | Layout shift |
| --- | --- | --- | --- | --- | --- |
| Home | 99/100 | 0.9 s | 2.0 s | 0 ms | 0 |
| Services | 100/100 | 0.9 s | 0.9 s | 0 ms | 0 |

- [Home baseline report](https://pagespeed.web.dev/analysis/https-lukefaulkner180-github-io-aj-autos/s1o9ftizx5lg9guqqm974t?form_factor=mobile), captured 8 December 2026 at 14:05 GMT.
- [Services baseline report](https://pagespeed.web.dev/analysis/https-lukefaulkner180-github-io-aj-autos-services-html/734awn94y8wqwm5b35cnk9?form_factor=mobile), captured at 14:08 GMT.

These are simulated initial mobile loads on slow 4G, not measured timings for this user's page switches. No field data was available. The high baseline scores mean a large score increase is not expected; reducing the work between pages is the focus.

The [published speed update retest](https://pagespeed.web.dev/analysis/https-lukefaulkner180-github-io-aj-autos/2cgcdqcbjumoq1t0v5w0i6?form_factor=mobile), captured at 14:25 GMT, scored **100/100** for mobile performance: FCP **0.9 s**, LCP **1.2 s**, speed index **1.1 s**, blocking time **0 ms**, layout shift **0**. This run predates the small static review carousel addition. Test runs vary; these are not guaranteed visitor timings.

The [final homepage retest including the review carousel](https://pagespeed.web.dev/analysis/https-lukefaulkner180-github-io-aj-autos-index-html/4ykwvppfvuxyvhndie5icp?form_factor=mobile), captured at **14:34 GMT**, also scored **100/100**: FCP **0.9 s**, LCP **1.2 s**, speed index **1.2 s**, blocking time **0 ms**, layout shift **0**. The live showroom search returned the matching car, its detail image loaded with high priority, the contact map loaded only after its button was pressed, the review arrows advanced the cards and the pause control changed state. The owner dashboard opened with the six-car inventory and no captured browser console errors.

## Changes

| Resource | Before | After |
| --- | --- | --- |
| Public CSS/JavaScript requests per page | 3 stylesheets + 7 scripts | 1 shared stylesheet + 1 shared script |
| Mobile hero image file | 209,162 bytes | 65,719 bytes |
| Larger hero image file | 209,162 bytes | 161,857 bytes |
| Workshop image file | 153,373 bytes | 58,917 bytes |
| Single example car image | 304,741-byte shared image sheet | 42,803-45,360-byte individual image |

Sizes above are encoded file bytes; actual transfers include HTTP overhead and depend on which responsive and lazy images the browser requests. Original source images are retained but no longer used by these visible image elements. The CSS fallback image sheet is disabled on the individual-image cards.

The homepage prioritises its responsive hero. Vehicle details prioritise their main image; offscreen cards remain lazy. Maps show an address and directions link immediately and load the external interactive frame on request.

Selected Google review excerpts are rendered into the home and reviews pages at build time. The carousel uses the shared local assets, no third-party widget script, review fetch or avatar images. Its timer runs only when visible and pauses during interaction and for reduced-motion preferences.

All public pages reference the same fingerprinted CSS and JavaScript. Browser caching can reuse them between pages, while changed contents produce new filenames. Hover/focus hints prepare only a small number of same-site public destinations; admin and external destinations are excluded. Save Data, slow 2G connections and hidden documents disable preparation. Browsers can ignore prefetch hints.

The inventory store reuses its validated state while the stored value is unchanged and clones only the records returned to callers. A synthetic 2.16 MB local inventory fixture with uploaded photos reduced the median time for 30 repeated reads from 195.57 ms to 0.03 ms in this environment. This is a local data-access microbenchmark, not a page-load or network speed claim. Cache isolation, storage failures and concurrent revisions remain tested.

## Maintenance and verification

Run `npm run check` after source changes. It regenerates bundles, checks JavaScript syntax and runs the inventory, rendering, owner, public controller, SEO, chat, navigation and build suites. Generated files are committed for Live Server and GitHub Pages.

GitHub Pages controls response cache lifetimes. This change does not promise longer server caching or eliminate DNS, network and hosting latency. There is no service worker or intercepted navigation. The preview remains noindex while client details are unconfirmed.

## Page switching and home-page reviews

Interactive maps initialise automatically as visitors approach the map section. This keeps Google Maps requests off the first screen on the home, about and contact pages. The workshop image also loads lazily from an image element.

Once the current page loads, the browser may fetch the main menu's HTML in the background using the Speculation Rules API or its prefetch hints. This also helps visitors who navigate by touch. Only same-site public links are eligible. On slow connections, prefetching is limited to user intent or skipped altogether.

All five review cards appear on the home page. The separate reviews document and its menu and footer entries are removed. The carousel advances every 4.2 seconds, respects reduced motion and waits during keyboard focus or active touch gestures. The reports above describe earlier published versions.
