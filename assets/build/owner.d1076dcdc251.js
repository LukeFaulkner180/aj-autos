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
/* Source: admin.js */
/* Local owner demonstration. This is not an authenticated admin service. */
(() => {
  'use strict';
  const store = window.AJStock;
  const render = window.AJRender;
  const form = document.querySelector('#owner-form');
  if (!store || !render || !form) return;
  const input = name => form.elements.namedItem(name);
  let editingId = null;
  let expectedRevision = 0;
  let photos = [];
  let dirty = false;
  let session = 0;
  let processingPhotos = false;
  let panel = 'dashboard';
  const selectedIds = new Set();
  const statusNames = { available: 'Available', reserved: 'Reserved', draft: 'Draft', sold: 'Sold', archived: 'Archived' };
  const statusOutput = document.querySelector('[data-owner-form-status]');

  function setStatus(message, error = false) {
    statusOutput.textContent = message;
    statusOutput.classList.toggle('is-error', error);
    if (error) { statusOutput.tabIndex = -1; statusOutput.focus(); }
  }
  function markDirty(value = true) {
    dirty = value;
    document.querySelectorAll('[data-dirty-label]').forEach(element => { element.textContent = value ? 'Unsaved changes' : editingId ? 'All changes saved' : 'New listing'; element.dataset.state = value ? 'unsaved' : 'saved'; });
  }
  function notice(message, error = false) {
    const output = document.querySelector('[data-owner-notice]');
    if (output) { output.textContent = message; output.hidden = false; output.classList.toggle('is-error', error); }
  }
  function syncSelection() {
    document.querySelectorAll('[data-selected-count]').forEach(element => { element.textContent = String(selectedIds.size); });
    const toolbar = document.querySelector('[data-bulk-toolbar]');
    if (toolbar) toolbar.hidden = !selectedIds.size;
    const apply = document.querySelector('[data-apply-bulk]');
    if (apply) apply.disabled = !selectedIds.size || !document.querySelector('#owner-bulk-status')?.value;
    const visible = [...document.querySelectorAll('[data-select-car]')];
    const all = document.querySelector('[data-select-all]');
    if (all) { all.checked = visible.length > 0 && visible.every(control => selectedIds.has(control.dataset.selectCar)); all.indeterminate = visible.some(control => selectedIds.has(control.dataset.selectCar)) && !all.checked; }
  }
  function updateValidation() {
    const required = !['draft', 'archived'].includes(input('status').value);
    for (const name of ['year', 'price', 'mileage']) input(name).required = required;
  }
  function values() {
    return {
      ...Object.fromEntries(new FormData(form)), id: editingId || undefined,
      featured: input('featured').checked, demo: input('demo').checked || input('image').value !== '',
      image: input('image').value === '' ? null : Number(input('image').value), photos,
      features: input('features').value.split(/\r?\n/).map(value => value.trim()).filter(Boolean)
    };
  }
  function preview() {
    updateValidation();
    const data = values();
    const draft = { ...data, id: editingId || 'new-vehicle', make: data.make || 'Your make', model: data.model || 'Your model', price: data.price === '' ? null : Number(data.price), year: data.year || 'Year', mileage: data.mileage === '' ? null : Number(data.mileage) };
    document.querySelector('[data-owner-preview]').innerHTML = render.card(draft);
    document.querySelectorAll('[data-owner-preview] a').forEach(link => { link.removeAttribute('href'); link.setAttribute('tabindex', '-1'); });
    document.querySelectorAll('[data-owner-preview] button').forEach(button => { button.disabled = true; });
    const readiness = window.AJInventory.listingReadiness(data);
    document.querySelectorAll('[data-completeness]').forEach(element => { element.textContent = `${readiness.complete}/${readiness.total} essentials`; });
    const progress = document.querySelector('[data-readiness-progress]');
    if (progress) progress.value = readiness.score;
    const list = document.querySelector('[data-readiness-list]');
    if (list) list.innerHTML = readiness.items.map(item => `<li class="${item.done ? 'complete' : ''}">${item.done ? render.icon('check') : '<span class="readiness-pending" aria-hidden="true"></span>'}<span>${item.label}</span></li>`).join('');
    const counter = document.querySelector('[data-description-count]');
    if (counter) counter.textContent = `${data.description.trim() ? data.description.trim().split(/\s+/).length : 0} words · ${data.description.length}/5,000 characters`;
  }
  function showPhotos() {
    document.querySelector('[data-owner-photos]').innerHTML = photos.map((src, index) => `<div class="owner-photo"><img src="${render.escape(src)}" alt="Vehicle photo ${index + 1}" width="180" height="135"><span>${index === 0 ? 'Cover image' : `Photo ${index + 1}`}</span><div>${index > 0 ? `<button type="button" data-photo-cover="${index}">Make cover</button><button type="button" data-photo-move="${index}" data-direction="-1">Move earlier</button>` : ''}${index < photos.length - 1 ? `<button type="button" data-photo-move="${index}" data-direction="1">Move later</button>` : ''}<button type="button" data-photo-remove="${index}">Remove</button></div></div>`).join('');
    preview();
  }
  function openEditor(id = null) {
    const state = store.snapshot();
    const car = id ? state.cars.find(item => item.id === id) : null;
    if (id && !car) return;
    editingId = car?.id || null;
    expectedRevision = state.revision;
    session += 1;
    form.reset();
    photos = car?.photos ? [...car.photos] : [];
    if (car) {
      for (const [key, value] of Object.entries(car)) {
        const control = input(key);
        if (!control) continue;
        if (control.type === 'checkbox') control.checked = Boolean(value);
        else if (key === 'features') control.value = car.features.join('\n');
        else if (key === 'image') control.value = value === null ? '' : String(value);
        else if (value === null || typeof value !== 'object') control.value = value ?? '';
      }
    }
    input('year').max = String(new Date().getFullYear() + 1);
    document.querySelector('[data-editor-title]').textContent = car ? `Edit ${car.make} ${car.model}.` : 'Add a vehicle.';
    document.querySelector('[data-photo-status]').textContent = '';
    setStatus('');
    markDirty(false);
    showPhotos();
  }
  function showPanel(name, id = null) {
    if (!['dashboard', 'inventory', 'editor', 'chat'].includes(name)) return false;
    if (panel === 'editor' && dirty && !window.confirm('Leave this listing without saving your changes?')) return false;
    if (name === 'editor') openEditor(id);
    panel = name;
    document.body.dataset.ownerPanel = name;
    document.querySelectorAll('[data-admin-panel]').forEach(element => { element.hidden = element.dataset.adminPanel !== name; });
    document.querySelectorAll('.admin-sidebar [data-admin-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.adminView === name)));
    document.querySelector('.admin-main').scrollIntoView({ behavior: 'auto', block: 'start' });
    const heading = document.querySelector(`[data-admin-panel="${name}"] h1`);
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    window.AJOwnerChat?.refresh();
    return true;
  }
  function updatedLabel(value) {
    const date = new Date(value);
    return value && Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(date) : 'Sample listing';
  }
  function spotlight(car) {
    if (!car) return `<div class="spotlight-empty">${render.icon('car')}<h3>The next car starts here.</h3><p>Add a vehicle or finish a draft to get it onto the forecourt.</p></div>`;
    const name = render.escape(`${car.make} ${car.model}`);
    return `<div class="spotlight-photo">${render.photo(car, 0, { eager: true })}</div><div class="spotlight-topline"><span class="spotlight-tag">IN FOCUS${car.demo ? ' / EXAMPLE VEHICLE' : ''}</span><button type="button" class="spotlight-edit" data-edit-car="${car.id}" aria-label="Edit ${name}">Edit listing</button></div><div class="spotlight-content"><div><div class="spotlight-reference">${render.escape(car.stockRef || 'AJ AUTOS')} / ${statusNames[car.status].toUpperCase()}</div><h3>${name}</h3><p>${render.escape(car.year)} · ${render.escape(car.trim)}</p></div><div class="spotlight-price">${render.money(car.price)}<small>${car.demo ? 'Sample asking price' : 'Asking price'}</small></div></div>`;
  }
  function rows(cars, selectable = false) {
    if (!cars.length) return '<div class="admin-empty"><h3>No matching vehicles.</h3><p>Try a different search or start a new listing.</p><button class="button" type="button" data-start-listing>Add a vehicle</button></div>';
    return `<div class="owner-vehicle-grid">${cars.map(car => {
      const name = render.escape(`${car.make} ${car.model}`);
      return `<article class="stock-card" data-stock-card="${car.id}"><div class="stock-card-photo"><a href="${render.url(car)}&preview=1" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${render.photo(car)}</a><div class="stock-card-labels"><span class="status-label status-${car.status}">${statusNames[car.status]}</span>${car.demo ? '<span class="owner-example-label">Example vehicle</span>' : ''}</div><span class="stock-reference">${render.escape(car.stockRef || 'REFERENCE TO ADD')}</span>${selectable ? `<label class="stock-card-select"><input class="owner-select" type="checkbox" data-select-car="${car.id}" aria-label="Select ${name}" ${selectedIds.has(car.id) ? 'checked' : ''}></label>` : ''}</div><div class="stock-card-body"><p class="stock-card-year">${car.year ?? 'Year to add'} · ${render.escape(car.body)}</p><h3>${name}</h3><p class="stock-card-trim">${render.escape(car.trim || 'Version to add')}</p><div class="stock-card-spec"><span>${car.mileage === null ? 'Mileage to add' : render.number(car.mileage) + ' miles'}</span><span>${render.escape(car.fuel)}</span><span>${render.escape(car.transmission)}</span></div><div class="stock-card-price"><strong>${render.money(car.price)}</strong><span>${car.demo ? 'Sample price' : 'Asking price'}</span></div><p class="stock-card-updated">${car.updatedAt ? 'UPDATED ' : ''}${updatedLabel(car.updatedAt)}</p><div class="owner-row-actions"><button type="button" data-edit-car="${car.id}" aria-label="Edit ${name}">Edit listing</button><a href="${render.url(car)}&preview=1" target="_blank" rel="noopener" aria-label="Preview ${name}">Preview</a><details class="row-menu"><summary>More<span class="sr-only"> actions for ${name}</span></summary><div><button type="button" data-duplicate-car="${car.id}">Duplicate as draft</button>${car.status === 'archived' ? `<button type="button" data-state-car="${car.id}" data-next-state="draft">Restore as draft</button>` : `<button type="button" data-state-car="${car.id}" data-next-state="${car.status === 'sold' ? 'available' : 'sold'}">${car.status === 'sold' ? 'Relist vehicle' : 'Mark as sold'}</button><button type="button" data-state-car="${car.id}" data-next-state="archived">Archive listing</button>`}</div></details></div></div></article>`;
    }).join('')}</div>`;
  }
  function renderInventory() {
    const state = store.snapshot();
    const warning = document.querySelector('[data-storage-warning]');
    warning.textContent = state.problem || (location.protocol === 'file:' ? 'Use Live Server or npm run dev to keep the owner area and showroom at the same local address.' : '');
    warning.hidden = !warning.textContent;
    document.querySelectorAll('[data-save-button]').forEach(button => { button.disabled = Boolean(state.problem || processingPhotos); });
    const terms = document.querySelector('#admin-search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const status = document.querySelector('#admin-status').value;
    const order = document.querySelector('#admin-sort').value;
    const sorted = [...state.cars].sort((a, b) => order === 'price-asc' ? (a.price ?? Infinity) - (b.price ?? Infinity) : order === 'price-desc' ? (b.price ?? -1) - (a.price ?? -1) : String(b.updatedAt).localeCompare(String(a.updatedAt)));
    const filtered = sorted.filter(car => (!status || car.status === status) && terms.every(term => `${car.stockRef} ${car.make} ${car.model} ${car.trim} ${car.description}`.toLowerCase().includes(term)));
    for (const id of selectedIds) if (!state.cars.some(car => car.id === id)) selectedIds.delete(id);
    document.querySelector('[data-owner-inventory]').innerHTML = rows(filtered, true);
    document.querySelector('[data-inventory-count]').textContent = `${filtered.length} ${filtered.length === 1 ? 'vehicle' : 'vehicles'}`;
    const recent = [...state.cars].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    const focused = recent.find(car => ['available', 'reserved'].includes(car.status));
    const focus = document.querySelector('[data-forecourt-spotlight]');
    if (focus) focus.innerHTML = spotlight(focused);
    const remainder = recent.filter(car => car.id !== focused?.id && car.status !== 'archived').slice(0, 3);
    document.querySelector('[data-recent-inventory]').innerHTML = remainder.length ? rows(remainder) : '<div class="admin-empty"><h3>Room for the next one.</h3><p>Start another listing when the next vehicle arrives.</p><button class="button" type="button" data-start-listing>Add a vehicle</button></div>';
    document.querySelectorAll('[data-status-count]').forEach(element => { element.textContent = String(element.dataset.statusCount ? state.cars.filter(car => car.status === element.dataset.statusCount).length : state.cars.length); });
    document.querySelectorAll('.stock-status-tabs [data-stock-status]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stockStatus === status)));
    const active = state.cars.filter(car => ['available', 'reserved'].includes(car.status));
    const statistics = {
      total: state.cars.filter(car => car.status !== 'archived').length,
      available: active.length,
      availableOnly: state.cars.filter(car => car.status === 'available').length,
      reserved: state.cars.filter(car => car.status === 'reserved').length,
      value: render.money(active.reduce((sum, car) => sum + car.price, 0)),
      draft: state.cars.filter(car => car.status === 'draft').length,
      sold: state.cars.filter(car => car.status === 'sold').length
    };
    document.querySelectorAll('[data-stat]').forEach(element => { element.textContent = statistics[element.dataset.stat]; });
    document.querySelectorAll('[data-draft-count]').forEach(element => { element.textContent = statistics.draft; });
    document.querySelectorAll('[data-total-count]').forEach(element => { element.textContent = statistics.total; });
    const incomplete = state.cars.filter(car => car.status === 'draft' && window.AJInventory.listingReadiness(car).score < 100);
    document.querySelector('[data-needs-attention]').textContent = incomplete.length ? `${incomplete.length} ${incomplete.length === 1 ? 'draft needs' : 'drafts need'} a few more details before going on sale.` : statistics.draft ? 'The essentials are in place. Give your drafts a final check before listing.' : 'No drafts waiting. Start the next listing when you are ready.';
    syncSelection();
  }
  document.querySelectorAll('[data-admin-view]').forEach(button => button.addEventListener('click', () => showPanel(button.dataset.adminView)));
  document.querySelector('#admin-search').addEventListener('input', () => { selectedIds.clear(); renderInventory(); });
  document.querySelector('#admin-status').addEventListener('change', () => { selectedIds.clear(); renderInventory(); });
  document.querySelector('#admin-sort').addEventListener('change', renderInventory);
  document.addEventListener('click', event => {
    const statusFilter = event.target.closest('[data-stock-status]');
    if (statusFilter) {
      if (panel !== 'inventory' && !showPanel('inventory')) return;
      selectedIds.clear();
      document.querySelector('#admin-status').value = statusFilter.dataset.stockStatus;
      renderInventory();
      return;
    }
    const edit = event.target.closest('[data-edit-car]');
    if (edit) showPanel('editor', edit.dataset.editCar);
    if (event.target.closest('[data-start-listing]')) showPanel('editor');
    const duplicate = event.target.closest('[data-duplicate-car]');
    if (duplicate) { try { const copy = store.duplicate(duplicate.dataset.duplicateCar, store.snapshot().revision); showPanel('editor', copy.id); notice('Created a draft copy. Check its details before listing it.'); } catch (error) { notice(error.message, true); } }
    const stateButton = event.target.closest('[data-state-car]');
    if (stateButton) {
      try { store.changeStatus(stateButton.dataset.stateCar, stateButton.dataset.nextState, store.snapshot().revision); }
      catch (error) { const warning = document.querySelector('[data-storage-warning]'); warning.hidden = false; warning.textContent = error.message; }
    }
    const remove = event.target.closest('[data-photo-remove]');
    const cover = event.target.closest('[data-photo-cover]');
    const move = event.target.closest('[data-photo-move]');
    if (move) { const from = Number(move.dataset.photoMove), to = from + Number(move.dataset.direction); if (from >= 0 && from < photos.length && to >= 0 && to < photos.length) { [photos[from], photos[to]] = [photos[to], photos[from]]; markDirty(); showPhotos(); } }
    const feature = event.target.closest('[data-add-feature]');
    if (feature) { const entries = input('features').value.split(/\r?\n/).map(value => value.trim()).filter(Boolean); if (!entries.some(value => value.toLowerCase() === feature.dataset.addFeature.toLowerCase())) entries.push(feature.dataset.addFeature); input('features').value = entries.join('\n'); markDirty(); preview(); }
    if (remove) { photos.splice(Number(remove.dataset.photoRemove), 1); markDirty(); showPhotos(); }
    if (cover) { photos.unshift(photos.splice(Number(cover.dataset.photoCover), 1)[0]); markDirty(); showPhotos(); }
  });
  form.addEventListener('input', () => { markDirty(); setStatus(''); preview(); });
  form.addEventListener('change', () => { markDirty(); preview(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (processingPhotos) { setStatus('Please wait for your photos to finish processing.', true); return; }
    updateValidation();
    if (!form.reportValidity()) return;
    try {
      const car = store.upsert(values(), expectedRevision);
      editingId = car.id;
      if (input('stockRef')) input('stockRef').value = car.stockRef;
      expectedRevision = store.snapshot().revision;
      markDirty(false);
      setStatus(`Saved ${car.make} ${car.model}. ${['available', 'reserved'].includes(car.status) ? 'It is now visible in this browser’s showroom.' : 'It is hidden from the showroom.'}`);
      document.querySelector('[data-editor-title]').textContent = `Edit ${car.make} ${car.model}.`;
    } catch (error) { setStatus(error.message, true); }
  });
  function preparePhoto(file) {
    return new Promise((resolve, reject) => {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 12000000) { reject(new Error('Choose JPEG, PNG or WebP photos under 12 MB each.')); return; }
      const objectURL = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        try {
          const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          const context = canvas.getContext('2d');
          context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const data = canvas.toDataURL('image/jpeg', 0.72);
          if (data.length > 800000) throw new Error('This photo is too detailed for the local demo. Choose a smaller image.');
          resolve(data);
        } catch (error) { reject(error); }
        finally { URL.revokeObjectURL(objectURL); }
      };
      image.onerror = () => { URL.revokeObjectURL(objectURL); reject(new Error('This image could not be opened.')); };
      image.src = objectURL;
    });
  }
  const chooser = document.querySelector('#owner-photos');
  async function addPhotos(files) {
    const token = session;
    const output = document.querySelector('[data-photo-status]');
    if (!files.length) return;
    if (processingPhotos) { output.textContent = 'Please wait for the current photos.'; return; }
    if (files.length + photos.length > 6) { output.textContent = 'Use up to six photos per car.'; chooser.value = ''; return; }
    processingPhotos = true; chooser.disabled = true; renderInventory(); output.textContent = 'Preparing your photos…';
    try {
      const prepared = await Promise.all(files.map(preparePhoto));
      if (token !== session) return;
      photos.push(...prepared); markDirty();
      output.textContent = `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'} ready. Save the vehicle to keep them.`;
      showPhotos();
    } catch (error) { if (token === session) output.textContent = error.message; }
    finally { processingPhotos = false; chooser.disabled = false; chooser.value = ''; renderInventory(); }
  }
  chooser.addEventListener('change', () => addPhotos([...chooser.files]));
  const dropzone = document.querySelector('[data-photo-drop]');
  dropzone?.addEventListener('dragover', event => { event.preventDefault(); dropzone.classList.add('dragging'); });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragging'));
  dropzone?.addEventListener('drop', event => { event.preventDefault(); dropzone.classList.remove('dragging'); addPhotos([...event.dataTransfer.files]); });
  document.addEventListener('change', event => {
    const select = event.target.closest('[data-select-car]');
    const all = event.target.closest('[data-select-all]');
    if (select) { if (select.checked) selectedIds.add(select.dataset.selectCar); else selectedIds.delete(select.dataset.selectCar); syncSelection(); }
    if (all) { document.querySelectorAll('[data-select-car]').forEach(control => { control.checked = all.checked; if (all.checked) selectedIds.add(control.dataset.selectCar); else selectedIds.delete(control.dataset.selectCar); }); syncSelection(); }
  });
  document.querySelector('#owner-bulk-status').addEventListener('change', syncSelection);
  document.querySelector('[data-apply-bulk]').addEventListener('click', () => {
    const status = document.querySelector('#owner-bulk-status').value;
    try { const count = selectedIds.size; store.changeManyStatuses([...selectedIds], status, store.snapshot().revision); selectedIds.clear(); renderInventory(); notice(`Updated ${count} ${count === 1 ? 'listing' : 'listings'} to ${statusNames[status].toLowerCase()}.`); }
    catch (error) { notice(error.message, true); }
  });
  document.querySelector('[data-clear-selection]').addEventListener('click', () => { selectedIds.clear(); renderInventory(); });
  document.querySelector('[data-view-drafts]').addEventListener('click', () => { if (!showPanel('inventory')) return; selectedIds.clear(); document.querySelector('#admin-status').value = 'draft'; renderInventory(); });
  document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's' && panel === 'editor') { event.preventDefault(); form.requestSubmit(); } });
  window.addEventListener('beforeunload', event => { if (dirty) { event.preventDefault(); event.returnValue = ''; } });
  store.subscribe(renderInventory);
  renderInventory();
})();
;
/* Source: admin-chat.js */
/* Owner inbox for the browser-local chat demonstration. */
(() => {
  'use strict';
  const api = window.AJChat, ui = window.AJChatUI;
  const form = document.querySelector('#owner-chat-form');
  if (!api?.store || !ui || !form) return;
  const store = api.store;
  const find = selector => document.querySelector(selector);
  const list = find('[data-chat-thread-list]'), history = find('[data-owner-chat-messages]');
  const reply = find('#owner-chat-reply'), search = find('#owner-chat-search'), presence = find('#owner-chat-presence');
  const feedback = find('[data-owner-chat-feedback]');
  const drafts = new Map();
  let selectedId = '', drawn = '';
  function render() {
    const state = store.snapshot();
    const visible = document.body.dataset.ownerPanel === 'chat';
    const sorted = [...state.threads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const filtered = sorted.filter(thread => terms.every(term => `${thread.name} ${thread.context} ${thread.messages.map(message => message.text).join(' ')}`.toLowerCase().includes(term)));
    if (!selectedId && sorted.length) { selectedId = sorted[0].id; reply.value = drafts.get(selectedId) || ''; }
    const thread = state.threads.find(item => item.id === selectedId);
    if (visible && thread && api.unread(thread, 'owner')) { try { store.markRead(thread.id, 'owner'); return; } catch (error) { feedback.textContent = error.message; } }
    const unread = state.threads.reduce((sum, item) => sum + api.unread(item, 'owner'), 0);
    document.querySelectorAll('[data-owner-chat-unread]').forEach(element => { element.textContent = String(unread); element.hidden = !unread; });
    find('[data-chat-open-count]').textContent = String(state.threads.filter(item => item.state === 'open').length);
    presence.value = state.presence; presence.disabled = Boolean(state.problem);
    const presenceLabel = find('[data-owner-presence-label]'); presenceLabel.textContent = ui.presence[state.presence].title; presenceLabel.dataset.presence = state.presence;
    list.innerHTML = filtered.length ? filtered.map(item => {
      const count = api.unread(item, 'owner'), last = item.messages[item.messages.length - 1];
      return `<button class="owner-chat-thread" type="button" data-chat-thread="${item.id}" aria-pressed="${item.id === selectedId}"><span class="thread-monogram" aria-hidden="true">${ui.escape(item.name[0].toUpperCase())}</span><span class="thread-summary"><strong>${ui.escape(item.name)}</strong><span>${ui.escape(last?.text.slice(0, 80) || 'New question')}</span><small>${item.state === 'closed' ? 'Closed' : ui.escape(item.context || 'General enquiry')}</small></span><span class="thread-meta"><time>${ui.escape(ui.time(item.updatedAt))}</time>${count ? `<span class="chat-unread-badge">${count}</span>` : ''}</span></button>`;
    }).join('') : `<div class="owner-chat-list-empty"><strong>${terms.length ? 'No matching conversations.' : 'No questions yet.'}</strong><p>${terms.length ? 'Try a name, vehicle or message.' : 'Open the customer preview to try the chat.'}</p></div>`;
    find('[data-chat-no-selection]').hidden = Boolean(thread);
    find('[data-chat-conversation]').hidden = !thread;
    if (thread) {
      find('[data-owner-thread-title]').textContent = thread.name;
      find('[data-owner-thread-context]').textContent = thread.context || 'General enquiry';
      const close = find('[data-chat-toggle-closed]'); close.textContent = thread.state === 'closed' ? 'Reopen conversation' : 'Close conversation';
      const stateLabel = find('[data-owner-thread-state]'); stateLabel.textContent = thread.state === 'closed' ? 'Closed' : 'Open';
      const signature = `${thread.id}:${thread.messages.length}:${thread.state}`;
      if (signature !== drawn) {
        const atBottom = !drawn || !drawn.startsWith(thread.id + ':') || history.scrollHeight - history.scrollTop - history.clientHeight < 70;
        history.innerHTML = ui.messages(thread, 'owner'); drawn = signature;
        if (atBottom) history.scrollTop = history.scrollHeight;
      }
      reply.disabled = Boolean(state.problem || thread.state === 'closed');
      find('[data-owner-chat-send]').disabled = reply.disabled;
      reply.placeholder = thread.state === 'closed' ? 'Reopen this conversation to reply.' : 'Write a reply as AJ Autos…';
    }
    if (state.problem) feedback.textContent = state.problem;
  }
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-chat-thread]');
    if (!button) return;
    selectedId = button.dataset.chatThread; reply.value = drafts.get(selectedId) || ''; feedback.textContent = ''; render();
  });
  presence.addEventListener('change', () => { try { store.setPresence(presence.value); feedback.textContent = `Customer preview now shows ${ui.presence[presence.value].title.toLowerCase()}.`; } catch (error) { feedback.textContent = error.message; render(); } });
  search.addEventListener('input', render);
  reply.addEventListener('input', () => { drafts.set(selectedId, reply.value); feedback.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault(); if (!form.reportValidity()) return;
    try { store.reply(selectedId, reply.value); drafts.delete(selectedId); reply.value = ''; feedback.textContent = 'Reply added to this chat preview.'; render(); }
    catch (error) { feedback.textContent = error.message; }
  });
  find('[data-chat-toggle-closed]').addEventListener('click', () => {
    const thread = store.snapshot().threads.find(item => item.id === selectedId); if (!thread) return;
    try { store.setThreadState(selectedId, thread.state === 'closed' ? 'open' : 'closed'); feedback.textContent = thread.state === 'closed' ? 'Conversation reopened.' : 'Conversation closed. It can be reopened here.'; }
    catch (error) { feedback.textContent = error.message; }
  });
  window.AJOwnerChat = { refresh: render };
  store.subscribe(render); render();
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