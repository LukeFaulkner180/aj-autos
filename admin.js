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
    if (!['dashboard', 'inventory', 'editor', 'backup'].includes(name)) return false;
    if (panel === 'editor' && dirty && !window.confirm('Leave this listing without saving your changes?')) return false;
    if (name === 'editor') openEditor(id);
    panel = name;
    document.body.dataset.ownerPanel = name;
    document.querySelectorAll('[data-admin-panel]').forEach(element => { element.hidden = element.dataset.adminPanel !== name; });
    document.querySelectorAll('.admin-sidebar [data-admin-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.adminView === name)));
    document.querySelector('.admin-main').scrollIntoView({ behavior: 'auto', block: 'start' });
    const heading = document.querySelector(`[data-admin-panel="${name}"] h1`);
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    return true;
  }
  function updatedLabel(value) {
    const date = new Date(value);
    return value && Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(date) : 'Sample listing';
  }
  function spotlight(car) {
    if (!car) return `<div class="spotlight-empty">${render.icon('car')}<h3>The next car starts here.</h3><p>Add a vehicle or finish a draft to get it onto the forecourt.</p></div>`;
    const name = render.escape(`${car.make} ${car.model}`);
    return `<div class="spotlight-photo">${render.photo(car)}</div><div class="spotlight-topline"><span class="spotlight-tag">IN FOCUS${car.demo ? ' / EXAMPLE VEHICLE' : ''}</span><button type="button" class="spotlight-edit" data-edit-car="${car.id}" aria-label="Edit ${name}">Edit listing</button></div><div class="spotlight-content"><div><div class="spotlight-reference">${render.escape(car.stockRef || 'AJ AUTOS')} / ${statusNames[car.status].toUpperCase()}</div><h3>${name}</h3><p>${render.escape(car.year)} · ${render.escape(car.trim)}</p></div><div class="spotlight-price">${render.money(car.price)}<small>${car.demo ? 'Sample asking price' : 'Asking price'}</small></div></div>`;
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
