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
  const statusNames = { available: 'Available', reserved: 'Reserved', draft: 'Draft', sold: 'Sold', archived: 'Archived' };
  const statusOutput = document.querySelector('[data-owner-form-status]');

  function setStatus(message, error = false) {
    statusOutput.textContent = message;
    statusOutput.classList.toggle('is-error', error);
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
    const data = values();
    const draft = { ...data, id: editingId || 'new-vehicle', make: data.make || 'Your make', model: data.model || 'Your model', price: Number(data.price) || 0, year: data.year || 'Year', mileage: Number(data.mileage) || 0 };
    document.querySelector('[data-owner-preview]').innerHTML = render.card(draft);
    document.querySelectorAll('[data-owner-preview] a').forEach(link => { link.removeAttribute('href'); link.setAttribute('tabindex', '-1'); });
    document.querySelectorAll('[data-owner-preview] button').forEach(button => { button.disabled = true; });
  }
  function showPhotos() {
    document.querySelector('[data-owner-photos]').innerHTML = photos.map((src, index) => `<div class="owner-photo"><img src="${render.escape(src)}" alt="Vehicle photo ${index + 1}" width="180" height="135"><span>${index === 0 ? 'Cover image' : `Photo ${index + 1}`}</span><div>${index > 0 ? `<button type="button" data-photo-cover="${index}">Make cover</button>` : ''}<button type="button" data-photo-remove="${index}">Remove</button></div></div>`).join('');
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
        else if (typeof value !== 'object') control.value = value;
      }
    }
    input('year').max = String(new Date().getFullYear() + 1);
    document.querySelector('[data-editor-title]').textContent = car ? `Edit ${car.make} ${car.model}.` : 'Add a vehicle.';
    document.querySelector('[data-photo-status]').textContent = '';
    setStatus('');
    dirty = false;
    showPhotos();
  }
  function showPanel(name, id = null) {
    if (panel === 'editor' && dirty && !window.confirm('Leave this listing without saving your changes?')) return;
    if (name === 'editor') openEditor(id);
    panel = name;
    document.querySelectorAll('[data-admin-panel]').forEach(element => { element.hidden = element.dataset.adminPanel !== name; });
    document.querySelectorAll('.admin-sidebar [data-admin-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.adminView === name)));
    document.querySelector('.admin-section').scrollIntoView({ behavior: 'auto', block: 'start' });
  }
  function rows(cars) {
    if (!cars.length) return '<div class="admin-empty"><h3>No matching vehicles.</h3><p>Add a listing or try another search.</p></div>';
    return `<div class="owner-table-wrap"><table class="owner-table"><thead><tr><th scope="col">Vehicle</th><th scope="col">Price</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead><tbody>${cars.map(car => `<tr><td><div class="owner-row-car"><div class="owner-thumb">${render.photo(car)}</div><div><strong>${render.escape(car.make)} ${render.escape(car.model)}</strong><span>${car.year} · ${render.number(car.mileage)} miles</span>${car.demo ? '<small>Demonstration listing</small>' : ''}</div></div></td><td class="owner-price">${render.money(car.price)}</td><td><span class="status-label status-${car.status}">${statusNames[car.status]}</span></td><td><div class="owner-row-actions"><button type="button" data-edit-car="${car.id}">Edit</button><a href="${render.url(car)}&preview=1" target="_blank" rel="noopener">Preview</a>${car.status === 'archived' ? `<button type="button" data-state-car="${car.id}" data-next-state="draft">Restore as draft</button>` : `<button type="button" data-state-car="${car.id}" data-next-state="${car.status === 'sold' ? 'available' : 'sold'}">${car.status === 'sold' ? 'Relist' : 'Mark sold'}</button><button type="button" data-state-car="${car.id}" data-next-state="archived">Archive</button>`}</div></td></tr>`).join('')}</tbody></table></div>`;
  }
  function renderInventory() {
    const state = store.snapshot();
    const warning = document.querySelector('[data-storage-warning]');
    warning.textContent = state.problem || (location.protocol === 'file:' ? 'For a consistent inventory across the owner area and showroom, use npm run dev or VS Code Live Server. Keep opening the site at the same localhost address.' : '');
    warning.hidden = !warning.textContent;
    form.querySelector('[type="submit"]').disabled = Boolean(state.problem);
    const query = document.querySelector('#admin-search').value.trim().toLowerCase();
    const status = document.querySelector('#admin-status').value;
    const sorted = [...state.cars].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    const filtered = sorted.filter(car => (!status || car.status === status) && `${car.make} ${car.model} ${car.trim} ${car.description}`.toLowerCase().includes(query));
    document.querySelector('[data-owner-inventory]').innerHTML = rows(filtered);
    document.querySelector('[data-inventory-count]').textContent = `${filtered.length} ${filtered.length === 1 ? 'vehicle' : 'vehicles'}`;
    document.querySelector('[data-recent-inventory]').innerHTML = rows(sorted.slice(0, 4));
    const statistics = {
      total: state.cars.filter(car => car.status !== 'archived').length,
      available: state.cars.filter(car => ['available', 'reserved'].includes(car.status)).length,
      draft: state.cars.filter(car => car.status === 'draft').length,
      sold: state.cars.filter(car => car.status === 'sold').length
    };
    document.querySelectorAll('[data-stat]').forEach(element => { element.textContent = statistics[element.dataset.stat]; });
  }
  document.querySelectorAll('[data-admin-view]').forEach(button => button.addEventListener('click', () => showPanel(button.dataset.adminView)));
  document.querySelector('#admin-search').addEventListener('input', renderInventory);
  document.querySelector('#admin-status').addEventListener('change', renderInventory);
  document.addEventListener('click', event => {
    const edit = event.target.closest('[data-edit-car]');
    if (edit) showPanel('editor', edit.dataset.editCar);
    const stateButton = event.target.closest('[data-state-car]');
    if (stateButton) {
      try { store.changeStatus(stateButton.dataset.stateCar, stateButton.dataset.nextState, store.snapshot().revision); }
      catch (error) { const warning = document.querySelector('[data-storage-warning]'); warning.hidden = false; warning.textContent = error.message; }
    }
    const remove = event.target.closest('[data-photo-remove]');
    const cover = event.target.closest('[data-photo-cover]');
    if (remove) { photos.splice(Number(remove.dataset.photoRemove), 1); dirty = true; showPhotos(); }
    if (cover) { photos.unshift(photos.splice(Number(cover.dataset.photoCover), 1)[0]); dirty = true; showPhotos(); }
  });
  form.addEventListener('input', () => { dirty = true; setStatus(''); preview(); });
  form.addEventListener('change', () => { dirty = true; preview(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (processingPhotos) { setStatus('Please wait for your photos to finish processing.', true); return; }
    if (!form.reportValidity()) return;
    try {
      const car = store.upsert(values(), expectedRevision);
      editingId = car.id;
      expectedRevision = store.snapshot().revision;
      dirty = false;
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
  chooser.addEventListener('change', async () => {
    const token = session;
    const files = [...chooser.files];
    const output = document.querySelector('[data-photo-status]');
    if (!files.length) return;
    if (files.length + photos.length > 6) { output.textContent = 'Use up to six photos per car.'; chooser.value = ''; return; }
    processingPhotos = true; chooser.disabled = true; output.textContent = 'Preparing your photos…';
    try {
      const prepared = await Promise.all(files.map(preparePhoto));
      if (token !== session) return;
      photos.push(...prepared); dirty = true;
      output.textContent = `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'} ready. Save the vehicle to keep them.`;
      showPhotos();
    } catch (error) { if (token === session) output.textContent = error.message; }
    finally { processingPhotos = false; chooser.disabled = false; chooser.value = ''; }
  });
  document.querySelector('[data-export-stock]').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([store.exportJSON()], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = `aj-autos-inventory-${new Date().toISOString().slice(0, 10)}.json`;
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.querySelector('#owner-import').addEventListener('change', async event => {
    const file = event.target.files[0];
    const output = document.querySelector('[data-import-status]');
    if (!file) return;
    const revision = store.snapshot().revision;
    try {
      if (file.size > 4000000) throw new Error('Choose a backup under 4 MB.');
      store.importJSON(await file.text(), revision);
      output.textContent = 'Backup imported. Your inventory has been updated in this browser.';
    } catch (error) { output.textContent = error.message; }
    finally { event.target.value = ''; }
  });
  window.addEventListener('beforeunload', event => { if (dirty) { event.preventDefault(); event.returnValue = ''; } });
  store.subscribe(renderInventory);
  renderInventory();
})();
