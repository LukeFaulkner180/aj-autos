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
