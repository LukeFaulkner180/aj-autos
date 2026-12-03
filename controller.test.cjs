// Execute the real page controller against small DOM fixtures (not a browser render).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(tagName = 'DIV', value = '') {
    this.tagName = tagName; this.value = value; this.checked = false;
    this.dataset = {}; this.options = []; this.handlers = {}; this.attributes = {};
    this.innerHTML = ''; this.textContent = ''; this.hidden = false;
    this.classList = { add() {}, remove() {}, toggle() {}, contains() { return false; } };
  }
  addEventListener(name, fn) { (this.handlers[name] ||= []).push(fn); }
  fire(name) { for (const fn of this.handlers[name] || []) fn({ currentTarget: this, target: this, preventDefault() {} }); }
  setAttribute(name, value) { this.attributes[name] = value; }
  getAttribute(name) { return this.attributes[name] || ''; }
  querySelectorAll() { return []; }
  querySelector() { return null; }
  replaceChildren(...options) { this.options = options; this.value = options[0]?.value || ''; }
  focus() {}
}
function makeForm(names) {
  const form = new Element('FORM');
  const controls = Object.fromEntries(names.map(([name, tag = 'INPUT', value = '']) => [name, new Element(tag, value)]));
  form.controls = controls;
  form.elements = { ...controls, namedItem: name => controls[name] || null };
  form.reset = () => Object.values(controls).forEach(control => { control.value = ''; control.checked = false; });
  return form;
}
function fixture(mode, search = '') {
  const nodes = new Map();
  const menu = new Element('BUTTON'), nav = new Element('NAV'), dialog = new Element('DIALOG');
  const quickForm = makeForm([['name'], ['service', 'SELECT']]);
  const closer = new Element('BUTTON');
  dialog.querySelector = selector => selector === '[data-enquiry-form]' ? quickForm : closer;
  nodes.set('.menu-toggle', menu); nodes.set('#primary-nav', nav); nodes.set('.enquiry-dialog', dialog);
  nodes.set('.toast', new Element());
  const count = new Element(), empty = new Element(), grid = new Element(), reset = new Element('BUTTON');
  let filters = null, home = null;
  const featured = new Element(); featured.dataset.carGrid = 'featured';
  if (mode === 'stock') {
    filters = makeForm([['search'], ['make', 'SELECT'], ['budget', 'SELECT'], ['fuel', 'SELECT'], ['transmission', 'SELECT'], ['saved']]);
    filters.controls.budget.options = ['', '7000', '8000', '10000', '15000'].map(value => ({ value }));
    filters.controls.fuel.options = ['', 'Petrol', 'Diesel'].map(value => ({ value }));
    filters.controls.transmission.options = ['', 'Manual', 'Automatic'].map(value => ({ value }));
    nodes.set('#stock-filters', filters); nodes.set('#stock-grid', grid); nodes.set('#stock-count', count); nodes.set('.empty-state', empty);
    const sort = new Element('SELECT', 'featured'); sort.options = ['featured', 'price-asc', 'price-desc', 'year', 'mileage'].map(value => ({ value })); nodes.set('#stock-sort', sort);
  } else {
    home = makeForm([['make', 'SELECT'], ['budget', 'SELECT']]);
    nodes.set('.hero-search', home); nodes.set('#home-make', home.controls.make);
  }
  const data = new Map();
  const storage = { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
  const document = {
    body: { dataset: {}, classList: new Element().classList },
    querySelector: selector => nodes.get(selector) || null,
    querySelectorAll: selector => selector === '[data-car-grid]' && mode === 'home' ? [featured] : selector === '[data-reset-filters]' && mode === 'stock' ? [reset] : [],
    addEventListener() {}
  };
  const location = new URL(`http://127.0.0.1:5500/${mode === 'home' ? 'index.html' : 'used-cars.html'}${search}`);
  const window = { document, localStorage: storage, addEventListener() {}, matchMedia: () => ({ addEventListener() {} }) };
  class FormDataFixture {
    constructor(form) { this.items = Object.entries(form.controls).filter(([key, control]) => key !== 'saved' || control.checked).map(([key, control]) => [key, key === 'saved' ? 'on' : control.value]); }
    [Symbol.iterator]() { return this.items[Symbol.iterator](); }
  }
  const context = vm.createContext({ window, document, location, localStorage: storage, URL, URLSearchParams, FormData: FormDataFixture, Option: class { constructor(text, value) { this.text = text; this.value = value; } }, history: { replaceState() {} }, navigator: {}, setTimeout, clearTimeout, console });
  for (const name of ['cars.js', 'inventory-store.js', 'inventory-ui.js', 'script.js']) vm.runInContext(fs.readFileSync(require.resolve(`./${name}`), 'utf8'), context, { filename: name });
  return { window, filters, home, grid, featured, count, empty, reset, location };
}

const stock = fixture('stock', '?make=Ford&budget=8000');
assert.equal(stock.count.textContent, '1 car to explore');
assert.ok(stock.grid.innerHTML.includes('ford-fiesta'));
assert.ok(!stock.grid.innerHTML.includes('volkswagen-golf'));
stock.filters.controls.search.value = 'no-such-car'; stock.filters.fire('input');
assert.equal(stock.count.textContent, '0 cars to explore'); assert.equal(stock.empty.hidden, false);
stock.reset.fire('click');
assert.equal(stock.count.textContent, '6 cars to explore'); assert.equal(stock.empty.hidden, true);
const added = { ...stock.window.AJStock.list()[0], id: 'controller-car', stockRef: '', make: 'Honda', model: 'Jazz', price: 6995, status: 'available', featured: true };
stock.window.AJStock.upsert(added, 0);
assert.equal(stock.count.textContent, '7 cars to explore');
assert.ok(stock.grid.innerHTML.includes('controller-car'));
stock.filters.controls.make.value = 'Honda'; stock.filters.fire('change');
assert.equal(stock.count.textContent, '1 car to explore');
assert.ok(stock.grid.innerHTML.includes('6,995'));
stock.window.AJStock.changeStatus('controller-car', 'sold', 1);
assert.ok(!stock.grid.innerHTML.includes('controller-car'));

const home = fixture('home');
assert.equal((home.featured.innerHTML.match(/class="car-card"/g) || []).length, 3);
home.home.controls.make.value = 'Ford'; home.home.controls.budget.value = '8000'; home.home.fire('submit');
assert.equal(home.location.href, 'http://127.0.0.1:5500/used-cars.html?make=Ford&budget=8000');
home.window.AJStock.upsert(added, 0);
assert.ok(home.featured.innerHTML.includes('controller-car'));
console.log('PASS: real page-controller startup, URL filters, cards, empty state, reset, owner changes, sold removal and home search navigation on DOM fixtures.');
