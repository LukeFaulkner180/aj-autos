/* Source: cars.js */
/* Example stock only. Replace with verified AJ Autos inventory before launch. */
window.AJ_CARS = [
  {
    "id": "volkswagen-golf",
    "make": "Volkswagen",
    "model": "Golf",
    "trim": "1.4 TSI Match",
    "year": 2018,
    "price": 9495,
    "mileage": 56400,
    "fuel": "Petrol",
    "transmission": "Manual",
    "body": "Hatchback",
    "engine": "1.4L",
    "doors": 5,
    "seats": 5,
    "colour": "Metallic blue",
    "image": 0,
    "headline": "An everyday favourite, with a little extra.",
    "features": [
      "Touchscreen media system",
      "Bluetooth connectivity",
      "Parking sensors",
      "Alloy wheels",
      "Air conditioning",
      "Cruise control"
    ],
    "description": "A versatile five-door hatchback with a comfortable cabin and useful everyday features. This example pairs a 1.4-litre petrol engine with a manual gearbox, alongside Bluetooth, parking sensors and cruise control.\n\nInterested in a closer look? Contact AJ Autos to discuss your requirements and arrange a viewing. This listing, its imagery and all specifications are illustrative for the client presentation."
  },
  {
    "id": "audi-a3",
    "make": "Audi",
    "model": "A3",
    "trim": "1.4 TFSI Sport",
    "year": 2017,
    "price": 10995,
    "mileage": 62800,
    "fuel": "Petrol",
    "transmission": "Automatic",
    "body": "Hatchback",
    "engine": "1.4L",
    "doors": 5,
    "seats": 5,
    "colour": "Pearl white",
    "image": 1,
    "headline": "A refined hatchback for the everyday drive.",
    "features": [
      "Automatic transmission",
      "Bluetooth connectivity",
      "Dual-zone climate control",
      "Alloy wheels",
      "Rear parking sensors",
      "Multifunction steering wheel"
    ],
    "description": "A smart five-door hatchback that combines a compact footprint with a refined interior. This example specification includes an automatic gearbox, dual-zone climate control, rear parking sensors and Bluetooth connectivity.\n\nContact AJ Autos to discuss your next car and arrange a viewing. This vehicle, its price, imagery and equipment are examples for the client presentation."
  },
  {
    "id": "bmw-3-series",
    "make": "BMW",
    "model": "3 Series",
    "trim": "320d M Sport",
    "year": 2016,
    "price": 10495,
    "mileage": 83750,
    "fuel": "Diesel",
    "transmission": "Automatic",
    "body": "Saloon",
    "engine": "2.0L",
    "doors": 4,
    "seats": 5,
    "colour": "Metallic grey",
    "image": 2,
    "headline": "A comfortable saloon with a sporting edge.",
    "features": [
      "Automatic transmission",
      "Satellite navigation",
      "Bluetooth connectivity",
      "Climate control",
      "Alloy wheels",
      "Parking sensors"
    ],
    "description": "A spacious saloon with a sporting look and a specification designed for comfortable journeys. This example features an automatic gearbox, navigation, climate control and parking sensors.\n\nSpeak to AJ Autos to discuss what you need from your next car. This is an illustrative vehicle listing; availability, condition, history and equipment would be confirmed on actual stock."
  },
  {
    "id": "ford-fiesta",
    "make": "Ford",
    "model": "Fiesta",
    "trim": "1.0 EcoBoost Zetec",
    "year": 2017,
    "price": 6495,
    "mileage": 48200,
    "fuel": "Petrol",
    "transmission": "Manual",
    "body": "Hatchback",
    "engine": "1.0L",
    "doors": 5,
    "seats": 5,
    "colour": "Race red",
    "image": 3,
    "headline": "Small car. Plenty of personality.",
    "features": [
      "Bluetooth connectivity",
      "Heated front windscreen",
      "Air conditioning",
      "Alloy wheels",
      "USB connection",
      "Multifunction steering wheel"
    ],
    "description": "An easy-to-place five-door hatchback with a lively design and a practical cabin. The example specification includes Bluetooth, a heated front windscreen, air conditioning and a USB connection.\n\nArrange a conversation with AJ Autos if you are looking for your next everyday car. This listing uses an illustrative price, mileage, specification and generated vehicle image for demonstration."
  },
  {
    "id": "nissan-qashqai",
    "make": "Nissan",
    "model": "Qashqai",
    "trim": "1.5 dCi N-Connecta",
    "year": 2018,
    "price": 8995,
    "mileage": 71600,
    "fuel": "Diesel",
    "transmission": "Manual",
    "body": "SUV",
    "engine": "1.5L",
    "doors": 5,
    "seats": 5,
    "colour": "Metallic silver",
    "image": 4,
    "headline": "Room for the family. Ready for the week.",
    "features": [
      "Satellite navigation",
      "Parking camera",
      "Bluetooth connectivity",
      "Climate control",
      "Alloy wheels",
      "Cruise control"
    ],
    "description": "A family-sized crossover with five doors, a raised driving position and room for the everyday essentials. This example is shown with navigation, a parking camera, climate control and cruise control.\n\nContact AJ Autos to talk through your requirements or arrange a viewing. This vehicle, its imagery, price and equipment are illustrative for this presentation."
  },
  {
    "id": "mini-cooper",
    "make": "MINI",
    "model": "Cooper",
    "trim": "1.5 Cooper",
    "year": 2016,
    "price": 7995,
    "mileage": 53900,
    "fuel": "Petrol",
    "transmission": "Manual",
    "body": "Hatchback",
    "engine": "1.5L",
    "doors": 3,
    "seats": 4,
    "colour": "British racing green",
    "image": 5,
    "headline": "A little character goes a long way.",
    "features": [
      "Contrasting white roof",
      "Bluetooth connectivity",
      "Air conditioning",
      "Alloy wheels",
      "USB connection",
      "Multifunction steering wheel"
    ],
    "description": "A compact three-door hatchback with a distinctive look and a contrasting roof. The example specification includes Bluetooth, air conditioning, alloy wheels and a multifunction steering wheel.\n\nGet in touch with AJ Autos to discuss your next car. This is a demonstration listing with an illustrative price, mileage, specification and generated image."
  }
];
;
/* Source: inventory-store.js */
/* One inventory for the local showroom and owner demo. No authentication/backend. */
(function (root) {
  'use strict';
  const KEY = 'aj-autos-inventory-v3';
  const STATUSES = ['available', 'reserved', 'draft', 'sold', 'archived'];
  const PUBLIC_STATUSES = ['available', 'reserved'];
  const MAX_BYTES = 4000000;

  function normaliseCar(input, { seed = false } = {}) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid vehicle record.');
    const text = (value, limit = 150) => String(value ?? '').trim().slice(0, limit);
    const numeric = (value, min, max, field, integer = false) => {
      if (value === '' || value === null || value === undefined) throw new Error(`${field} is required.`);
      const n = Number(value);
      if (!Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) throw new Error(`Enter a valid ${field.toLowerCase()}.`);
      return n;
    };
    const make = text(input.make, 50), model = text(input.model, 70);
    if (!make || !model) throw new Error('Make and model are required.');
    const id = text(input.id, 100);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) throw new Error('Invalid vehicle identifier.');
    const status = input.status || (seed ? 'available' : 'draft');
    if (!STATUSES.includes(status)) throw new Error('Choose a valid listing status.');
    const partial = ['draft', 'archived'].includes(status);
    const optionalNumber = (value, min, max, label, integer = false) => partial && (value === '' || value === null || value === undefined) ? null : numeric(value, min, max, label, integer);
    const fuel = text(input.fuel, 30), transmission = text(input.transmission, 30);
    if (!['Petrol', 'Diesel', 'Hybrid', 'Electric', 'Other'].includes(fuel)) throw new Error('Choose a fuel type.');
    if (!['Manual', 'Automatic'].includes(transmission)) throw new Error('Choose a transmission.');
    const photos = Array.isArray(input.photos) ? input.photos : [];
    if (photos.length > 6) throw new Error('Use up to six photos per car.');
    for (const photo of photos) {
      if (typeof photo !== 'string' || photo.length > 800000 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photo)) throw new Error('Photos must be JPEG, PNG or WebP images, under 600 KB each.');
    }
    const image = input.image !== null && input.image !== '' && input.image !== undefined && Number.isInteger(Number(input.image)) && Number(input.image) >= 0 && Number(input.image) <= 5 ? Number(input.image) : null;
    const description = text(input.description || (seed ? `A ${input.year} ${make} ${model}, shown with an illustrative specification for this presentation.` : ''), 5000);
    if (PUBLIC_STATUSES.includes(status) && !description) throw new Error('Add a description before listing this car.');
    if (PUBLIC_STATUSES.includes(status) && !photos.length && image === null) throw new Error('Add a photo or select a demo image before listing this car.');
    const features = Array.isArray(input.features) ? input.features : String(input.features || '').split(/\r?\n/);
    return {
      id, make, model, trim: text(input.trim), stockRef: text(input.stockRef, 30).toUpperCase(),
      year: optionalNumber(input.year, 1980, new Date().getFullYear() + 1, 'Year', true),
      price: optionalNumber(input.price, 1, 1000000, 'Price'),
      mileage: optionalNumber(input.mileage, 0, 1000000, 'Mileage', true),
      fuel, transmission, body: text(input.body || 'Hatchback', 40), engine: text(input.engine, 20),
      doors: numeric(input.doors ?? 5, 2, 7, 'Doors', true), seats: numeric(input.seats ?? 5, 1, 9, 'Seats', true),
      colour: text(input.colour, 60), headline: text(input.headline, 160), description,
      features: features.map(value => text(value, 150)).filter(Boolean).slice(0, 30),
      image, photos: [...photos], status, featured: Boolean(input.featured),
      demo: input.demo === undefined ? true : Boolean(input.demo), updatedAt: text(input.updatedAt, 40), createdAt: text(input.createdAt || input.updatedAt, 40)
    };
  }

  function createStore({ seed = [], storage = null, now = () => new Date().toISOString(), makeId } = {}) {
    const seeds = seed.map((car, index) => normaliseCar({ ...car, stockRef: car.stockRef || `AJ-${String(index + 1).padStart(4, '0')}`, featured: index < 3, demo: true }, { seed: true }));
    const listeners = new Set();
    let problem = '';
    let cachedRaw;
    let cachedState;
    const cloneCar = car => ({ ...car, features: [...car.features], photos: [...car.photos] });
    function read() {
      problem = '';
      if (!storage) {
        problem = 'Browser storage is unavailable. Open this project with npm run dev or Live Server to save owner changes.';
        return { revision: 0, cars: seeds };
      }
      try {
        const raw = storage.getItem(KEY);
        if (cachedState && raw === cachedRaw) return cachedState;
        if (raw === null) { cachedRaw = null; cachedState = { revision: 0, cars: seeds }; return cachedState; }
        if (raw.length > MAX_BYTES) throw new Error();
        const value = JSON.parse(raw);
        if (value.version !== 3 || !Array.isArray(value.cars) || !Number.isSafeInteger(value.revision) || value.revision < 0) throw new Error();
        const cars = value.cars.map(car => normaliseCar(car));
        if (new Set(cars.map(car => car.id)).size !== cars.length) throw new Error();
        cachedRaw = raw;
        cachedState = { revision: value.revision, cars };
        return cachedState;
      } catch {
        cachedRaw = undefined; cachedState = undefined;
        problem = 'Saved inventory could not be read. The sample stock is shown; export any working backup before resetting this browser’s data.';
        return { revision: 0, cars: seeds };
      }
    }
    function snapshot() {
      const state = read();
      return { ...state, cars: state.cars.map(cloneCar), problem };
    }
    function commit(cars, expectedRevision) {
      const previous = read();
      if (problem) throw new Error(problem);
      if (expectedRevision !== undefined && previous.revision !== expectedRevision) throw new Error('Inventory changed in another tab. Reopen this listing before saving.');
      const references = cars.map(car => car.stockRef).filter(Boolean);
      if (new Set(references).size !== references.length) throw new Error('This stock reference is already used by another vehicle.');
      const next = { version: 3, revision: previous.revision + 1, cars };
      const json = JSON.stringify(next);
      if (json.length > MAX_BYTES) throw new Error('The local photo store is full. Remove some photos or export a backup before adding more.');
      try { storage.setItem(KEY, json); }
      catch { throw new Error('The browser could not save this change. Nothing was changed. Free some browser storage or reduce the photos.'); }
      cachedRaw = json; cachedState = { revision: next.revision, cars };
      listeners.forEach(fn => fn());
      return snapshot();
    }
    function upsert(input, expectedRevision) {
      const state = read();
      let id = input.id;
      if (!id) {
        for (let attempt = 0; attempt < 20; attempt += 1) {
          id = makeId ? makeId() : `car-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
          if (!state.cars.some(car => car.id === id)) break;
          id = null;
        }
        if (!id) throw new Error('A unique vehicle reference could not be created. Please try again.');
      }
      const existing = state.cars.find(car => car.id === id);
      let reference = String(input.stockRef || existing?.stockRef || '').trim();
      if (!reference) {
        let next = 1;
        const used = new Set(state.cars.map(car => car.stockRef));
        while (used.has(`AJ-${String(next).padStart(4, '0')}`)) next += 1;
        reference = `AJ-${String(next).padStart(4, '0')}`;
      }
      const car = normaliseCar({ ...input, stockRef: reference, id, createdAt: existing?.createdAt || input.createdAt || now(), updatedAt: now() });
      const index = state.cars.findIndex(item => item.id === id);
      const cars = [...state.cars];
      if (index < 0) cars.unshift(car); else cars[index] = car;
      commit(cars, expectedRevision);
      return car;
    }
    return {
      snapshot,
      list: (publicOnly = false) => read().cars.filter(car => !publicOnly || PUBLIC_STATUSES.includes(car.status)).map(cloneCar),
      get: id => { const car = read().cars.find(car => car.id === id); return car ? cloneCar(car) : null; },
      upsert,
      changeStatus(id, status, expectedRevision) {
        const car = this.get(id);
        if (!car) throw new Error('Vehicle not found.');
        return upsert({ ...car, status }, expectedRevision);
      },
      duplicate(id, expectedRevision) {
        const car = this.get(id);
        if (!car) throw new Error('Vehicle not found.');
        return upsert({ ...car, id: undefined, stockRef: '', createdAt: '', status: 'draft', featured: false }, expectedRevision);
      },
      changeManyStatuses(ids, status, expectedRevision) {
        if (!STATUSES.includes(status)) throw new Error('Choose a valid listing status.');
        const selected = new Set(ids);
        const state = read();
        if (!selected.size || [...selected].some(id => !state.cars.some(car => car.id === id))) throw new Error('Select valid vehicles first.');
        const cars = state.cars.map(car => selected.has(car.id) ? normaliseCar({ ...car, status, updatedAt: now() }) : car);
        return commit(cars, expectedRevision);
      },
      exportJSON: () => JSON.stringify({ version: 3, exportedAt: now(), cars: snapshot().cars }, null, 2),
      importJSON(text, expectedRevision) {
        if (typeof text !== 'string' || text.length > MAX_BYTES) throw new Error('Choose a valid inventory backup under 4 MB.');
        let data;
        try { data = JSON.parse(text); } catch { throw new Error('This file is not valid JSON.'); }
        if (data.version !== 3 || !Array.isArray(data.cars) || data.cars.length > 200) throw new Error('This is not an AJ Autos inventory backup.');
        const imported = data.cars.map(car => normaliseCar(car));
        if (new Set(imported.map(car => car.id)).size !== imported.length) throw new Error('The backup contains duplicate vehicle IDs.');
        const state = read();
        const merged = new Map(state.cars.map(car => [car.id, car]));
        imported.forEach(car => merged.set(car.id, { ...car, updatedAt: now() }));
        return commit([...merged.values()], expectedRevision);
      },
      subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
      notify: () => listeners.forEach(fn => fn())
    };
  }
  function listingReadiness(car = {}) {
    const validNumber = (value, min, max, integer = false) => value !== '' && value !== null && value !== undefined && Number.isFinite(Number(value)) && Number(value) >= min && Number(value) <= max && (!integer || Number.isInteger(Number(value)));
    const items = [
      { label: 'Make and model', done: Boolean(String(car.make || '').trim() && String(car.model || '').trim()) },
      { label: 'Year and mileage', done: validNumber(car.year, 1980, new Date().getFullYear() + 1, true) && validNumber(car.mileage, 0, 1000000, true) },
      { label: 'Asking price', done: validNumber(car.price, 1, 1000000) },
      { label: 'Vehicle description', done: Boolean(String(car.description || '').trim()) },
      { label: 'Cover photo', done: Boolean(car.photos?.length || (Number.isInteger(car.image) && car.image >= 0 && car.image <= 5)) }
    ];
    const complete = items.filter(item => item.done).length;
    return { items, complete, total: items.length, score: complete * 20 };
  }
  const api = { createStore, normaliseCar, listingReadiness, STATUSES, PUBLIC_STATUSES, KEY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AJInventory = api;
  if (typeof document !== 'undefined') {
    let storage;
    try { storage = root.localStorage; } catch { storage = null; }
    root.AJStock = createStore({ seed: root.AJ_CARS || [], storage });
    root.addEventListener('storage', event => { if (event.key === KEY) root.AJStock.notify(); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Source: inventory-ui.js */
/* Safe HTML rendering shared by showroom, detail and admin preview. */
(function (root) {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const wholePrice = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
  const precisePrice = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const groupedNumber = new Intl.NumberFormat('en-GB');
  const money = value => value === null || value === '' || !Number.isFinite(Number(value)) ? 'Price to add' : (Number.isInteger(Number(value)) ? wholePrice : precisePrice).format(value);
  const number = value => value === null || value === '' || !Number.isFinite(Number(value)) ? 'To add' : groupedNumber.format(value);
  const url = car => `vehicle.html?id=${encodeURIComponent(car.id)}`;
  function photo(car, index = 0, { eager = false } = {}) {
    const label = escape(`${car.make} ${car.model}${car.demo ? ' — illustrative vehicle' : ''}`);
    const loading = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    if (car.photos?.length) return `<div class="car-photo uploaded-photo"><img src="${escape(car.photos[index] || car.photos[0])}" alt="${label}" ${loading} decoding="async" width="800" height="600"></div>`;
    if (Number.isInteger(car.image) && car.image >= 0 && car.image < 6) return `<div class="car-photo demo-photo"><img src="assets/stock/demo-${car.image}.jpg" alt="${label}" ${loading} decoding="async" width="512" height="512"><span class="photo-disclaimer">Illustrative image</span></div>`;
    return `<div class="car-photo no-car-photo">${icon('car')}<span>Photo to follow</span></div>`;
  }
  function card(car) {
    const name = escape(`${car.make} ${car.model}`);
    return `<article class="car-card" data-car-id="${escape(car.id)}"><div class="car-image-wrap"><a href="${url(car)}" tabindex="-1" aria-hidden="true">${photo(car)}</a><div class="vehicle-badges"><span class="stock-badge">${car.demo ? 'DEMO VEHICLE' : ['available', 'reserved'].includes(car.status) ? 'FOR SALE' : (car.status || 'draft').toUpperCase()}</span>${car.status === 'reserved' ? '<span class="stock-badge reserved-badge">RESERVED</span>' : ''}</div>${car.photos?.length ? `<span class="photo-count">${car.photos.length} ${car.photos.length === 1 ? 'photo' : 'photos'}</span>` : ''}<button type="button" class="save-car" data-save-car="${escape(car.id)}" aria-pressed="false" aria-label="Save ${name}">${icon('heart')}</button></div><div class="car-card-body"><div class="car-card-title"><div><p class="car-year">${car.year ?? 'Year to add'} · ${escape(car.body)}</p><h3><a href="${url(car)}">${name}</a></h3><p class="car-trim">${escape(car.trim)}</p></div><strong class="car-price">${money(car.price)}<small>${car.demo ? 'Sample price' : 'Asking price'}</small></strong></div><ul class="car-meta"><li>${icon('mileage')}${number(car.mileage)} miles</li><li>${icon('oil')}${escape(car.fuel)}</li><li>${icon('gear')}${escape(car.transmission)}</li></ul><a class="button button-outline-dark car-details-link" href="${url(car)}">View car details</a></div></article>`;
  }
  function detail(car, preview = false) {
    const name = escape(`${car.make} ${car.model}`);
    const specification = [['Year', car.year ?? 'To add'], ['Mileage', `${number(car.mileage)} miles`], ['Fuel', car.fuel], ['Transmission', car.transmission], ['Engine', car.engine || 'Ask us'], ['Body style', car.body], ['Doors', car.doors], ['Seats', car.seats], ['Colour', car.colour || 'Ask us']];
    const description = car.description.split(/\n\s*\n|\n/).filter(Boolean).map(line => `<p>${escape(line)}</p>`).join('');
    return `<div class="container"><p class="breadcrumbs dark"><a href="index.html">Home</a><span>/</span><a href="used-cars.html">Used cars</a><span>/</span>${name}</p>${preview ? '<p class="demo-note"><strong>Owner preview.</strong> This view can include a draft or inactive listing.</p>' : ''}${car.demo ? '<p class="demo-note"><strong>Demonstration vehicle.</strong> Images, price and specifications are illustrative.</p>' : ''}<div class="vehicle-layout"><div><div class="vehicle-main-image"><div data-gallery-main>${photo(car, 0, { eager: true })}</div>${car.photos.length || Number.isInteger(car.image) ? '<button class="gallery-zoom" type="button" data-open-gallery>View larger photo</button>' : ''}</div>${car.photos?.length > 1 ? `<div class="gallery-thumbs" aria-label="Vehicle photos">${car.photos.map((src, index) => `<button type="button" data-gallery-index="${index}" aria-label="Show photo ${index + 1}" aria-pressed="${index === 0}"><img src="${escape(src)}" alt="" width="100" height="75"></button>`).join('')}</div>` : ''}<div class="vehicle-story"><p class="eyebrow">TAKE A CLOSER LOOK</p><h2>${escape(car.headline || `${car.make} ${car.model}`)}</h2>${description}<h3>Vehicle specification</h3><dl class="spec-grid">${specification.map(([key, value]) => `<div><dt>${key}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>${car.features.length ? `<h3>Features</h3><ul class="check-list feature-list">${car.features.map(feature => `<li>${icon('check')}${escape(feature)}</li>`).join('')}</ul>` : ''}<p class="small-note">Contact AJ Autos to confirm availability, condition and the exact vehicle specification before travelling.</p></div></div><aside class="vehicle-summary"><span class="pill">${car.demo ? 'DEMONSTRATION VEHICLE' : escape(car.status.toUpperCase())}</span><p class="vehicle-year">${car.year ?? 'Year to add'} · ${escape(car.body)}</p><h1>${name}</h1><p class="vehicle-trim">${escape(car.trim)}</p>${car.stockRef ? `<p class="vehicle-reference">Stock reference: ${escape(car.stockRef)}</p>` : ''}${car.status === 'reserved' ? '<p class="reserved-notice">This vehicle is reserved. Please call to check availability.</p>' : ''}<p class="vehicle-price">${money(car.price)}<span>${car.demo ? 'Illustrative asking price' : 'Asking price'}</span></p><ul class="vehicle-quick-spec"><li>${icon('mileage')}${number(car.mileage)} miles</li><li>${icon('oil')}${escape(car.fuel)}</li><li>${icon('gear')}${escape(car.transmission)}</li></ul><a class="button" href="contact.html?vehicle=${encodeURIComponent(car.id)}#enquiry">${icon('chat')} Enquire about this car</a><a class="button button-outline-dark" href="tel:+447496297013">${icon('phone')} Call 07496 297013</a><button class="text-link save-detail" type="button" data-save-car="${escape(car.id)}" aria-pressed="false">${icon('heart')}<span data-save-label>Save to my shortlist</span></button><div class="viewing-note">${icon('pin')}<div><strong>Arrange a viewing</strong><p>Chequers Garage, Ringshall<br>IP14 2JB. Call before travelling.</p></div></div></aside></div></div>`;
  }
  const api = { escape, icon, money, number, url, photo, card, detail };
  root.AJRender = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Source: script.js */
/* AJ Autos: browser interactions and testable showroom/enquiry helpers. */
(function (root) {
  'use strict';
  const EMAIL = 'archiepaulfryatt@gmail.com';
  const PHONE = '+447496297013';
  const STORAGE_KEY = 'aj-autos-demo-shortlist-v2';

  function filterCars(cars, filters = {}, saved = []) {
    const terms = String(filters.search || '').toLowerCase().trim().split(/\s+/).filter(Boolean);
    const budget = Number(filters.budget) > 0 ? Number(filters.budget) : Infinity;
    return cars.filter(car => {
      const description = `${car.make} ${car.model} ${car.trim} ${car.body} ${car.fuel} ${car.year} ${car.description || ''} ${(car.features || []).join(' ')}`.toLowerCase();
      return terms.every(term => description.includes(term)) &&
        (!filters.make || car.make === filters.make) && car.price <= budget &&
        (!filters.fuel || car.fuel === filters.fuel) &&
        (!filters.transmission || car.transmission === filters.transmission) &&
        (!filters.body || car.body === filters.body) &&
        (!filters.yearFrom || car.year >= Number(filters.yearFrom)) &&
        (!filters.saved || saved.includes(car.id));
    });
  }

  function sortCars(cars, order = 'featured') {
    const sorted = [...cars];
    const comparators = {
      featured: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      mileage: (a, b) => a.mileage - b.mileage,
      year: (a, b) => b.year - a.year
    };
    if (comparators[order]) sorted.sort(comparators[order]);
    return sorted;
  }

  function buildEnquiry(values) {
    const clean = value => String(value || '').trim();
    return {
      subject: `AJ Autos enquiry: ${clean(values.service) || 'General enquiry'}`,
      body: [
        'Hi AJ Autos,', `My name is ${clean(values.name)}.`,
        `Enquiry: ${clean(values.service) || 'General enquiry'}`, `Email: ${clean(values.email)}`,
        ...(clean(values.phone) ? [`Phone: ${clean(values.phone)}`] : []),
        ...(clean(values.registration) ? [`Vehicle registration: ${clean(values.registration).toUpperCase()}`] : []),
        clean(values.message), 'Please let me know the next steps. Thank you.'
      ].join('\n\n')
    };
  }

  function buildSearchURL(values = {}) {
    const query = new URLSearchParams();
    for (const key of ['search', 'make', 'budget', 'fuel', 'transmission', 'body', 'yearFrom']) {
      const value = String(values[key] || '').trim();
      if (value) query.set(key, value);
    }
    return `used-cars.html${query.toString() ? '?' + query.toString() : ''}`;
  }

  root.AJDemo = { filterCars, sortCars, buildEnquiry, buildSearchURL };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.AJDemo;
  if (typeof document === 'undefined') return;

  let cars = root.AJStock ? root.AJStock.list(true) : (root.AJ_CARS || []);
  const validIds = new Set(cars.map(car => car.id));
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-nav');
  const dialog = document.querySelector('.enquiry-dialog');
  const quickForm = dialog.querySelector('[data-enquiry-form]');
  let lastEnquiryButton = null;
  let toastTimer;
  let storageAvailable = true;
  let savedIds = [];
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  function toast(message) {
    const element = document.querySelector('.toast');
    clearTimeout(toastTimer);
    element.textContent = message;
    element.hidden = false;
    toastTimer = setTimeout(() => { element.hidden = true; }, 3500);
  }

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    savedIds = Array.isArray(stored) ? [...new Set(stored.filter(id => validIds.has(id)))] : [];
  } catch { storageAvailable = false; }

  function updateSavedUI() {
    document.querySelectorAll('[data-saved-count]').forEach(el => { el.textContent = savedIds.length; });
    document.querySelectorAll('[data-save-car]').forEach(button => {
      const saved = savedIds.includes(button.dataset.saveCar);
      const car = cars.find(item => item.id === button.dataset.saveCar);
      if (!car) return;
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', `${saved ? 'Remove' : 'Save'} ${car.make} ${car.model}${saved ? ' from shortlist' : ''}`);
      const label = button.querySelector('[data-save-label]');
      if (label) label.textContent = saved ? 'Remove from my shortlist' : 'Save to my shortlist';
    });
  }

  function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isOpen);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.matchMedia('(min-width: 1081px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      closeMenu(); menuButton.focus();
    }
  });

  // Render every catalogue from the same inventory used by the owner dashboard.
  const filtersForm = document.querySelector('#stock-filters');
  const stockGrid = document.querySelector('#stock-grid');
  const sortSelect = document.querySelector('#stock-sort');
  const render = root.AJRender;
  const field = (form, name) => form?.elements.namedItem(name);
  const parameters = new URLSearchParams(location.search);
  const detailId = document.body.dataset.vehicleId || (location.pathname.endsWith('/vehicle.html') ? parameters.get('id') : null);
  let galleryDialog = null;
  let galleryPhoto = 0;
  let galleryTrigger = null;

  function populateMakes(select) {
    if (!select) return;
    const previous = select.value;
    select.replaceChildren(new Option('All makes', ''), ...[...new Set(cars.map(car => car.make))].sort().map(make => new Option(make, make)));
    if ([...select.options].some(option => option.value === previous)) select.value = previous;
  }
  function applyFilters(updateURL = true) {
    if (!filtersForm || !stockGrid || !render) return;
    const values = Object.fromEntries(new FormData(filtersForm));
    values.saved = Boolean(field(filtersForm, 'saved')?.checked);
    const results = sortCars(filterCars(cars, values, savedIds), sortSelect?.value || 'featured');
    stockGrid.innerHTML = results.map(render.card).join('');
    document.querySelector('.empty-state').hidden = results.length > 0;
    document.querySelector('#stock-count').textContent = `${results.length} ${values.saved ? 'saved ' : ''}${results.length === 1 ? 'car' : 'cars'} to explore`;
    const chips = document.querySelector('[data-filter-chips]');
    const active = Object.entries(values).filter(([, value]) => value);
    if (chips && render) {
      const labels = { search: 'Search', make: 'Make', budget: 'Up to £', fuel: 'Fuel', transmission: 'Gearbox', body: 'Body', yearFrom: 'From year', saved: 'Saved cars' };
      chips.innerHTML = active.map(([key, value]) => `<button class="filter-chip" type="button" data-remove-filter="${key}">${render.escape(key === 'saved' ? labels[key] : `${labels[key]}${key === 'budget' ? '' : ': '}${value}`)}<span aria-hidden="true">×</span><span class="sr-only">Remove filter</span></button>`).join('');
    }
    document.querySelectorAll('[data-active-filter-count]').forEach(element => { element.textContent = active.length ? String(active.length) : ''; });
    if (updateURL) {
      try {
        const url = new URL(location.href); url.search = '';
        for (const [key, value] of Object.entries(values)) if (value) url.searchParams.set(key, key === 'saved' ? '1' : value);
        if (sortSelect.value !== 'featured') url.searchParams.set('sort', sortSelect.value);
        history.replaceState(null, '', url);
      } catch { /* File-based previews can restrict history changes. */ }
    }
    updateSavedUI();
  }
  function renderVehicle() {
    const section = document.querySelector('[data-vehicle-detail]');
    if (!section || !render) return;
    const car = root.AJStock?.get(detailId);
    const preview = parameters.get('preview') === '1';
    if (!car || (!preview && !['available', 'reserved'].includes(car.status))) {
      section.innerHTML = '<div class="container empty-state"><h1>Vehicle unavailable</h1><p>This listing is not currently for sale. Explore the showroom for other vehicles.</p><a class="button" href="used-cars.html">View cars</a></div>';
      return;
    }
    section.innerHTML = render.detail(car, preview);
    document.title = `${car.make} ${car.model} | AJ Autos`;
  }
  function refreshInventory() {
    if (galleryDialog?.open) galleryDialog.close();
    cars = root.AJStock ? root.AJStock.list(true) : (root.AJ_CARS || []);
    validIds.clear(); cars.forEach(car => validIds.add(car.id));
    savedIds = savedIds.filter(id => validIds.has(id));
    populateMakes(document.querySelector('#home-make'));
    populateMakes(field(filtersForm, 'make'));
    document.querySelectorAll('[data-car-grid]').forEach(grid => {
      const items = grid.dataset.carGrid === 'featured' ? [...cars].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3) : cars.filter(car => car.id !== detailId).slice(0, 3);
      if (render) grid.innerHTML = items.length ? items.map(render.card).join('') : '<p>No cars are currently listed. Please contact AJ Autos.</p>';
    });
    renderVehicle(); applyFilters(false); updateSavedUI();
  }
  // Explicit navigation also works when the project is opened as local files.
  document.querySelector('.hero-search')?.addEventListener('submit', event => {
    event.preventDefault();
    location.href = new URL(buildSearchURL(Object.fromEntries(new FormData(event.currentTarget))), location.href).href;
  });
  if (filtersForm) {
    document.body.classList.add('filters-ready');
    populateMakes(field(filtersForm, 'make'));
    for (const name of ['search', 'make', 'budget', 'fuel', 'transmission', 'body', 'yearFrom']) {
      const control = field(filtersForm, name);
      if (!control) continue;
      if (parameters.has(name) && (control.tagName !== 'SELECT' || [...control.options].some(option => option.value === parameters.get(name)))) control.value = parameters.get(name);
    }
    field(filtersForm, 'saved').checked = parameters.get('saved') === '1';
    if ([...sortSelect.options].some(option => option.value === parameters.get('sort'))) sortSelect.value = parameters.get('sort');
    filtersForm.addEventListener('submit', event => { event.preventDefault(); applyFilters(); document.querySelector('[data-stock-filter-panel]')?.classList.remove('mobile-open'); document.querySelector('[data-toggle-filters]')?.setAttribute('aria-expanded', 'false'); });
    filtersForm.addEventListener('input', () => applyFilters());
    filtersForm.addEventListener('change', () => applyFilters());
    sortSelect.addEventListener('change', () => applyFilters());
    document.querySelectorAll('[data-reset-filters]').forEach(button => button.addEventListener('click', () => { filtersForm.reset(); sortSelect.value = 'featured'; applyFilters(); }));
  }
  document.addEventListener('click', event => {
    const removeFilter = event.target.closest('[data-remove-filter]');
    if (removeFilter && filtersForm) {
      const control = field(filtersForm, removeFilter.dataset.removeFilter);
      if (control) { if (control.type === 'checkbox') control.checked = false; else control.value = ''; applyFilters(); }
    }
    const toggleFilters = event.target.closest('[data-toggle-filters]');
    if (toggleFilters) {
      const open = toggleFilters.getAttribute('aria-expanded') !== 'true';
      toggleFilters.setAttribute('aria-expanded', String(open));
      document.querySelector('[data-stock-filter-panel]')?.classList.toggle('mobile-open', open);
    }
    const button = event.target.closest('[data-gallery-index]');
    if (!button || !detailId) return;
    const car = root.AJStock?.get(detailId);
    if (!car) return;
    document.querySelector('[data-gallery-main]').innerHTML = render.photo(car, Number(button.dataset.galleryIndex));
    document.querySelectorAll('[data-gallery-index]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
  function drawLightbox() {
    const car = root.AJStock?.get(detailId);
    if (!car || !galleryDialog) return;
    const count = Math.max(1, car.photos.length);
    galleryPhoto = Math.max(0, Math.min(galleryPhoto, count - 1));
    galleryDialog.querySelector('.lightbox-photo').innerHTML = render.photo(car, galleryPhoto, { eager: true });
    galleryDialog.querySelector('[data-lightbox-count]').textContent = `${galleryPhoto + 1} / ${count}`;
    galleryDialog.querySelector('[data-lightbox-previous]').disabled = galleryPhoto === 0;
    galleryDialog.querySelector('[data-lightbox-next]').disabled = galleryPhoto === count - 1;
  }
  function openLightbox(trigger) {
    const car = root.AJStock?.get(detailId);
    if (!car) return;
    if (!galleryDialog) {
      galleryDialog = document.createElement('dialog');
      galleryDialog.className = 'photo-lightbox';
      galleryDialog.setAttribute('aria-labelledby', 'lightbox-title');
      galleryDialog.innerHTML = '<button class="dialog-close" type="button" aria-label="Close photos">×</button><h2 id="lightbox-title"></h2><div class="lightbox-photo"></div><div class="lightbox-controls"><button type="button" data-lightbox-previous>Previous</button><span data-lightbox-count></span><button type="button" data-lightbox-next>Next</button></div>';
      document.body.appendChild(galleryDialog);
      galleryDialog.querySelector('.dialog-close').addEventListener('click', () => galleryDialog.close());
      galleryDialog.querySelector('[data-lightbox-previous]').addEventListener('click', () => { galleryPhoto -= 1; drawLightbox(); });
      galleryDialog.querySelector('[data-lightbox-next]').addEventListener('click', () => { galleryPhoto += 1; drawLightbox(); });
      galleryDialog.addEventListener('keydown', event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); galleryPhoto += event.key === 'ArrowRight' ? 1 : -1; drawLightbox(); } });
      galleryDialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); if (galleryTrigger?.isConnected) galleryTrigger.focus(); });
      galleryDialog.addEventListener('click', event => { const bounds = galleryDialog.getBoundingClientRect(); if (event.target === galleryDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) galleryDialog.close(); });
    }
    if (typeof galleryDialog.showModal !== 'function') { toast('Choose a thumbnail to view the vehicle photos.'); return; }
    galleryTrigger = trigger;
    galleryPhoto = Number(document.querySelector('[data-gallery-index][aria-pressed="true"]')?.dataset.galleryIndex || 0);
    galleryDialog.querySelector('#lightbox-title').textContent = `${car.make} ${car.model}${car.demo ? ' — illustrative image' : ''}`;
    drawLightbox(); galleryDialog.showModal(); document.body.classList.add('dialog-open');
  }
  document.addEventListener('click', event => { const button = event.target.closest('[data-open-gallery]'); if (button) openLightbox(button); });
  root.AJStock?.subscribe(refreshInventory);
  refreshInventory();
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-save-car]');
    if (!button || !validIds.has(button.dataset.saveCar)) return;
    const id = button.dataset.saveCar;
    const removing = savedIds.includes(id);
    savedIds = removing ? savedIds.filter(item => item !== id) : [...savedIds, id];
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds)); }
    catch { storageAvailable = false; }
    updateSavedUI();
    toast(removing ? 'Car removed from your shortlist.' : storageAvailable ? 'Car saved to your shortlist.' : 'Car saved for this visit. Browser storage is unavailable.');
    if (field(filtersForm, 'saved')?.checked) applyFilters();
  });
  updateSavedUI();

  function showForm(form) {
    form.querySelector('.form-fields').hidden = false;
    form.querySelector('.form-result').hidden = true;
    form.querySelector('.copy-status').textContent = '';
  }
  document.querySelectorAll('[data-enquiry-form]').forEach(form => {
    let prepared = null;
    form.addEventListener('submit', event => {
      event.preventDefault();
      for (const name of ['name', 'message']) {
        const field = form.elements.namedItem(name);
        field.setCustomValidity(field.value.trim() ? '' : `Please enter ${name === 'name' ? 'your name' : 'a message'}.`);
      }
      if (!form.reportValidity()) return;
      prepared = buildEnquiry(Object.fromEntries(new FormData(form)));
      form.querySelector('.message-preview').textContent = prepared.body;
      form.querySelector('.email-draft').href = `mailto:${EMAIL}?subject=${encodeURIComponent(prepared.subject)}&body=${encodeURIComponent(prepared.body)}`;
      const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      form.querySelector('.sms-draft').href = `sms:${PHONE}${ios ? '&' : '?'}body=${encodeURIComponent(prepared.body)}`;
      form.querySelector('.form-fields').hidden = true;
      const result = form.querySelector('.form-result');
      result.hidden = false; result.focus();
    });
    form.addEventListener('input', event => {
      if (event.target.name === 'name' || event.target.name === 'message') event.target.setCustomValidity('');
    });
    form.querySelector('[data-edit-enquiry]').addEventListener('click', () => {
      showForm(form); form.elements.name.focus();
    });
    form.querySelector('[data-copy-enquiry]').addEventListener('click', async () => {
      if (!prepared) return;
      const status = form.querySelector('.copy-status');
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(prepared.body);
        status.textContent = 'Message copied. Paste it into your email or messaging app.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(form.querySelector('.message-preview'));
        const selection = window.getSelection();
        selection.removeAllRanges(); selection.addRange(range);
        status.textContent = 'Message selected. Use your device’s copy option, or press Ctrl+C (Cmd+C on Mac).';
      }
    });
  });
  document.querySelectorAll('[data-enquire]').forEach(button => button.addEventListener('click', () => {
    if (typeof dialog.showModal !== 'function') {
      location.href = `contact.html?service=${encodeURIComponent(button.dataset.enquire)}#enquiry`; return;
    }
    lastEnquiryButton = button;
    quickForm.elements.service.value = button.dataset.enquire;
    showForm(quickForm); closeMenu(); dialog.showModal();
    document.body.classList.add('dialog-open'); quickForm.elements.name.focus();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open'); lastEnquiryButton?.focus();
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  const contactForm = document.querySelector('[data-form-id="contact"]');
  if (contactForm) {
    const parameters = new URLSearchParams(location.search);
    const requestedService = parameters.get('service');
    if ([...contactForm.elements.service.options].some(option => option.value === requestedService)) contactForm.elements.service.value = requestedService;
    const vehicle = cars.find(car => car.id === parameters.get('vehicle'));
    if (vehicle) {
      contactForm.elements.service.value = 'Used car enquiry';
      contactForm.elements.message.value = `I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model}. Please could you confirm availability and arrange a viewing?`;
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Source: chat-store.js */
/* Browser-local chat demonstration. Real customers require an authenticated backend. */
(function (root) {
  'use strict';
  const KEY = 'aj-autos-chat-demo-v1';
  const VISITOR_KEY = 'aj-autos-chat-visitor-v1';
  const PRESENCE = ['online', 'away', 'offline'];
  const LIMIT = 250000;
  const idPattern = /^[a-z0-9][a-z0-9-]{0,99}$/;
  const copy = value => JSON.parse(JSON.stringify(value));
  const clean = (value, max) => String(value ?? '').trim().slice(0, max);
  function unread(thread, viewer) {
    if (!thread) return 0;
    const read = viewer === 'owner' ? thread.ownerRead : thread.visitorRead;
    return thread.messages.filter((message, index) => index >= read && message.role !== viewer).length;
  }
  function normalise(input) {
    if (!input || input.version !== 1 || !PRESENCE.includes(input.presence) || !Array.isArray(input.threads) || input.threads.length > 30) throw new Error('Invalid chat data.');
    const threads = input.threads.map(thread => {
      if (!idPattern.test(thread.id) || !idPattern.test(thread.visitorId) || !['open', 'closed'].includes(thread.state) || !Array.isArray(thread.messages) || thread.messages.length > 200) throw new Error('Invalid conversation.');
      const messages = thread.messages.map(message => {
        if (!idPattern.test(message.id) || !['visitor', 'owner'].includes(message.role) || !clean(message.text, 1200)) throw new Error('Invalid message.');
        return { id: message.id, role: message.role, text: clean(message.text, 1200), at: clean(message.at, 40) };
      });
      for (const key of ['ownerRead', 'visitorRead']) if (!Number.isInteger(thread[key]) || thread[key] < 0 || thread[key] > messages.length) throw new Error('Invalid read position.');
      if (new Set(messages.map(message => message.id)).size !== messages.length) throw new Error('Duplicate messages.');
      return { id: thread.id, visitorId: thread.visitorId, name: clean(thread.name, 50) || 'Visitor', context: clean(thread.context, 160), state: thread.state, createdAt: clean(thread.createdAt, 40), updatedAt: clean(thread.updatedAt, 40), ownerRead: thread.ownerRead, visitorRead: thread.visitorRead, messages };
    });
    if (new Set(threads.map(thread => thread.id)).size !== threads.length) throw new Error('Duplicate conversations.');
    return { version: 1, presence: input.presence, threads };
  }
  function createStore({ storage = null, now = () => new Date().toISOString(), makeId = () => `chat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}` } = {}) {
    const listeners = new Set();
    const empty = () => ({ version: 1, presence: 'offline', threads: [] });
    let problem = '';
    function read() {
      problem = '';
      if (!storage) { problem = 'Chat preview needs browser storage. Please call AJ Autos on 07496 297013.'; return empty(); }
      try {
        const raw = storage.getItem(KEY);
        if (raw === null) return empty();
        if (raw.length > LIMIT) throw new Error();
        return normalise(JSON.parse(raw));
      } catch { problem = 'Saved chat data could not be read. Chat preview is unavailable in this browser.'; return empty(); }
    }
    function snapshot() { const state = read(); return { ...copy(state), problem }; }
    function commit(state) {
      const next = normalise(state);
      const json = JSON.stringify(next);
      if (json.length > LIMIT) throw new Error('This chat preview has reached its storage limit. Please call AJ Autos.');
      try { storage.setItem(KEY, json); } catch { throw new Error('This browser could not save the message. Nothing was sent. Please call AJ Autos.'); }
      listeners.forEach(listener => listener());
      return snapshot();
    }
    function writable() { const state = read(); if (problem) throw new Error(problem); return state; }
    function uniqueId(existing) {
      for (let attempt = 0; attempt < 20; attempt += 1) { const id = makeId(); if (idPattern.test(id) && !existing.has(id)) return id; }
      throw new Error('A message reference could not be created. Please try again.');
    }
    function message(state, role, text) {
      const value = clean(text, 1200);
      if (!value) throw new Error('Write a message first.');
      return { id: uniqueId(new Set(state.threads.flatMap(thread => thread.messages.map(item => item.id)))), role, text: value, at: now() };
    }
    return {
      snapshot,
      setPresence(value) { if (!PRESENCE.includes(value)) throw new Error('Choose online, away or offline.'); const state = writable(); state.presence = value; return commit(state); },
      sendVisitor({ visitorId, name, text, context = '' }) {
        if (!idPattern.test(visitorId)) throw new Error('Invalid visitor reference.');
        const state = writable();
        let thread = state.threads.find(item => item.visitorId === visitorId && item.state === 'open');
        const nextMessage = message(state, 'visitor', text);
        if (!thread) {
          if (state.threads.length >= 30) throw new Error('The chat preview is full. Please contact AJ Autos by phone.');
          thread = { id: uniqueId(new Set(state.threads.map(item => item.id))), visitorId, name: clean(name, 50) || 'Visitor', context: clean(context, 160), state: 'open', createdAt: now(), updatedAt: now(), ownerRead: 0, visitorRead: 0, messages: [] };
          state.threads.unshift(thread);
        }
        if (thread.messages.length >= 200) throw new Error('This conversation has reached the preview limit. Please call AJ Autos.');
        thread.messages.push(nextMessage); thread.visitorRead = thread.messages.length; thread.updatedAt = now();
        commit(state); return thread.id;
      },
      reply(id, text) {
        const state = writable(); const thread = state.threads.find(item => item.id === id);
        if (!thread) throw new Error('Choose a conversation first.');
        if (thread.state !== 'open') throw new Error('Reopen this conversation before replying.');
        if (thread.messages.length >= 200) throw new Error('This conversation has reached the preview limit.');
        thread.messages.push(message(state, 'owner', text)); thread.ownerRead = thread.messages.length; thread.updatedAt = now();
        return commit(state);
      },
      markRead(id, viewer) {
        if (!['owner', 'visitor'].includes(viewer)) return;
        const state = writable(); const thread = state.threads.find(item => item.id === id);
        if (!thread) return;
        const key = viewer === 'owner' ? 'ownerRead' : 'visitorRead';
        if (thread[key] === thread.messages.length) return;
        thread[key] = thread.messages.length; return commit(state);
      },
      setThreadState(id, value) {
        if (!['open', 'closed'].includes(value)) throw new Error('Choose open or closed.');
        const state = writable(); const thread = state.threads.find(item => item.id === id);
        if (!thread) throw new Error('Conversation not found.');
        thread.state = value; thread.updatedAt = now(); return commit(state);
      },
      visitorId() {
        writable();
        try {
          const saved = storage.getItem(VISITOR_KEY);
          if (saved && idPattern.test(saved)) return saved;
          const id = uniqueId(new Set()); storage.setItem(VISITOR_KEY, id); return id;
        } catch { throw new Error('Chat preview cannot save in this browser. Please call AJ Autos.'); }
      },
      subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
      notify() { listeners.forEach(listener => listener()); }
    };
  }
  const api = { createStore, normalise, unread, PRESENCE, KEY, VISITOR_KEY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AJChat = api;
  if (typeof document !== 'undefined') {
    let storage; try { storage = root.localStorage; } catch { storage = null; }
    api.store = createStore({ storage });
    root.addEventListener('storage', event => { if (event.key === KEY) api.store.notify(); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Source: chat-ui.js */
(function (root) {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const presence = {
    online: { title: 'Online', text: 'AJ Autos is available for questions.' },
    away: { title: 'Away', text: 'Leave a question or call us on 07496 297013.' },
    offline: { title: 'Offline', text: 'Leave a question or call us on 07496 297013.' }
  };
  function time(value) { const date = new Date(value); return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(date) : ''; }
  function messages(thread, viewer) {
    if (!thread?.messages?.length) return '<div class="chat-empty-history"><strong>What can we help with?</strong><p>Ask about a car, arrange a viewing or tell us what your vehicle needs.</p></div>';
    return thread.messages.map(message => `<div class="chat-message ${message.role === viewer ? 'from-self' : 'from-other'}"><span class="chat-message-who">${message.role === 'owner' ? 'AJ Autos' : escape(thread.name)}</span><p>${escape(message.text).replace(/\n/g, '<br>')}</p><time datetime="${escape(message.at)}">${escape(time(message.at))}</time></div>`).join('');
  }
  const api = { escape, presence, time, messages };
  root.AJChatUI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* Source: chat-widget.js */
/* Customer-side chat preview. Messages stay at this browser address. */
(() => {
  'use strict';
  const api = window.AJChat, ui = window.AJChatUI;
  if (!api?.store || !ui || document.body.classList.contains('owner-body')) return;
  const store = api.store;
  const shell = document.createElement('div');
  shell.className = 'aj-chat-widget';
  shell.innerHTML = `<button class="chat-launcher" type="button" aria-expanded="false" aria-controls="aj-chat-panel"><svg class="icon" aria-hidden="true"><use href="#i-chat"></use></svg><span>Ask AJ Autos</span><span class="chat-unread-badge" data-visitor-unread hidden></span></button><section class="customer-chat-panel" id="aj-chat-panel" role="dialog" aria-modal="false" aria-labelledby="aj-chat-title" hidden><header class="customer-chat-header"><span class="chat-aj-mark" aria-hidden="true">AJ</span><div><h2 id="aj-chat-title">Let’s talk cars.</h2><p><span class="chat-presence-dot" data-visitor-presence-dot></span><span data-visitor-presence>Offline</span></p></div><button type="button" class="chat-close" aria-label="Close chat">×</button></header><p class="chat-preview-note">Chat preview · Messages stay in this browser.</p><div class="customer-chat-history" data-visitor-messages aria-label="Conversation" aria-live="polite" aria-relevant="additions text"></div><div class="chat-quick-questions"><button type="button" data-chat-question="I’d like to ask about a car.">Car availability</button><button type="button" data-chat-question="I’d like to arrange a service.">Servicing</button><button type="button" data-chat-question="Can I arrange a viewing?">A viewing</button></div><p class="chat-availability-note" data-visitor-availability></p><form class="customer-chat-form"><div data-chat-name-row><label for="chat-visitor-name">Your name <span>(optional)</span></label><input id="chat-visitor-name" name="name" type="text" maxlength="50" autocomplete="given-name" placeholder="What should we call you?"></div><label class="sr-only" for="chat-visitor-message">Your message</label><textarea id="chat-visitor-message" name="message" rows="2" maxlength="1200" required placeholder="What can we help with?"></textarea><div class="customer-chat-form-bottom"><a href="tel:+447496297013">Prefer to call?</a><button type="submit" class="button" data-chat-send>Send message</button></div><p class="chat-feedback" data-chat-feedback role="status"></p></form></section>`;
  document.body.appendChild(shell);
  const find = selector => shell.querySelector(selector);
  const launcher = find('.chat-launcher'), panel = find('#aj-chat-panel');
  const form = find('form'), name = find('#chat-visitor-name'), message = find('#chat-visitor-message');
  const history = find('[data-visitor-messages]'), feedback = find('[data-chat-feedback]');
  let visitorId = '', open = false, drawn = '';
  try { visitorId = store.visitorId(); } catch (error) { feedback.textContent = error.message; }
  const params = new URLSearchParams(location.search);
  const vehicleId = document.body.dataset.vehicleId || params.get('id') || params.get('vehicle');
  const car = vehicleId && window.AJStock?.list(true).find(item => item.id === vehicleId);
  const context = car ? `${car.make} ${car.model} (${car.stockRef || car.id})` : '';
  if (car) find('[data-chat-question]').dataset.chatQuestion = `Is the ${car.make} ${car.model} still available?`;
  function render() {
    const state = store.snapshot();
    const own = state.threads.filter(thread => thread.visitorId === visitorId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const thread = own.find(item => item.state === 'open') || own[0];
    if (open && thread && api.unread(thread, 'visitor')) {
      try { store.markRead(thread.id, 'visitor'); return; } catch (error) { feedback.textContent = error.message; }
    }
    const count = own.reduce((sum, item) => sum + api.unread(item, 'visitor'), 0);
    const badge = find('[data-visitor-unread]'); badge.textContent = String(count); badge.hidden = !count;
    launcher.setAttribute('aria-label', `Chat with AJ Autos${count ? `, ${count} unread ${count === 1 ? 'reply' : 'replies'}` : ''}`);
    const presence = ui.presence[state.presence];
    find('[data-visitor-presence]').textContent = presence.title;
    find('[data-visitor-presence-dot]').dataset.presence = state.presence;
    find('[data-visitor-availability]').textContent = thread?.state === 'closed' ? 'This conversation is closed. Send a new question to start another.' : presence.text;
    find('[data-chat-name-row]').hidden = Boolean(thread && thread.state === 'open');
    if (thread && !name.value) name.value = thread.name === 'Visitor' ? '' : thread.name;
    find('.chat-quick-questions').hidden = Boolean(thread);
    const signature = `${thread?.id}:${thread?.messages.length}:${thread?.state}`;
    if (signature !== drawn) {
      const atBottom = !drawn || history.scrollHeight - history.scrollTop - history.clientHeight < 70;
      history.innerHTML = ui.messages(thread, 'visitor'); drawn = signature;
      if (atBottom) history.scrollTop = history.scrollHeight;
    }
    const problem = state.problem || (!visitorId ? 'Chat preview cannot save in this browser. Please call AJ Autos.' : '');
    find('[data-chat-send]').disabled = Boolean(problem); message.disabled = Boolean(problem);
    if (problem) feedback.textContent = problem;
  }
  function setOpen(value) {
    open = value; panel.hidden = !value; launcher.setAttribute('aria-expanded', String(value));
    if (value) { render(); (find('[data-chat-name-row]').hidden ? message : name).focus(); }
    else launcher.focus();
  }
  launcher.addEventListener('click', () => setOpen(!open));
  find('.chat-close').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); setOpen(false); } });
  shell.querySelectorAll('[data-chat-question]').forEach(button => button.addEventListener('click', () => { message.value = button.dataset.chatQuestion; message.focus(); }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    try { store.sendVisitor({ visitorId, name: name.value, text: message.value, context }); message.value = ''; feedback.textContent = 'Added to this chat preview.'; render(); message.focus(); }
    catch (error) { feedback.textContent = error.message; }
  });
  store.subscribe(render); render();
  if (params.get('chat') === '1') setOpen(true);
})();
;
/* Source: navigation.js */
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
;
/* Source: reviews.js */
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
;