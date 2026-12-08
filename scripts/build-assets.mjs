// Dependency-free static bundles. Generated assets are committed for Live Server/Pages.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function minifyCSS(source) {
  let result = '', quoted = '', pendingSpace = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index], next = source[index + 1];
    if (quoted) {
      result += char;
      if (char === '\\' && next !== undefined) { result += next; index += 1; }
      else if (char === quoted) quoted = '';
      continue;
    }
    if (char === '/' && next === '*') { const end = source.indexOf('*/', index + 2); index = end < 0 ? source.length : end + 1; pendingSpace = true; continue; }
    if (/\s/.test(char)) { pendingSpace = true; continue; }
    if ('{};,'.includes(char)) {
      result = result.trimEnd();
      if (char === '}' && result.endsWith(';')) result = result.slice(0, -1);
      result += char; pendingSpace = false; continue;
    }
    if (pendingSpace && result && !'{;,'.includes(result.at(-1))) result += ' ';
    pendingSpace = false; result += char;
    if (char === '"' || char === "'") quoted = char;
  }
  return result.trim();
}

const normalise = text => text.replace(/\r\n/g, '\n');
const hash = value => createHash('sha256').update(value).digest('hex').slice(0, 12);
const sourceScripts = ['cars.js', 'inventory-store.js', 'inventory-ui.js', 'script.js', 'chat-store.js', 'chat-ui.js', 'chat-widget.js', 'admin.js', 'admin-chat.js', 'navigation.js', 'reviews.js'];
const sourceStyles = ['styles.css', 'site-polish.css', 'admin.css', 'chat.css'];

export function rewriteHead(html, { css, js }) {
  return html.replace(/<head>([\s\S]*?)<\/head>/, (_, original) => {
    let head = original.replace(/<!-- ASSETS:START -->[\s\S]*?<!-- ASSETS:END -->/g, '');
    for (const path of sourceStyles) head = head.replace(new RegExp(`<link\\s+rel="stylesheet"\\s+href="${path.replaceAll('.', '\\.')}"[^>]*>`, 'g'), '');
    for (const path of sourceScripts) head = head.replace(new RegExp(`<script\\s+src="${path.replaceAll('.', '\\.')}"\\s+defer><\\/script>`, 'g'), '');
    return `<head>${head.trimEnd()}\n  <!-- ASSETS:START -->\n  <link rel="stylesheet" href="${css}">\n  <script src="${js}" defer></script>\n  <!-- ASSETS:END -->\n</head>`;
  });
}

export async function buildAssets(root = fileURLToPath(new URL('../', import.meta.url))) {
  const output = resolve(root, 'assets/build');
  await mkdir(output, { recursive: true });
  const manifest = { version: 1, bundles: {} };
  for (const [name, styleFiles, scriptFiles] of [
    ['site', ['styles.css', 'site-polish.css', 'chat.css'], ['cars.js', 'inventory-store.js', 'inventory-ui.js', 'script.js', 'chat-store.js', 'chat-ui.js', 'chat-widget.js', 'navigation.js', 'reviews.js']],
    ['owner', ['styles.css', 'site-polish.css', 'admin.css', 'chat.css'], ['cars.js', 'inventory-store.js', 'inventory-ui.js', 'chat-store.js', 'chat-ui.js', 'admin.js', 'admin-chat.js', 'navigation.js']]
  ]) {
    const styles = await Promise.all(styleFiles.map(path => readFile(resolve(root, path), 'utf8')));
    const scripts = await Promise.all(scriptFiles.map(path => readFile(resolve(root, path), 'utf8')));
    const css = minifyCSS(styles.map(normalise).join('\n')).replace(/url\(\s*(['"]?)assets\/([^)'"\s]+)\1\s*\)/g, (_, quote, path) => `url("../${path}")`);
    const js = scripts.map((source, index) => `/* Source: ${scriptFiles[index]} */\n${normalise(source).trim()}\n;`).join('\n');
    const cssName = `${name}.${hash(css)}.css`, jsName = `${name}.${hash(js)}.js`;
    await writeFile(resolve(output, cssName), css); await writeFile(resolve(output, jsName), js);
    manifest.bundles[name] = { css: `assets/build/${cssName}`, js: `assets/build/${jsName}`, cssBytes: Buffer.byteLength(css), jsBytes: Buffer.byteLength(js), cssGzipBytes: gzipSync(css).length, jsGzipBytes: gzipSync(js).length, styles: styleFiles, scripts: scriptFiles };
  }
  const pages = (await readdir(root)).filter(path => path.endsWith('.html') && path !== 'reviews.html');
  for (const page of pages) {
    const path = resolve(root, page), html = await readFile(path, 'utf8');
    await writeFile(path, rewriteHead(html, manifest.bundles[page === 'admin.html' ? 'owner' : 'site']));
  }
  // Keep prior fingerprinted files: cached HTML can still reference the previous deployment.
  await writeFile(resolve(output, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(JSON.stringify({ pages: pages.length, bundles: manifest.bundles }, null, 2));
  return manifest;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildAssets();
