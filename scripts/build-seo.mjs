// Preview-safe metadata. Production URLs are generated after business approval.
import { readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const pages = {
  'index.html': ['AJ Autos | Used Cars & Servicing in Ringshall, Suffolk', 'Explore used cars, vehicle servicing and mechanical repairs at AJ Autos in Ringshall, near Needham Market. Call 07496 297013 to enquire.', 'Home'],
  'used-cars.html': ['Used Cars in Ringshall, Suffolk | AJ Autos', 'Explore the AJ Autos showroom. Search by make, price, fuel and transmission, save your favourites and arrange a viewing in Ringshall.', 'Used cars'],
  'services.html': ['Car Servicing & Repairs in Ringshall | AJ Autos', 'Vehicle servicing, brakes, suspension, batteries and mechanical repairs in Ringshall. £55 hourly labour rate and a free wash with every car booked in.', 'Servicing and repairs'],
  'about.html': ['About AJ Autos | Car Sales & Care in Ringshall', 'Find out about AJ Autos in Ringshall, near Needham Market. Used car sales, servicing and mechanical repairs with honest advice and quality workmanship.', 'About AJ Autos'],
  'reviews.html': ['AJ Autos Reviews | Moved to the Home Page', 'Customer reviews are now part of the AJ Autos home page. Continue to read feedback from our customers on Google.', 'Customer reviews'],
  'contact.html': ['Contact & Find AJ Autos | Ringshall, IP14 2JB', 'Contact AJ Autos on 07496 297013 or make an enquiry. Find us at Chequers Garage, Lower Farm Road, Ringshall, near Needham Market, IP14 2JB.', 'Contact AJ Autos'],
  'privacy.html': ['Privacy Information | AJ Autos', 'How the AJ Autos demonstration website handles enquiries, saved cars, owner inventory and external services.', 'Privacy information'],
  'admin.html': ['AJ Autos Stockroom | Owner Dashboard', 'Manage the AJ Autos forecourt: vehicle listings, asking prices, descriptions, photos, listing status and customer chat preview.', 'Owner stockroom'],
  'vehicle.html': ['Vehicle Details | AJ Autos', 'View vehicle information, specifications and photos, and contact AJ Autos to arrange a viewing.', 'Vehicle details']
};
const indexablePages = ['index.html', 'used-cars.html', 'services.html', 'about.html', 'contact.html'];

export function validateConfig(config) {
  if (!['preview', 'production'].includes(config.mode)) throw new Error('SEO mode must be preview or production.');
  if (config.mode !== 'production') return { production: false, origin: '' };
  if (config.businessConfirmed !== true) throw new Error('Confirm the business details before enabling production SEO.');
  let url;
  try { url = new URL(config.siteOrigin); } catch { throw new Error('Set the confirmed production site origin.'); }
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || url.pathname !== '/' || ['localhost', '127.0.0.1'].includes(url.hostname) || url.hostname.endsWith('.invalid') || url.hostname === 'example.com') throw new Error('Use a confirmed HTTPS website origin, with no path, query or credentials.');
  return { production: true, origin: url.origin };
}

export function metadata(filename, config, fallbackTitle = 'AJ Autos') {
  const { production, origin } = validateConfig(config);
  const definition = pages[filename] || [fallbackTitle, 'Illustrative vehicle listing for the AJ Autos client demonstration. Contact AJ Autos for confirmed stock.', 'Example vehicle'];
  const [title, description, label] = definition;
  const indexable = production && indexablePages.includes(filename);
  const canonical = indexable ? `${origin}/${filename === 'index.html' ? '' : filename}` : '';
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta name="robots" content="${indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}">`,
    '<meta name="theme-color" content="#126bd6">',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="en_GB">',
    '<meta property="og:site_name" content="AJ Autos">',
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(title)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`
  ];
  if (canonical) tags.push(`<link rel="canonical" href="${canonical}">`, `<meta property="og:url" content="${canonical}">`);
  if (origin) tags.push(`<meta property="og:image" content="${origin}/assets/share-card.jpg">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta property="og:image:alt" content="AJ Autos — car sales, servicing and repairs">', `<meta name="twitter:image" content="${origin}/assets/share-card.jpg">`);
  if (indexable) {
    const business = config.business;
    const id = `${origin}/#business`;
    const graph = [
      { '@type': ['AutoDealer', 'AutoRepair'], '@id': id, name: business.name, url: origin + '/', telephone: business.telephone, email: business.email, image: origin + '/assets/blue-hero.jpg', logo: origin + '/assets/icon-192.png', address: { '@type': 'PostalAddress', streetAddress: business.streetAddress, addressLocality: business.addressLocality, postalCode: business.postalCode, addressCountry: business.addressCountry }, sameAs: business.sameAs || [], ...(business.openingHoursSpecification?.length ? { openingHoursSpecification: business.openingHoursSpecification } : {}) },
      { '@type': 'WebSite', '@id': `${origin}/#website`, url: origin + '/', name: business.name, publisher: { '@id': id }, inLanguage: 'en-GB' },
      { '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: title, description, isPartOf: { '@id': `${origin}/#website` }, about: { '@id': id }, inLanguage: 'en-GB' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' }, ...(filename === 'index.html' ? [] : [{ '@type': 'ListItem', position: 2, name: label, item: canonical }])] }
    ];
    tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`);
  }
  return { tags: tags.join('\n  '), canonical, indexable };
}

export function applyMetadata(html, filename, config) {
  const fallbackTitle = (html.match(/<title>(.*?)<\/title>/s) || [])[1] || 'Vehicle details | AJ Autos';
  const seo = metadata(filename, config, fallbackTitle);
  return html.replace(/<head>([\s\S]*?)<\/head>/, (_, content) => {
    let head = content.replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/g, '')
      .replace(/<title>[\s\S]*?<\/title>/g, '')
      .replace(/<meta\s+(?:name|property)="(?:description|robots|theme-color|og:[^"]+|twitter:[^"]+)"[^>]*>/g, '')
      .replace(/<link\s+rel="canonical"[^>]*>/g, '')
      .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
    return `<head>${head.trimEnd()}\n  <!-- SEO:START -->\n  ${seo.tags}\n  <!-- SEO:END -->\n</head>`;
  });
}

export function robots(config) {
  const { production, origin } = validateConfig(config);
  // Crawlers need to reach a preview page to read its noindex directive.
  return `# ${production ? 'Approved production website' : 'Client preview: every HTML page carries noindex'}\nUser-agent: *\nAllow: /\n${production ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`;
}

export function sitemap(config) {
  const { production, origin } = validateConfig(config);
  if (!production) return null;
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + indexablePages.map(file => `  <url><loc>${origin}/${file === 'index.html' ? '' : file}</loc></url>`).join('\n') + '\n</urlset>\n';
}

export async function buildSEO(root = fileURLToPath(new URL('../', import.meta.url))) {
  const config = JSON.parse(await readFile(resolve(root, 'seo.config.json'), 'utf8'));
  validateConfig(config);
  const files = (await readdir(root)).filter(name => name.endsWith('.html'));
  for (const filename of files) {
    const path = resolve(root, filename);
    await writeFile(path, applyMetadata(await readFile(path, 'utf8'), filename, config));
  }
  await writeFile(resolve(root, 'robots.txt'), robots(config));
  const xml = sitemap(config);
  if (xml) await writeFile(resolve(root, 'sitemap.xml'), xml);
  else await unlink(resolve(root, 'sitemap.xml')).catch(error => { if (error.code !== 'ENOENT') throw error; });
  console.log(`SEO prepared: ${files.length} pages; mode=${config.mode}; sitemap=${xml ? 'ready' : 'awaiting confirmed domain'}.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildSEO();
