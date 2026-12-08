// Selected, short review excerpts checked on Google. No remote widget or runtime request.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(await readFile(resolve(root, 'reviews.json'), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
if (new URL(data.sourceUrl).hostname !== 'www.google.com' || data.rating < 0 || data.rating > 5 || !Number.isInteger(data.reviewCount)) throw new Error('Check review source and rating');
const href = escape(data.sourceUrl);
const wordmark = '<span class="google-word" aria-label="Google"><i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i></span>';
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(data.checkedAt + 'T12:00:00Z'));
const cards = data.reviews.map(review => {
  if (!Number.isInteger(review.stars) || review.stars < 1 || review.stars > 5) throw new Error('Invalid review stars');
  return `<article class="google-review-card"><a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="Read ${escape(review.author)}'s ${review.stars}-star review on Google (opens in a new tab)"><div class="google-review-author"><span class="review-avatar" aria-hidden="true">${escape(review.initials)}</span><div><h3>${escape(review.author)}</h3><span>Google review</span></div></div><span class="review-stars" role="img" aria-label="${review.stars} out of 5 stars">${'★'.repeat(review.stars)}</span><blockquote>“${escape(review.excerpt)}${review.truncated ? '…' : ''}”</blockquote><span class="review-source">Read on Google <span aria-hidden="true">↗</span></span></a></article>`;
}).join('\n');
const section = `<section class="google-reviews-section section-space" id="google-reviews" aria-labelledby="reviews-heading"><div class="container"><div class="section-heading"><div><p class="eyebrow">CUSTOMER EXPERIENCES</p><h2 id="reviews-heading">IN THEIR<br><span>OWN WORDS.</span></h2></div><p>A few words from our customers.<br>Selected excerpts from our dealership's Google reviews.</p></div><div class="google-reviews-layout"><aside class="google-rating-summary">${wordmark}<h3>Customer reviews</h3><div class="google-rating-number"><strong>${data.rating.toFixed(1)}</strong><span>/ 5</span></div><span class="review-stars rating-stars" role="img" aria-label="${data.rating} out of 5 stars"><span aria-hidden="true">★★★★★</span><span aria-hidden="true" style="width:${data.rating * 20}%">★★★★★</span></span><a class="review-count-link" href="${href}" target="_blank" rel="noopener noreferrer">See all ${data.reviewCount} Google reviews <span aria-hidden="true">↗</span></a><p class="review-checked">Rating checked <time datetime="${escape(data.checkedAt)}">${date}</time>.</p><a class="text-link" href="reviews.html">More about our reviews</a></aside><div class="reviews-carousel" data-reviews-carousel role="region" aria-roledescription="carousel" aria-label="Selected Google reviews"><div class="reviews-track" id="google-reviews-track" tabindex="0" aria-label="Customer reviews; scroll to read more">${cards}</div><div class="reviews-carousel-controls"><span class="reviews-scroll-hint">Scroll for more reviews</span><button class="review-motion-toggle" data-review-motion type="button" aria-pressed="false" hidden>Pause scrolling</button><div class="review-arrows"><button type="button" data-review-direction="-1" aria-label="Previous review" aria-controls="google-reviews-track" hidden>←</button><button type="button" data-review-direction="1" aria-label="Next review" aria-controls="google-reviews-track" hidden>→</button></div></div></div></div></div></section>`;
for (const page of ['index.html', 'reviews.html']) {
  const path = resolve(root, page), html = await readFile(path, 'utf8');
  const pattern = /<section class="(?:reviews-section section-space|google-reviews-section section-space)" id="google-reviews"[\s\S]*?<\/section>/;
  if (!pattern.test(html)) throw new Error(`Reviews section not found in ${page}`);
  let prepared = html.replace(pattern, section);
  if (page === 'reviews.html') {
    prepared = prepared.replace('href="reviews.html">More about our reviews</a>', 'href="contact.html">Questions about your visit?</a>');
    prepared = prepared.replace(/(<a class="button" href=")[^"]+(" target="_blank" rel="noopener noreferrer">Find us & leave a review<\/a>)/, `$1${href}$2`);
  }
  await writeFile(path, prepared);
}
console.log(`Prepared ${data.reviews.length} selected Google review excerpts (${data.checkedAt}).`);
