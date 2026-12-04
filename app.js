(() => {
  'use strict';

  const STORAGE_KEY = 'reloop-demo-data-v1';
  const SESSION_KEY = 'reloop-demo-session-v1';
  const demoAccounts = {
    user: { email: 'alex@reloop.demo', password: 'demo123', name: 'Alex Morgan', role: 'user' },
    admin: { email: 'sam@reloop.demo', password: 'demo123', name: 'Sam Rivera', role: 'admin' }
  };
  const initialData = {
    items: [
      { id: 'RL-24081', name: 'Samsung Galaxy S21', category: 'Mobile phones', quantity: 1, condition: 'Working', location: 'Indiranagar', collection: 'Pickup', status: 'Pickup requested', createdAt: '2026-10-28T10:30:00.000Z', owner: 'alex@reloop.demo', history: [{ status: 'Registered', time: '2026-10-28T10:30:00.000Z' }, { status: 'Pickup requested', time: '2026-10-28T10:45:00.000Z' }] },
      { id: 'RL-24076', name: 'Dell Inspiron 14', category: 'Laptops', quantity: 1, condition: 'Needs repair', location: 'Koramangala', collection: 'Drop-off', status: 'Collected', createdAt: '2026-10-24T08:15:00.000Z', owner: 'alex@reloop.demo', history: [{ status: 'Registered', time: '2026-10-24T08:15:00.000Z' }, { status: 'Collected', time: '2026-10-26T12:15:00.000Z' }] },
      { id: 'RL-24054', name: 'USB-C chargers', category: 'Accessories', quantity: 3, condition: 'Working', location: 'Jayanagar', collection: 'Drop-off', status: 'Handed over', createdAt: '2026-10-19T13:40:00.000Z', owner: 'alex@reloop.demo', history: [{ status: 'Registered', time: '2026-10-19T13:40:00.000Z' }, { status: 'Handed over', time: '2026-10-21T11:00:00.000Z' }] },
      { id: 'RL-24039', name: 'HP keyboard & mouse', category: 'Accessories', quantity: 2, condition: 'Not working', location: 'Malleshwaram', collection: 'Pickup', status: 'Received', createdAt: '2026-10-16T09:10:00.000Z', owner: 'other@reloop.demo', history: [{ status: 'Registered', time: '2026-10-16T09:10:00.000Z' }, { status: 'Received', time: '2026-10-18T10:00:00.000Z' }] }
    ],
    events: [
      { text: 'Pickup requested for Samsung Galaxy S21', time: '2026-10-28T10:30:00.000Z' },
      { text: 'Dell Inspiron 14 marked as collected', time: '2026-10-26T12:15:00.000Z' },
      { text: '3 USB-C chargers handed over at GreenLoop Hub', time: '2026-10-21T11:00:00.000Z' }
    ],
    centres: [
      { name: 'GreenLoop Community Hub', area: 'Indiranagar', address: '12th Main Road, near Metro Station', hours: 'Mon–Sat, 9 AM–6 PM', accepts: 'Phones, laptops, accessories' },
      { name: 'Circular City Collection Point', area: 'Koramangala', address: '80 Feet Road, 4th Block', hours: 'Mon–Fri, 10 AM–5 PM', accepts: 'Small electronics, cables' },
      { name: 'ReNew Drop-off Desk', area: 'Jayanagar', address: '3rd Block, Shopping Complex', hours: 'Tue–Sun, 10 AM–7 PM', accepts: 'Phones, batteries, tablets' },
      { name: 'Campus E-cycle Drive', area: 'Malleshwaram', address: 'Community Hall, 15th Cross', hours: 'Saturday, 10 AM–4 PM', accepts: 'All small e-waste' }
    ]
  };
  const statuses = ['Registered', 'Pickup requested', 'Collected', 'Received', 'In transit', 'Handed over', 'Cancelled'];
  const helpTopics = {
    'register-item': {
      title: 'Register an electronic item',
      description: 'Choose Register an item in the sidebar, complete the item name, category, quantity, condition, location and collection preference, then select Register item. The app saves a demo record in this browser; it does not book a real collection.'
    },
    'request-collection': {
      title: 'Request an e-waste collection',
      description: 'When registering an item, choose Pickup as your collection preference to record a pickup request, or choose Drop-off. This prototype records your preference only; it does not schedule a real pickup or contact a collection partner.'
    },
    'track-items': {
      title: 'Track registered items',
      description: 'Open My items in the sidebar and select QR & history beside an item. The tracking window shows its item ID, QR code and recorded status timeline.'
    },
    'collection-statuses': {
      title: 'Understand item collection statuses',
      description: 'Registered means the item was added; Pickup requested records a pickup preference; Collected, Received, In transit and Handed over are subsequent workflow updates; Cancelled marks a cancelled record. These are demo status records and do not verify a real-world handover.'
    },
    'collection-options': {
      title: 'View collection options',
      description: 'Choose Collection options in the sidebar to browse the example locations, opening hours and accepted item types. The locations are illustrative; confirm details with an authorized local collection partner before travelling.'
    },
    'contact-support': {
      title: 'Contact support',
      description: 'Support contact information is not configured yet. No support email address or phone number is available in this app.'
    }
  };
  const navItems = {
    user: [
      { id: 'overview', label: 'Overview', icon: '⌂' },
      { id: 'my-items', label: 'My items', icon: '▣' },
      { id: 'register', label: 'Register an item', icon: '+' },
      { id: 'collections', label: 'Collection options', icon: '⌖' }
    ],
    admin: [
      { id: 'overview', label: 'Overview', icon: '⌂' },
      { id: 'requests', label: 'Collection requests', icon: '▣' },
      { id: 'inventory', label: 'All items', icon: '◫' },
      { id: 'centres', label: 'Collection centres', icon: '⌖' },
      { id: 'reports', label: 'Reports', icon: '▤' }
    ]
  };

  const elements = {
    landingPage: document.querySelector('#landing-page'),
    loginScreen: document.querySelector('#login-screen'),
    appScreen: document.querySelector('#app-screen'),
    loginForm: document.querySelector('#login-form'),
    email: document.querySelector('#email'),
    password: document.querySelector('#password'),
    credentials: document.querySelector('#demo-credentials'),
    nav: document.querySelector('#main-nav'),
    page: document.querySelector('#page-content'),
    toast: document.querySelector('#toast')
  };

  let selectedRole = 'user';
  let currentUser = null;
  let activePage = 'overview';
  let toastTimer;
  let data = loadData();
  const landingMenuToggle = document.querySelector('.landing-menu-toggle');
  const landingNav = document.querySelector('#landing-nav');
  const helpDialog = document.querySelector('#help-dialog');
  const helpTopicTitle = document.querySelector('#help-topic-title');
  const helpTopicDescription = document.querySelector('#help-topic-description');

  function closeLandingMenu() {
    landingNav.classList.remove('is-open');
    landingMenuToggle.setAttribute('aria-expanded', 'false');
    landingMenuToggle.setAttribute('aria-label', 'Open navigation');
  }

  function showLanding() {
    elements.landingPage.hidden = false;
    elements.loginScreen.hidden = true;
    closeLandingMenu();
    if (location.hash !== '#home') history.replaceState(null, '', `${location.pathname}${location.search}#home`);
  }

  function showLogin() {
    elements.landingPage.hidden = true;
    elements.loginScreen.hidden = false;
    closeLandingMenu();
    if (location.hash !== '#login') history.pushState(null, '', `${location.pathname}${location.search}#login`);
    elements.email.focus({ preventScroll: true });
  }

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return structuredClone(initialData);
      const parsed = JSON.parse(saved);
      if (!parsed || !Array.isArray(parsed.items) || !Array.isArray(parsed.events) || !Array.isArray(parsed.centres)) {
        throw new Error('Saved demo data has an unexpected format.');
      }
      parsed.items.forEach((item) => {
        if (!Array.isArray(item.history)) item.history = [{ status: item.status, time: item.createdAt }];
      });
      return parsed;
    } catch (error) {
      console.error('Could not load ReLoop demo data.', error);
      return structuredClone(initialData);
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Could not save ReLoop demo data.', error);
      showToast('Could not save changes in this browser.', true);
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function formatDate(value, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Unknown date' : new Intl.DateTimeFormat('en', options).format(date);
  }

  function showToast(message, isError = false) {
    clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.toggle('error', isError);
    elements.toast.classList.add('visible');
    toastTimer = setTimeout(() => elements.toast.classList.remove('visible'), 3000);
  }

  function getVisibleItems() {
    return currentUser.role === 'admin'
      ? data.items
      : data.items.filter((item) => item.owner === currentUser.email);
  }

  function statusClass(status) {
    return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
  }

  function statusBadge(status) {
    return `<span class="status-pill ${statusClass(status)}">${escapeHtml(status)}</span>`;
  }

  function itemTable(items, admin = false) {
    if (!items.length) return '<div class="empty-state"><strong>No items yet</strong>Register an item to see its tracking details here.</div>';
    return `<div class="table-wrap"><table class="data-table">
      <thead><tr><th>Item / ID</th><th>Collection</th><th>Date added</th><th>Status</th>${admin ? '<th>Owner</th>' : ''}<th>Tracking</th></tr></thead>
      <tbody>${items.map((item) => `<tr>
        <td><div class="item-cell"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.id)} · ${escapeHtml(item.quantity)} item${item.quantity === 1 ? '' : 's'}</span></div></td>
        <td>${escapeHtml(item.collection)}</td><td>${formatDate(item.createdAt)}</td><td>${statusBadge(item.status)}</td>
        ${admin ? `<td>${escapeHtml(item.owner)}</td>` : ''}<td><button class="text-button track-item" type="button" data-item-id="${escapeHtml(item.id)}">QR & history ↗</button></td>
      </tr>`).join('')}</tbody></table></div>`;
  }

  function activityList(events) {
    if (!events.length) return '<div class="empty-state">Your recent updates will appear here.</div>';
    return `<div class="activity-list">${events.slice(0, 5).map((event) => `<div class="activity-item">
      <span class="activity-dot" aria-hidden="true">↗</span><div class="activity-copy">
      <strong>${escapeHtml(event.text)}</strong><span>${formatDate(event.time, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span>
      </div></div>`).join('')}</div>`;
  }

  function pageHeader(kicker, title, description, action = '') {
    return `<div class="page-heading"><div><div class="heading-kicker">${escapeHtml(kicker)}</div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div>${action}</div>`;
  }

  function statCard(label, value, note, icon) {
    return `<article class="stat-card"><div class="stat-top"><span>${escapeHtml(label)}</span><span class="stat-icon" aria-hidden="true">${icon}</span></div><div class="stat-value">${escapeHtml(value)}</div><div class="stat-foot">${escapeHtml(note)}</div></article>`;
  }

  function renderStats(isAdmin) {
    const items = getVisibleItems();
    const pending = items.filter((item) => ['Registered', 'Pickup requested'].includes(item.status)).length;
    const handedOver = items.filter((item) => item.status === 'Handed over').length;
    const devices = items.reduce((total, item) => total + Number(item.quantity || 0), 0);
    const cards = isAdmin
      ? [['Items registered', devices, 'Across all demo accounts', '▣'], ['Open requests', pending, 'Awaiting collection update', '◷'], ['Handed over', handedOver, 'Recorded in this demo', '↗'], ['Collection options', data.centres.length, 'Example locations', '⌖']]
      : [['Items registered', devices, 'Devices in your account', '▣'], ['Awaiting collection', pending, 'Registered or pickup requested', '◷'], ['Handed over', handedOver, 'Recorded in your history', '↗'], ['Collection options', data.centres.length, 'Example locations', '⌖']];
    return `<div class="stats-grid">${cards.map(([label, value, note, icon]) => statCard(label, value, note, icon)).join('')}</div>`;
  }

  function renderOverview() {
    const isAdmin = currentUser.role === 'admin';
    const items = getVisibleItems().slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const events = isAdmin ? data.events : data.events.filter((event) => {
      const associatedItem = data.items.find((item) => event.text.includes(item.name));
      return !associatedItem || associatedItem.owner === currentUser.email;
    });
    const title = isAdmin ? 'Operations at a glance' : `Welcome back, ${currentUser.name.split(' ')[0]}`;
    const description = isAdmin ? 'Review incoming items and keep collection records moving.' : 'Here’s what’s happening with your registered electronics.';
    const action = isAdmin ? '' : '<button class="button button-primary" type="button" data-page="register">＋ Register an item</button>';
    return `${pageHeader(isAdmin ? 'ADMIN WORKSPACE' : 'YOUR RELOOP JOURNEY', title, description, action)}
      ${renderStats(isAdmin)}
      <div class="content-grid">
        <section class="panel"><div class="panel-header"><div><h2>${isAdmin ? 'Recently registered items' : 'Your recent items'}</h2><p>${isAdmin ? 'Latest activity across the demo workspace' : 'A quick look at your e-waste records'}</p></div><button class="text-button" type="button" data-page="${isAdmin ? 'inventory' : 'my-items'}">View all ↗</button></div>
          ${itemTable(items.slice(0, 4), isAdmin)}</section>
        <section class="panel"><div class="panel-header"><div><h2>Recent activity</h2><p>Latest recorded updates</p></div></div>${activityList(events)}</section>
      </div>
      <p class="inline-note">Demo notice: locations, partner names, and status updates are sample records for this prototype. They do not confirm a real collection or recycling outcome.</p>`;
  }

  function renderRegister() {
    return `${pageHeader('ITEM REGISTRATION', 'Give your old tech a starting point', 'Add the details needed to identify your item and choose a collection option.')}
      <section class="panel form-panel"><form id="item-form">
        <div class="form-grid">
          <div class="form-field"><label for="item-name">Item name</label><input class="field-input" id="item-name" name="name" placeholder="e.g. Samsung Galaxy phone" required maxlength="70"></div>
          <div class="form-field"><label for="item-category">Category</label><select class="field-select" id="item-category" name="category" required><option value="">Choose a category</option><option>Mobile phones</option><option>Laptops</option><option>Tablets</option><option>Accessories</option><option>Small appliances</option><option>Other electronics</option></select></div>
          <div class="form-field"><label for="item-quantity">Quantity</label><input class="field-input" id="item-quantity" name="quantity" type="number" min="1" max="99" value="1" required></div>
          <div class="form-field"><label for="item-condition">Condition</label><select class="field-select" id="item-condition" name="condition" required><option value="">Choose condition</option><option>Working</option><option>Needs repair</option><option>Not working</option><option>Unknown</option></select></div>
          <div class="form-field"><label for="item-location">Area / location</label><input class="field-input" id="item-location" name="location" placeholder="e.g. Indiranagar, Bengaluru" required maxlength="80"></div>
          <div class="form-field"><label for="collection-method">Collection preference</label><select class="field-select" id="collection-method" name="collection" required><option value="">Choose an option</option><option>Pickup</option><option>Drop-off</option></select></div>
          <div class="form-field full-width"><span class="field-help">Your item gets a demo tracking ID and timestamped status history. This does not create a real pickup booking.</span></div>
        </div>
        <div class="form-actions"><button class="button button-secondary" type="reset">Clear form</button><button class="button button-primary" type="submit">Register item <span aria-hidden="true">↗</span></button></div>
      </form></section>`;
  }

  function renderMyItems(admin = false) {
    const items = getVisibleItems().slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const action = admin ? '' : '<button class="button button-primary" type="button" data-page="register">＋ Register an item</button>';
    return `${pageHeader(admin ? 'ITEM RECORDS' : 'YOUR ITEMS', admin ? 'All registered items' : 'Your registered items', admin ? 'Browse items submitted by demo users.' : 'Follow each item’s recorded collection and handover status.', action)}
      <section class="panel"><div class="panel-header"><div><h2>${items.length} item record${items.length === 1 ? '' : 's'}</h2><p>Tracking IDs and statuses shown here are sample records.</p></div></div>${itemTable(items, admin)}</section>`;
  }

  function collectionCards() {
    return data.centres.map((centre) => `<article class="collection-card">
      <div class="collection-icon" aria-hidden="true">⌖</div><h3>${escapeHtml(centre.name)}</h3>
      <p>${escapeHtml(centre.address)}</p>
      <div class="collection-meta"><span>${escapeHtml(centre.area)}</span><strong>Example location</strong></div>
      <div class="collection-meta"><span>${escapeHtml(centre.hours)}</span><span>${escapeHtml(centre.accepts)}</span></div>
    </article>`).join('');
  }

  function renderCollections() {
    return `${pageHeader('FIND A COLLECTION OPTION', 'Collection options', 'Browse sample collection locations and check example opening hours.')}
      <div class="collection-grid">${collectionCards()}</div>
      <p class="inline-note">These collection points are illustrative demo data. Check directly with an authorized local collection partner before travelling or handing over any device.</p>`;
  }

  function renderRequests() {
    const items = getVisibleItems().slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const rows = items.length ? items.map((item) => `<tr>
      <td><div class="item-cell"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.id)} · ${escapeHtml(item.quantity)} item${item.quantity === 1 ? '' : 's'}</span></div></td>
      <td>${escapeHtml(item.owner)}</td><td>${escapeHtml(item.collection)}</td><td>${escapeHtml(item.location)}</td>
      <td><select class="admin-status-select" data-status-id="${escapeHtml(item.id)}" aria-label="Update status for ${escapeHtml(item.name)}">${statuses.map((status) => `<option${status === item.status ? ' selected' : ''}>${escapeHtml(status)}</option>`).join('')}</select></td>
    </tr>`).join('') : '<tr><td colspan="5"><div class="empty-state">No collection requests yet.</div></td></tr>';
    return `${pageHeader('ADMIN WORKSPACE', 'Collection requests', 'Review sample submissions and update their recorded status.')}
      <section class="panel"><div class="panel-header"><div><h2>Request queue</h2><p>Status changes are saved in this browser only.</p></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Item / ID</th><th>Submitted by</th><th>Method</th><th>Area</th><th>Update status</th></tr></thead><tbody>${rows}</tbody></table></div></section>
      <p class="inline-note">Changing a demo status is only a record update. It does not notify a collection partner or confirm that a handover took place.</p>`;
  }

  function renderCentres() {
    const rows = data.centres.map((centre, index) => `<tr><td>${escapeHtml(centre.name)}</td><td>${escapeHtml(centre.area)}</td><td>${escapeHtml(centre.hours)}</td><td>${escapeHtml(centre.accepts)}</td><td><button class="table-action delete-centre" type="button" data-centre-index="${index}" aria-label="Remove ${escapeHtml(centre.name)}">Remove</button></td></tr>`).join('');
    return `${pageHeader('ADMIN WORKSPACE', 'Collection centres', 'Manage the sample locations shown in the user collection directory.')}
      <section class="panel form-panel"><form id="centre-form"><div class="form-grid">
        <div class="form-field"><label for="centre-name">Centre name</label><input class="field-input" id="centre-name" name="name" required maxlength="70"></div>
        <div class="form-field"><label for="centre-area">Area</label><input class="field-input" id="centre-area" name="area" required maxlength="50"></div>
        <div class="form-field"><label for="centre-address">Address</label><input class="field-input" id="centre-address" name="address" required maxlength="100"></div>
        <div class="form-field"><label for="centre-hours">Opening hours</label><input class="field-input" id="centre-hours" name="hours" placeholder="e.g. Mon–Sat, 9 AM–6 PM" required maxlength="60"></div>
        <div class="form-field full-width"><label for="centre-accepts">Accepted items</label><input class="field-input" id="centre-accepts" name="accepts" placeholder="e.g. Phones, laptops, accessories" required maxlength="100"></div>
      </div><div class="form-actions"><button class="button button-primary" type="submit">＋ Add example centre</button></div></form></section>
      <section class="panel" style="margin-top:15px"><div class="panel-header"><div><h2>Example locations</h2><p>Changes are visible in this browser’s demo directory.</p></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Centre</th><th>Area</th><th>Hours</th><th>Accepts</th><th>Action</th></tr></thead><tbody>${rows || '<tr><td colspan="5"><div class="empty-state">No example centres added yet.</div></td></tr>'}</tbody></table></div></section>
      <p class="inline-note">Locations are demo entries only. Verify authorization and opening hours with the relevant organization before relying on them.</p>`;
  }

  function renderReports() {
    const items = data.items;
    const totals = new Map();
    statuses.forEach((status) => totals.set(status, items.filter((item) => item.status === status).length));
    const denominator = Math.max(items.length, 1);
    return `${pageHeader('ADMIN WORKSPACE', 'Summary reports', 'A snapshot of item records in this local demo.')}
      ${renderStats(true)}
      <section class="panel"><div class="panel-header"><div><h2>Items by recorded status</h2><p>${items.length} item records across all demo accounts</p></div></div>
      <div class="report-bar-list">${statuses.filter((status) => totals.get(status) > 0).map((status) => `<div class="report-row"><div class="report-label"><span>${escapeHtml(status)}</span><strong>${totals.get(status)}</strong></div><div class="report-track"><div class="report-fill" style="width:${Math.round(totals.get(status) / denominator * 100)}%"></div></div></div>`).join('') || '<div class="empty-state">Register an item to see status totals.</div>'}</div></section>
      <p class="inline-note">This report reflects only browser-stored demo data. It is not evidence of verified collection or recycling activity.</p>`;
  }

  function renderPage() {
    const isAdmin = currentUser.role === 'admin';
    const pages = isAdmin
      ? { overview: renderOverview, requests: renderRequests, inventory: () => renderMyItems(true), centres: renderCentres, reports: renderReports }
      : { overview: renderOverview, 'my-items': () => renderMyItems(false), register: renderRegister, collections: renderCollections };
    const nav = navItems[currentUser.role];
    if (!pages[activePage]) activePage = 'overview';
    elements.nav.innerHTML = nav.map((item) => {
      const count = item.id === 'requests' ? getVisibleItems().filter((entry) => ['Registered', 'Pickup requested'].includes(entry.status)).length : 0;
      return `<button class="nav-link${item.id === activePage ? ' active' : ''}" type="button" data-page="${item.id}" aria-current="${item.id === activePage ? 'page' : 'false'}"><span class="nav-icon" aria-hidden="true">${item.icon}</span>${escapeHtml(item.label)}${count ? `<span class="nav-count">${count}</span>` : ''}</button>`;
    }).join('');
    elements.page.innerHTML = pages[activePage]();
    const label = nav.find((item) => item.id === activePage)?.label || 'Overview';
    document.querySelector('#current-section').textContent = label;
    elements.page.focus({ preventScroll: true });
  }

  function openTrackingDialog(item) {
    const qrContainer = document.querySelector('#item-qr');
    const downloadButton = document.querySelector('#download-qr');
    document.querySelector('#history-title').textContent = `${item.name} · ${item.id}`;
    document.querySelector('#item-qr-id').textContent = item.id;
    document.querySelector('#history-content').innerHTML = (item.history || []).slice().reverse().map((entry) => `<div class="history-entry">
      <span class="history-entry-dot" aria-hidden="true"></span><div><strong>${escapeHtml(entry.status)}</strong><time datetime="${escapeHtml(entry.time)}">${formatDate(entry.time, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })}</time></div>
    </div>`).join('');
    qrContainer.replaceChildren();
    qrContainer.setAttribute('aria-label', `QR code for item ${item.id}`);
    downloadButton.disabled = true;
    downloadButton.removeAttribute('data-qr-ready');
    if (typeof QRCode === 'undefined') {
      qrContainer.textContent = 'QR generator unavailable';
      showToast('QR generator did not load. Check your connection and reload.', true);
    } else {
      try {
        new QRCode(qrContainer, {
          text: `ReLoop item ID: ${item.id}`,
          width: 128,
          height: 128,
          colorDark: '#1d2925',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.M
        });
        downloadButton.dataset.qrReady = 'true';
        downloadButton.disabled = false;
      } catch (error) {
        console.error('Could not generate the item QR code.', error);
        qrContainer.textContent = 'QR code could not be generated';
        showToast('Could not generate the QR code for this item.', true);
      }
    }
    document.querySelector('#history-dialog').showModal();
  }

  function openApp(user) {
    currentUser = user;
    activePage = 'overview';
    elements.landingPage.hidden = true;
    elements.loginScreen.hidden = true;
    elements.appScreen.hidden = false;
    document.querySelector('#account-name').textContent = user.name;
    document.querySelector('#account-role').textContent = user.role === 'admin' ? 'Administrator' : 'Personal account';
    document.querySelector('#account-avatar').textContent = user.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
    document.querySelector('#today-date').textContent = formatDate(new Date(), { weekday: 'short', month: 'short', day: 'numeric' });
    renderPage();
  }

  landingMenuToggle.addEventListener('click', () => {
    const isOpen = landingMenuToggle.getAttribute('aria-expanded') === 'true';
    landingMenuToggle.setAttribute('aria-expanded', String(!isOpen));
    landingMenuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    landingNav.classList.toggle('is-open', !isOpen);
  });

  elements.landingPage.addEventListener('click', (event) => {
    const loginLink = event.target.closest('a[href="#login"]');
    if (loginLink) {
      event.preventDefault();
      showLogin();
      return;
    }
    if (event.target.closest('.landing-nav a')) closeLandingMenu();
  });

  document.querySelectorAll('[data-home]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showLanding();
    });
  });

  window.addEventListener('hashchange', () => {
    if (!elements.appScreen.hidden) return;
    if (location.hash === '#login') {
      elements.landingPage.hidden = true;
      elements.loginScreen.hidden = false;
      closeLandingMenu();
    } else if (elements.loginScreen.hidden) {
      elements.landingPage.hidden = false;
    }
  });

  if (location.hash === '#login') {
    elements.landingPage.hidden = true;
    elements.loginScreen.hidden = false;
  }

  document.querySelectorAll('.role-option').forEach((button) => {
    button.addEventListener('click', () => {
      selectedRole = button.dataset.role;
      document.querySelectorAll('.role-option').forEach((option) => {
        const selected = option === button;
        option.classList.toggle('active', selected);
        option.setAttribute('aria-selected', String(selected));
      });
      const account = demoAccounts[selectedRole];
      elements.email.value = account.email;
      elements.password.value = account.password;
      elements.credentials.textContent = `${account.email} · ${account.password}`;
    });
  });

  elements.loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const account = demoAccounts[selectedRole];
    if (elements.email.value.trim().toLowerCase() !== account.email || elements.password.value !== account.password) {
      showToast('That demo account does not match the selected role.', true);
      return;
    }
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email: account.email, role: account.role }));
    } catch (error) {
      console.error('Could not save the demo session.', error);
      showToast('Could not start a session in this browser.', true);
      return;
    }
    openApp(account);
  });

  document.querySelector('#toggle-password').addEventListener('click', (event) => {
    const isHidden = elements.password.type === 'password';
    elements.password.type = isHidden ? 'text' : 'password';
    event.currentTarget.textContent = isHidden ? 'Hide' : 'Show';
    event.currentTarget.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
  });

  elements.nav.addEventListener('click', (event) => {
    const button = event.target.closest('[data-page]');
    if (button) {
      activePage = button.dataset.page;
      renderPage();
    }
  });

  document.querySelector('#help-card').addEventListener('click', () => helpDialog.showModal());
  document.querySelector('#close-help').addEventListener('click', () => helpDialog.close());
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && helpDialog.open) {
      event.preventDefault();
      helpDialog.close();
    }
  });
  document.querySelector('.help-topic-list').addEventListener('click', (event) => {
    const button = event.target.closest('[data-help-topic]');
    if (!button) return;
    const topic = helpTopics[button.dataset.helpTopic];
    if (!topic) {
      console.error(`Unknown ReLoop help topic: ${button.dataset.helpTopic}`);
      return;
    }
    document.querySelectorAll('.help-topic').forEach((topicButton) => {
      topicButton.setAttribute('aria-pressed', String(topicButton === button));
    });
    helpTopicTitle.textContent = topic.title;
    helpTopicDescription.textContent = topic.description;
  });

  elements.page.addEventListener('click', (event) => {
    const pageButton = event.target.closest('[data-page]');
    if (pageButton) {
      activePage = pageButton.dataset.page;
      renderPage();
      return;
    }
    const trackButton = event.target.closest('.track-item');
    if (trackButton) {
      const item = data.items.find((entry) => entry.id === trackButton.dataset.itemId);
      if (!item) {
        showToast('Tracking record not found.', true);
        return;
      }
      openTrackingDialog(item);
      return;
    }
    const removeButton = event.target.closest('.delete-centre');
    if (removeButton && currentUser.role === 'admin') {
      data.centres.splice(Number(removeButton.dataset.centreIndex), 1);
      saveData();
      renderPage();
      showToast('Example collection location removed.');
    }
  });

  elements.page.addEventListener('submit', (event) => {
    if (event.target.id === 'item-form') {
      event.preventDefault();
      const formData = new FormData(event.target);
      const quantity = Number(formData.get('quantity'));
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        showToast('Enter a quantity from 1 to 99.', true);
        return;
      }
      const name = String(formData.get('name')).trim();
      const item = {
        id: `RL-${Math.floor(10000 + Math.random() * 90000)}`,
        name,
        category: String(formData.get('category')),
        quantity,
        condition: String(formData.get('condition')),
        location: String(formData.get('location')).trim(),
        collection: String(formData.get('collection')),
        status: formData.get('collection') === 'Pickup' ? 'Pickup requested' : 'Registered',
        createdAt: new Date().toISOString(),
        owner: currentUser.email
      };
      item.history = [{ status: 'Registered', time: item.createdAt }];
      if (item.status !== 'Registered') item.history.push({ status: item.status, time: item.createdAt });
      data.items.unshift(item);
      data.events.unshift({ text: `${item.status} for ${item.name}`, time: item.createdAt });
      saveData();
      showToast(`Item registered with demo ID ${item.id}.`);
      activePage = 'my-items';
      renderPage();
      openTrackingDialog(item);
    }
    if (event.target.id === 'centre-form' && currentUser.role === 'admin') {
      event.preventDefault();
      const formData = new FormData(event.target);
      data.centres.unshift({
        name: String(formData.get('name')).trim(),
        area: String(formData.get('area')).trim(),
        address: String(formData.get('address')).trim(),
        hours: String(formData.get('hours')).trim(),
        accepts: String(formData.get('accepts')).trim()
      });
      saveData();
      renderPage();
      showToast('Example collection location added.');
    }
  });

  elements.page.addEventListener('change', (event) => {
    const select = event.target.closest('[data-status-id]');
    if (!select || currentUser.role !== 'admin') return;
    const item = data.items.find((entry) => entry.id === select.dataset.statusId);
    if (!item || !statuses.includes(select.value)) return;
    item.status = select.value;
    const eventTime = new Date().toISOString();
    item.history.push({ status: item.status, time: eventTime });
    data.events.unshift({ text: `${item.name} marked as ${item.status.toLowerCase()}`, time: eventTime });
    saveData();
    renderPage();
    showToast(`Status updated to ${item.status}.`);
  });

  document.querySelector('#download-qr').addEventListener('click', () => {
    const canvas = document.querySelector('#item-qr canvas');
    if (!canvas || document.querySelector('#download-qr').dataset.qrReady !== 'true') {
      showToast('QR code is not ready to download.', true);
      return;
    }
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${document.querySelector('#item-qr-id').textContent}-qr.png`;
    link.click();
  });

  document.querySelector('#logout-button').addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    currentUser = null;
    elements.appScreen.hidden = true;
    showLanding();
    showToast('You have signed out.');
  });

  document.querySelectorAll('.role-option').forEach((button) => {
    if (button.dataset.role === selectedRole) button.setAttribute('aria-selected', 'true');
  });

  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    const account = session && demoAccounts[session.role];
    if (account && session.email === account.email) openApp(account);
  } catch (error) {
    console.error('Could not restore the demo session.', error);
    sessionStorage.removeItem(SESSION_KEY);
  }
})();
