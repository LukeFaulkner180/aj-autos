// Exercise the real owner controller with labelled form controls from admin.html.
// This checks application behaviour; it is not a browser layout test.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(value = '') {
    this.value = value; this.defaultValue = value; this.checked = false; this.defaultChecked = false;
    this.dataset = {}; this.attributes = {}; this.handlers = {}; this.hidden = false;
    this.textContent = ''; this.innerHTML = ''; this.disabled = false; this.type = 'text';
    this.classList = { toggle() {}, add() {}, remove() {} };
  }
  addEventListener(type, handler) { (this.handlers[type] ||= []).push(handler); }
  fire(type, extra = {}) { for (const handler of this.handlers[type] || []) handler({ target: this, currentTarget: this, preventDefault() {}, ...extra }); }
  setAttribute(name, value) { this.attributes[name] = value; }
  removeAttribute(name) { delete this.attributes[name]; }
  querySelectorAll() { return []; }
  focus() {}
  click() { this.fire('click'); }
  scrollIntoView() {}
}
const html = fs.readFileSync(require.resolve('./admin.html'), 'utf8');
const attributes = source => Object.fromEntries([...source.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map(match => [match[1], match[2] ?? '']));
const controls = {};
for (const match of html.matchAll(/<input\s+([^>]+)>|<(select|textarea)\s+([^>]+)>([\s\S]*?)<\/\2>/g)) {
  const attrs = attributes(match[1] || match[3]);
  if (!attrs.name) continue;
  let value = attrs.value || '';
  if (match[2] === 'select') value = (match[4].match(/<option\s+value="([^"]*)"/) || [])[1] || '';
  if (match[2] === 'textarea') value = match[4];
  const control = new Element(value);
  control.type = attrs.type || (match[2] === 'select' ? 'select-one' : 'textarea');
  control.checked = Object.hasOwn(attrs, 'checked'); control.defaultChecked = control.checked;
  controls[attrs.name] = control;
}
const form = new Element();
form.elements = { namedItem: name => controls[name] || null };
form.reportValidity = () => true;
form.requestSubmit = () => form.fire('submit');
form.reset = () => Object.values(controls).forEach(control => { control.value = control.defaultValue; control.checked = control.defaultChecked; });
const selectors = [
  '[data-owner-form-status]', '[data-owner-notice]', '[data-bulk-toolbar]', '[data-apply-bulk]',
  '[data-select-all]', '[data-owner-preview]', '[data-readiness-progress]', '[data-readiness-list]',
  '[data-description-count]', '[data-owner-photos]', '[data-editor-title]', '[data-photo-status]',
  '.admin-main', '[data-storage-warning]', '#admin-search', '#admin-status', '#admin-sort',
  '[data-owner-inventory]', '[data-inventory-count]', '[data-recent-inventory]', '[data-needs-attention]',
  '#owner-photos', '[data-photo-drop]', '#owner-bulk-status', '[data-clear-selection]',
  '[data-view-drafts]', '[data-forecourt-spotlight]'
];
const nodes = new Map(selectors.map(selector => [selector, new Element()]));
nodes.set('#owner-form', form); nodes.get('#admin-sort').value = 'recent';
const withData = (key, value) => { const element = new Element(); element.dataset[key] = value; return element; };
const stats = ['total', 'available', 'availableOnly', 'reserved', 'value', 'draft', 'sold'].map(value => withData('stat', value));
const statuses = ['', 'available', 'reserved', 'draft', 'sold', 'archived'];
const statusCounts = statuses.map(value => withData('statusCount', value));
const statusTabs = statuses.map(value => withData('stockStatus', value));
const panels = ['dashboard', 'inventory', 'editor', 'chat'].map(value => withData('adminPanel', value));
const nav = ['dashboard', 'inventory', 'editor', 'chat'].map(value => withData('adminView', value));
const groups = new Map([
  ['[data-dirty-label]', [new Element()]], ['[data-completeness]', [new Element()]],
  ['[data-admin-panel]', panels], ['.admin-sidebar [data-admin-view]', nav], ['[data-admin-view]', nav],
  ['[data-save-button]', [new Element(), new Element()]], ['[data-stat]', stats],
  ['[data-draft-count]', [new Element()]], ['[data-total-count]', [new Element()]], ['[data-select-car]', []],
  ['[data-status-count]', statusCounts], ['.stock-status-tabs [data-stock-status]', statusTabs]
]);
const docEvents = new Map();
const document = {
  body: { dataset: { ownerPanel: 'dashboard' } },
  querySelector: selector => nodes.get(selector) || null,
  querySelectorAll: selector => groups.get(selector) || [],
  addEventListener(type, handler) { const entries = docEvents.get(type) || []; entries.push(handler); docEvents.set(type, entries); },
  createElement: () => new Element()
};
function delegated(type, selector, dataset, properties = {}) {
  const element = Object.assign(new Element(), properties); element.dataset = dataset;
  const event = { target: { closest: query => query === selector ? element : null }, preventDefault() {} };
  for (const handler of docEvents.get(type) || []) handler(event);
}
const data = new Map();
const storage = { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
const window = { document, localStorage: storage, confirm: () => true, addEventListener() {} };
class FormDataFixture {
  constructor() { this.entries = Object.entries(controls).filter(([, control]) => control.type !== 'checkbox' || control.checked).map(([name, control]) => [name, control.value]); }
  [Symbol.iterator]() { return this.entries[Symbol.iterator](); }
}
const context = vm.createContext({ window, document, location: new URL('http://127.0.0.1:5500/admin.html'), FormData: FormDataFixture, URL, Blob, setTimeout, console });
for (const filename of ['cars.js', 'inventory-store.js', 'inventory-ui.js', 'admin.js']) vm.runInContext(fs.readFileSync(require.resolve(`./${filename}`), 'utf8'), context, { filename });
const store = window.AJStock;
assert.ok(!html.includes('data-admin-view="backup"'));
assert.ok(!html.includes('data-export-stock'));
const output = () => nodes.get('[data-owner-form-status]').textContent;
assert.equal(stats.find(element => element.dataset.stat === 'available').textContent, 6);
assert.ok(nodes.get('[data-owner-inventory]').innerHTML.includes('Volkswagen'));
assert.ok(nodes.get('[data-owner-inventory]').innerHTML.includes('stock-card-photo'));
assert.ok(nodes.get('[data-forecourt-spotlight]').innerHTML.includes('Volkswagen Golf'));
assert.ok(!nodes.get('[data-recent-inventory]').innerHTML.includes('Volkswagen Golf'), 'The spotlight is not repeated in the recent line-up');
assert.equal(statusCounts.find(element => element.dataset.statusCount === 'available').textContent, '6');

nav.find(element => element.dataset.adminView === 'editor').click();
assert.equal(document.body.dataset.ownerPanel, 'editor');
controls.make.value = 'Honda'; controls.model.value = 'Civic';
controls.year.value = ''; controls.price.value = ''; controls.mileage.value = '';
form.fire('input'); form.requestSubmit();
assert.ok(output().startsWith('Saved Honda Civic.'));
const added = store.list().find(car => car.make === 'Honda');
assert.ok(added); assert.equal(added.status, 'draft'); assert.equal(added.price, null);
assert.equal(store.list(true).length, 6);
assert.equal(controls.stockRef.value, added.stockRef);

controls.status.value = 'available'; form.requestSubmit();
assert.ok(!output().startsWith('Saved'), 'An incomplete listing cannot be published');
assert.equal(store.get(added.id).status, 'draft');
Object.assign(controls.year, { value: '2020' }); Object.assign(controls.price, { value: '7995' }); Object.assign(controls.mileage, { value: '45500' });
controls.description.value = 'Owner-entered description.'; controls.image.value = '0';
form.fire('input'); form.requestSubmit();
assert.ok(output().startsWith('Saved Honda Civic.'));
assert.equal(store.list(true).length, 7);
assert.equal(store.get(added.id).price, 7995);

delegated('click', '[data-state-car]', { stateCar: added.id, nextState: 'sold' });
assert.equal(store.get(added.id).status, 'sold'); assert.equal(store.list(true).length, 6);
delegated('click', '[data-duplicate-car]', { duplicateCar: added.id });
assert.equal(store.list().filter(car => car.make === 'Honda').length, 2);
assert.equal(document.body.dataset.ownerPanel, 'editor');
assert.notEqual(controls.stockRef.value, added.stockRef);

const golf = store.get('volkswagen-golf');
delegated('click', '[data-edit-car]', { editCar: golf.id });
assert.equal(controls.price.value, golf.price);
controls.price.value = '9295'; form.requestSubmit();
assert.equal(store.get(golf.id).price, 9295);
controls.price.value = '9195';
store.changeStatus('audi-a3', 'reserved', store.snapshot().revision);
form.requestSubmit();
assert.ok(output().includes('another tab'));
assert.equal(store.get(golf.id).price, 9295, 'A stale editor cannot overwrite newer inventory');

delegated('click', '[data-stock-status]', { stockStatus: 'reserved' });
assert.equal(document.body.dataset.ownerPanel, 'inventory');
assert.equal(nodes.get('#admin-status').value, 'reserved');
assert.ok(nodes.get('[data-owner-inventory]').innerHTML.includes('Audi A3'));
assert.ok(!nodes.get('[data-owner-inventory]').innerHTML.includes('Volkswagen Golf'));
assert.equal(statusTabs.find(element => element.dataset.stockStatus === 'reserved').attributes['aria-pressed'], 'true');
assert.equal(stats.find(element => element.dataset.stat === 'reserved').textContent, 1);
nodes.get('#admin-search').value = 'not-in-stock'; nodes.get('#admin-search').fire('input');
assert.ok(nodes.get('[data-owner-inventory]').innerHTML.includes('No matching vehicles'));
nodes.get('#admin-search').value = ''; nodes.get('#admin-search').fire('input');
const selections = ['volkswagen-golf', 'audi-a3'].map(id => withData('selectCar', id));
groups.set('[data-select-car]', selections);
for (const selection of selections) delegated('change', '[data-select-car]', selection.dataset, { checked: true });
nodes.get('#owner-bulk-status').value = 'archived';
nodes.get('[data-apply-bulk]').click();
assert.equal(store.get('volkswagen-golf').status, 'archived');
assert.equal(store.get('audi-a3').status, 'archived');
assert.equal(statusCounts.find(element => element.dataset.statusCount === 'archived').textContent, '2');
assert.equal(stats.find(element => element.dataset.stat === 'reserved').textContent, 0);
console.log('PASS: stockroom startup, live spotlight/counts, draft creation, publishing validation, edit/sold/duplicate, status navigation, empty state, bulk changes and stale-editor protection.');
