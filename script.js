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
