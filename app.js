(() => {
  'use strict';

  const STORAGE_KEY = 'reloop-demo-data-v2';
  const SESSION_KEY = 'reloop-demo-session-v1';
  const demoAccounts = {
    seller: { email: 'alex@reloop.demo', password: 'demo123', name: 'Alex Morgan', role: 'seller' },
    customer: { email: 'maya@reloop.demo', password: 'demo123', name: 'Maya Chen', role: 'customer' },
    service: { email: 'riya@reloop.demo', password: 'demo123', name: 'Riya Patel', role: 'service' },
    receiver: { email: 'leo@reloop.demo', password: 'demo123', name: 'Leo Fernandes', role: 'receiver' },
    mediator: { email: 'mohan@reloop.demo', password: 'demo123', name: 'Mohan Rao', role: 'mediator' },
    admin: { email: 'sam@reloop.demo', password: 'demo123', name: 'Sam Rivera', role: 'admin' }
  };
  const initialData = {
    notifications: [],
    recyclingCentres: [
      { name: 'GreenMaterials Recovery Centre', area: 'Peenya', address: 'Peenya Industrial Estate', accepts: 'Mixed electronics, batteries and metals', contact: 'Demo recycling desk' },
      { name: 'Circular Metals Facility', area: 'Bommasandra', address: 'Bommasandra Industrial Area', accepts: 'Laptops, phones and circuit boards', contact: 'Demo disposal coordinator' }
    ],
    users: [
      { email: 'alex@reloop.demo', name: 'Alex Morgan', role: 'seller' },
      { email: 'maya@reloop.demo', name: 'Maya Chen', role: 'customer' },
      { email: 'riya@reloop.demo', name: 'Riya Patel', role: 'service' },
      { email: 'leo@reloop.demo', name: 'Leo Fernandes', role: 'receiver' },
      { email: 'mohan@reloop.demo', name: 'Mohan Rao', role: 'mediator' },
      { email: 'sam@reloop.demo', name: 'Sam Rivera', role: 'admin' }
    ],
    items: [
      { id: 'RL-24081', name: 'Samsung Galaxy S21', brand: 'Samsung', model: 'S21', category: 'Mobile phones', quantity: 1, condition: 'Working', location: 'Indiranagar', address: '12th Main Road', collection: 'Pickup', status: 'Collection Requested', createdAt: '2026-10-28T10:30:00.000Z', owner: 'alex@reloop.demo', receiver: 'leo@reloop.demo', serviceCenter: 'riya@reloop.demo', classification: '', dataSecurity: null, inspection: null, repair: null, testing: null, certificate: null, recycling: null, history: [{ status: 'Registered', time: '2026-10-28T10:30:00.000Z', actor: 'alex@reloop.demo', notes: 'Seller registered the item.' }, { status: 'Collection Requested', time: '2026-10-28T10:45:00.000Z', actor: 'alex@reloop.demo', notes: 'Pickup requested.' }] },
      { id: 'RL-24076', name: 'Dell Inspiron 14', brand: 'Dell', model: 'Inspiron 14', category: 'Laptops', quantity: 1, condition: 'Needs repair', location: 'Koramangala', address: '80 Feet Road', collection: 'Drop-off', status: 'Collected', createdAt: '2026-10-24T08:15:00.000Z', owner: 'alex@reloop.demo', receiver: 'leo@reloop.demo', serviceCenter: 'riya@reloop.demo', classification: 'Repairable', dataSecurity: null, inspection: null, repair: null, testing: null, certificate: null, recycling: null, history: [{ status: 'Registered', time: '2026-10-24T08:15:00.000Z', actor: 'alex@reloop.demo', notes: 'Seller registered the item.' }, { status: 'Collected', time: '2026-10-26T12:15:00.000Z', actor: 'leo@reloop.demo', notes: 'Receiver recorded collection.' }] },
      { id: 'RL-24054', name: 'USB-C chargers', brand: 'Anker', model: 'USB-C Pack', category: 'Accessories', quantity: 3, condition: 'Working', location: 'Jayanagar', address: '3rd Block', collection: 'Drop-off', status: 'Listed for Sale', createdAt: '2026-10-19T13:40:00.000Z', owner: 'alex@reloop.demo', receiver: 'leo@reloop.demo', serviceCenter: 'riya@reloop.demo', classification: 'Working', dataSecurity: { status: 'Verified', date: '2026-10-21T10:00:00.000Z', staff: 'Riya Patel', notes: 'Demo data-wipe checklist complete.', evidence: 'Evidence ID DW-24054' }, inspection: { result: 'Working', summary: 'Charging and ports verified.', date: '2026-10-21T11:00:00.000Z' }, repair: null, testing: { result: 'Passed', summary: 'Functionality test passed.', date: '2026-10-22T11:00:00.000Z' }, certificate: { id: 'CERT-24054', date: '2026-10-22T12:00:00.000Z', issuer: 'Riya Patel' }, recycling: null, history: [{ status: 'Registered', time: '2026-10-19T13:40:00.000Z', actor: 'alex@reloop.demo', notes: 'Seller registered the item.' }, { status: 'Certified', time: '2026-10-22T12:00:00.000Z', actor: 'riya@reloop.demo', notes: 'Demo certificate issued after successful checks.' }, { status: 'Listed for Sale', time: '2026-10-23T09:00:00.000Z', actor: 'mohan@reloop.demo', notes: 'Mediator approved the certified item for the marketplace.' }] },
      { id: 'RL-24039', name: 'HP keyboard & mouse', brand: 'HP', model: 'Deskset', category: 'Accessories', quantity: 2, condition: 'Not working', location: 'Malleshwaram', address: 'Community Hall', collection: 'Pickup', status: 'Beyond Repair', createdAt: '2026-10-16T09:10:00.000Z', owner: 'other@reloop.demo', receiver: 'leo@reloop.demo', serviceCenter: 'riya@reloop.demo', classification: 'Beyond Repair', dataSecurity: null, inspection: { result: 'Beyond Repair', summary: 'Not suitable for reuse.', date: '2026-10-18T10:00:00.000Z' }, repair: null, testing: null, certificate: null, recycling: { status: 'Recycling Assigned', progress: 'Assigned to demo recycling centre.' }, history: [{ status: 'Registered', time: '2026-10-16T09:10:00.000Z', actor: 'other@reloop.demo', notes: 'Seller registered the item.' }, { status: 'Beyond Repair', time: '2026-10-18T10:00:00.000Z', actor: 'riya@reloop.demo', notes: 'Classified for recycling.' }] }
    ],
    collectionRequests: [],
    receiverAssignments: [],
    serviceAssignments: [],
    purchaseRequests: [],
    marketplace: [
      { id: 'MKT-24054', itemId: 'RL-24054', name: 'Certified USB-C charging pack', brand: 'Anker', model: 'USB-C Pack', category: 'Accessories', image: '', condition: 'Working', price: 1299, availability: 'Available', status: 'Listed for Sale', repairHistory: 'No repair required', inspectionSummary: 'Ports and charging verified', testingResult: 'Passed', certificateId: 'CERT-24054' }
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
  const statuses = [
    'Registered', 'Collection Requested', 'Receiver Assigned', 'Collection Accepted', 'Collected',
    'Received at Facility', 'Initial Inspection', 'Data Security Pending', 'Data Wiping Verified',
    'Detailed Inspection', 'Under Inspection', 'Working', 'Repairable', 'Beyond Repair', 'Repair In Progress',
    'Testing', 'Testing Passed', 'Testing Failed', 'Certification Pending', 'Certified',
    'Marketplace Approval Pending', 'Listed for Sale', 'Purchase Requested', 'Sold',
    'Recycling Assigned', 'Handed Over for Recycling', 'Recycling in Progress',
    'Recycling Completed', 'Recycled', 'Cancelled'
  ];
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
    seller: [
      { id: 'home', label: 'ReLoop Home', icon: '⌂' },
      { id: 'overview', label: 'Seller overview', icon: '◫' },
      { id: 'my-items', label: 'My items', icon: '▣' },
      { id: 'notifications', label: 'Notifications', icon: '!' },
      { id: 'register', label: 'Register an item', icon: '+' },
      { id: 'collections', label: 'Collection options', icon: '⌖' }
    ],
    customer: [
      { id: 'home', label: 'ReLoop Home', icon: '⌂' },
      { id: 'marketplace', label: 'Refurbished market', icon: '▦' },
      { id: 'purchases', label: 'Purchase requests', icon: '▣' }
    ],
    service: [
      { id: 'home', label: 'ReLoop Home', icon: '⌂' },
      { id: 'assigned', label: 'Assigned devices', icon: '▣' },
      { id: 'inspections', label: 'Inspection records', icon: '✓' }
    ],
    receiver: [
      { id: 'home', label: 'ReLoop Home', icon: '⌂' },
      { id: 'assignments', label: 'Collection tasks', icon: '▣' }
    ],
    mediator: [
      { id: 'home', label: 'ReLoop Home', icon: '⌂' },
      { id: 'requests', label: 'Collection requests', icon: '▣' },
      { id: 'assignments', label: 'Assignments', icon: '⌘' },
      { id: 'lifecycle', label: 'Lifecycle monitor', icon: '↻' },
      { id: 'recycling', label: 'Recycling workflow', icon: '♻' },
      { id: 'marketplace-admin', label: 'Marketplace approval', icon: '✓' },
      { id: 'purchases', label: 'Purchase requests', icon: '▦' }
    ],
    admin: [
      { id: 'home', label: 'ReLoop Home', icon: '⌂' },
      { id: 'overview', label: 'Overview', icon: '⌂' },
      { id: 'requests', label: 'Collection requests', icon: '▣' },
      { id: 'inventory', label: 'All items', icon: '◫' },
      { id: 'centres', label: 'Collection centres', icon: '⌖' },
      { id: 'reports', label: 'Reports', icon: '▤' },
      { id: 'recycling-admin', label: 'Recycling records', icon: '♻' },
      { id: 'users', label: 'User & role management', icon: '♙' }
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

  let selectedRole = 'seller';
  let registrationMode = false;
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
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('reloop-demo-data-v1');
      if (!saved) return structuredClone(initialData);
      const parsed = JSON.parse(saved);
      if (!parsed || !Array.isArray(parsed.items) || !Array.isArray(parsed.events) || !Array.isArray(parsed.centres)) {
        throw new Error('Saved demo data has an unexpected format.');
      }
      parsed.users = Array.isArray(parsed.users) ? parsed.users : structuredClone(initialData.users);
      parsed.collectionRequests = Array.isArray(parsed.collectionRequests) ? parsed.collectionRequests : [];
      parsed.receiverAssignments = Array.isArray(parsed.receiverAssignments) ? parsed.receiverAssignments : [];
      parsed.serviceAssignments = Array.isArray(parsed.serviceAssignments) ? parsed.serviceAssignments : [];
      parsed.purchaseRequests = Array.isArray(parsed.purchaseRequests) ? parsed.purchaseRequests : [];
      parsed.marketplace = Array.isArray(parsed.marketplace) ? parsed.marketplace : structuredClone(initialData.marketplace);
      parsed.notifications = Array.isArray(parsed.notifications) ? parsed.notifications : [];
      parsed.recyclingCentres = Array.isArray(parsed.recyclingCentres) ? parsed.recyclingCentres : structuredClone(initialData.recyclingCentres);
      parsed.items.forEach((item) => {
        if (!Array.isArray(item.history)) item.history = [{ status: item.status, time: item.createdAt, actor: item.owner, notes: 'Existing demo record.' }];
        item.brand = item.brand || '';
        item.model = item.model || '';
        item.address = item.address || '';
        item.receiver = item.receiver || '';
        item.serviceCenter = item.serviceCenter || '';
        item.dataSecurity = item.dataSecurity || null;
        item.inspection = item.inspection || null;
        item.repair = item.repair || null;
        item.testing = item.testing || null;
        item.certificate = item.certificate || null;
        item.recycling = item.recycling || null;
        item.images = Array.isArray(item.images) ? item.images : [];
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
    if (!currentUser) return [];
    if (['admin', 'mediator'].includes(currentUser.role)) return data.items;
    if (currentUser.role === 'seller') return data.items.filter((item) => item.owner === currentUser.email);
    if (currentUser.role === 'receiver') return data.items.filter((item) => item.receiver === currentUser.email);
    if (currentUser.role === 'service') return data.items.filter((item) => item.serviceCenter === currentUser.email);
    return data.items;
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
    const pending = items.filter((item) => ['Registered', 'Collection Requested', 'Receiver Assigned'].includes(item.status)).length;
    const handedOver = items.filter((item) => ['Certified', 'Listed for Sale', 'Sold', 'Recycling Completed'].includes(item.status)).length;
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
          <div class="form-field"><label for="item-brand">Brand</label><input class="field-input" id="item-brand" name="brand" placeholder="e.g. Samsung" required maxlength="50"></div>
          <div class="form-field"><label for="item-model">Model</label><input class="field-input" id="item-model" name="model" placeholder="e.g. Galaxy S21" required maxlength="50"></div>
          <div class="form-field"><label for="item-category">Category</label><select class="field-select" id="item-category" name="category" required><option value="">Choose a category</option><option>Mobile phones</option><option>Laptops</option><option>Tablets</option><option>Accessories</option><option>Small appliances</option><option>Other electronics</option></select></div>
          <div class="form-field"><label for="item-quantity">Quantity</label><input class="field-input" id="item-quantity" name="quantity" type="number" min="1" max="99" value="1" required></div>
          <div class="form-field"><label for="item-condition">Condition</label><select class="field-select" id="item-condition" name="condition" required><option value="">Choose condition</option><option>Working</option><option>Needs repair</option><option>Not working</option><option>Unknown</option></select></div>
          <div class="form-field"><label for="item-location">Area / location</label><input class="field-input" id="item-location" name="location" placeholder="e.g. Indiranagar, Bengaluru" required maxlength="80"></div>
          <div class="form-field"><label for="item-address">Pickup / drop-off address</label><input class="field-input" id="item-address" name="address" placeholder="Street, building or pickup details" required maxlength="120"></div>
          <div class="form-field"><label for="collection-method">Collection preference</label><select class="field-select" id="collection-method" name="collection" required><option value="">Choose an option</option><option>Pickup</option><option>Drop-off</option></select></div>
          <div class="form-field"><label for="item-images">Demo item images</label><input class="field-input" id="item-images" name="images" type="file" accept="image/*" multiple></div>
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
      <td><select class="admin-status-select" data-status-id="${escapeHtml(item.id)}" aria-label="Update status for ${escapeHtml(item.name)}"><option selected>${escapeHtml(item.status)}</option>${allowedNextStatuses(item.status).map((status) => `<option>${escapeHtml(status)}</option>`).join('')}</select></td>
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

  function updateItemStatus(item, status, notes = '') {
    if (!item || item.status === status) return false;
    const time = new Date().toISOString();
    const previousStatus = item.status;
    item.status = status;
    item.history = Array.isArray(item.history) ? item.history : [];
    item.history.push({ status, time, previousStatus, actor: currentUser.email, notes: notes || `Status changed from ${previousStatus} to ${status}.` });
    data.events.unshift({ text: `${item.name}: ${previousStatus} to ${status}`, time });
    saveData();
    return true;
  }

  function addSellerNotification(item, title, message) {
    if (!item || !item.owner) return;
    data.notifications.unshift({
      id: `NTF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sellerEmail: item.owner,
      itemId: item.id,
      title,
      message,
      status: item.status,
      time: new Date().toISOString(),
      read: false
    });
  }

  function allowedNextStatuses(status) {
    const transitions = {
      'Registered': ['Collection Requested', 'Cancelled'],
      'Collection Requested': ['Receiver Assigned', 'Cancelled'],
      'Receiver Assigned': ['Collection Accepted', 'Cancelled'],
      'Collection Accepted': ['Collected', 'Cancelled'],
      'Collected': ['Received at Facility', 'Initial Inspection', 'Cancelled'],
      'Received at Facility': ['Initial Inspection', 'Under Inspection', 'Data Security Pending', 'Cancelled'],
      'Initial Inspection': ['Under Inspection', 'Data Security Pending', 'Detailed Inspection', 'Cancelled'],
      'Under Inspection': ['Detailed Inspection', 'Working', 'Repairable', 'Beyond Repair', 'Cancelled'],
      'Data Security Pending': ['Data Wiping Verified', 'Cancelled'],
      'Data Wiping Verified': ['Detailed Inspection', 'Cancelled'],
      'Detailed Inspection': ['Working', 'Repairable', 'Beyond Repair', 'Cancelled'],
      'Working': ['Testing', 'Certification Pending', 'Cancelled'],
      'Repairable': ['Repair In Progress', 'Testing', 'Cancelled'],
      'Repair In Progress': ['Testing', 'Cancelled'],
      'Testing': ['Testing Passed', 'Testing Failed', 'Cancelled'],
      'Testing Passed': ['Certification Pending', 'Certified', 'Cancelled'],
      'Testing Failed': ['Repair In Progress', 'Testing', 'Cancelled'],
      'Certification Pending': ['Certified', 'Cancelled'],
      'Certified': ['Marketplace Approval Pending', 'Cancelled'],
      'Marketplace Approval Pending': ['Listed for Sale', 'Cancelled'],
      'Listed for Sale': ['Purchase Requested', 'Sold', 'Cancelled'],
      'Purchase Requested': ['Sold', 'Listed for Sale', 'Cancelled'],
      'Beyond Repair': ['Recycling Assigned', 'Cancelled'],
      'Recycling Assigned': ['Handed Over for Recycling', 'Recycling in Progress', 'Recycling Completed', 'Recycled', 'Cancelled'],
      'Handed Over for Recycling': ['Recycling in Progress', 'Recycling Completed', 'Recycled', 'Cancelled'],
      'Recycling in Progress': ['Recycling Completed', 'Recycled', 'Cancelled'],
      'Recycling Completed': ['Recycled', 'Cancelled']
    };
    return transitions[status] || [];
  }

  function renderHome() {
    const roleCards = [
      { role: 'seller', icon: '▣', title: 'Seller', text: 'Register unwanted devices and follow their complete lifecycle.', page: 'register' },
      { role: 'customer', icon: '▦', title: 'Customer', text: 'Browse only certified, approved refurbished products.', page: 'marketplace' },
      { role: 'service', icon: '✓', title: 'Services', text: 'Inspect, repair, test and certify devices for safe reuse.', page: 'assigned' },
      { role: 'receiver', icon: '⌕', title: 'Receiver', text: 'Accept collection tasks and record physical handovers.', page: 'assignments' },
      { role: 'mediator', icon: '⌘', title: 'Mediator', text: 'Coordinate assignments and monitor each device journey.', page: 'lifecycle' },
      { role: 'admin', icon: '▤', title: 'Admin', text: 'Manage users, records, approvals and reports.', page: 'overview' }
    ];
    const allowed = roleCards.filter((card) => card.role === currentUser.role || ['admin', 'mediator'].includes(currentUser.role));
    return `${pageHeader('RELOOP HOME', 'Choose your role workspace', 'Move electronics through a clearer, safer and more traceable reuse or recycling journey.')}
      <div class="module-grid">${allowed.map((card) => `<article class="module-card">
        <span class="module-icon" aria-hidden="true">${card.icon}</span><h2>${card.title}</h2><p>${card.text}</p>
        <button class="text-button" type="button" data-page="${card.page}">Open ${card.title} <span aria-hidden="true">↗</span></button>
      </article>`).join('')}</div>
      <section class="panel home-lifecycle"><div class="panel-header"><div><h2>The ReLoop lifecycle</h2><p>One permanent item ID from registration to resale or recycling</p></div></div>
      <div class="lifecycle-strip"><span>Register</span><span>Collect</span><span>Inspect</span><span>Secure data</span><span>Certify</span><span>Reuse or recycle</span></div></section>
      <p class="inline-note">Frontend demo: sign-in, role permissions, certificates and records are simulated in this browser. They are not production verification or authorization.</p>`;
  }

  function renderMarketplace() {
    const products = data.marketplace.filter((product) => {
      const item = data.items.find((entry) => entry.id === product.itemId);
      return item && item.classification !== 'Beyond Repair' && item.certificate && item.status === 'Listed for Sale';
    });
    const cards = products.map((product) => `<article class="product-card">
      <div class="product-image" aria-label="${escapeHtml(product.name)}">${escapeHtml(product.category.charAt(0))}</div>
      <div class="product-copy"><span class="status-pill status-certified">Demo certified</span><h2>${escapeHtml(product.name)}</h2>
      <p>${escapeHtml(product.brand)} · ${escapeHtml(product.model)} · ${escapeHtml(product.condition)}</p>
      <dl><dt>Inspection</dt><dd>${escapeHtml(product.inspectionSummary)}</dd><dt>Testing</dt><dd>${escapeHtml(product.testingResult)}</dd><dt>Certificate</dt><dd>${escapeHtml(product.certificateId)}</dd></dl>
      <div class="product-footer"><strong>₹${escapeHtml(product.price)}</strong><button class="button button-primary" type="button" data-purchase-item="${escapeHtml(product.itemId)}">Request purchase</button></div></div>
    </article>`).join('');
    return `${pageHeader('CUSTOMER MARKETPLACE', 'Certified refurbished devices', 'Every listed product is restricted to a certified ReLoop device.')}
      ${cards ? `<div class="product-grid">${cards}</div>` : '<div class="panel empty-state">No certified devices are listed yet.</div>'}`;
  }

  function renderPurchases() {
    const requests = data.purchaseRequests.filter((request) => ['admin', 'mediator'].includes(currentUser.role) || request.customer === currentUser.email);
    const rows = requests.map((request) => `<tr><td>${escapeHtml(request.itemId)}</td><td>${escapeHtml(request.customer)}</td><td>${statusBadge(request.status)}</td><td>
      ${['admin', 'mediator'].includes(currentUser.role) ? (request.status === 'Pending' ? `<button class="table-action purchase-action" data-purchase-id="${escapeHtml(request.id)}" data-result="Approved" type="button">Approve</button> <button class="table-action purchase-action" data-purchase-id="${escapeHtml(request.id)}" data-result="Rejected" type="button">Reject</button>` : escapeHtml(request.status)) : (request.status === 'Pending' ? 'Awaiting demo review' : escapeHtml(request.status))}
    </td></tr>`).join('');
    return `${pageHeader('PURCHASE REQUESTS', 'Purchase request history', 'No real payment or order fulfilment is performed in this demo.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Item ID</th><th>Customer</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows || '<tr><td colspan="4"><div class="empty-state">No purchase requests yet.</div></td></tr>'}</tbody></table></div></section>`;
  }

  function renderReceiverAssignments() {
    const items = getVisibleItems();
    const rows = items.map((item) => `<tr><td><strong>${escapeHtml(item.name)}</strong><br><span>${escapeHtml(item.id)}</span></td><td>${escapeHtml(item.location)} · ${escapeHtml(item.address)}</td><td>${statusBadge(item.status)}</td><td>
      ${item.status === 'Receiver Assigned' ? `<button class="table-action receiver-action" data-action="accept" data-item-id="${escapeHtml(item.id)}" type="button">Accept</button>` : ''}
      ${item.status === 'Collection Accepted' ? `<button class="table-action receiver-action" data-action="collect" data-item-id="${escapeHtml(item.id)}" type="button">Mark collected</button>` : ''}
      ${item.status === 'Collected' ? `<button class="table-action receiver-action" data-action="facility" data-item-id="${escapeHtml(item.id)}" type="button">Hand over to facility</button>` : ''}
    </td></tr>`).join('');
    return `${pageHeader('RECEIVER WORKSPACE', 'Assigned collection tasks', 'Accept assignments, record collection and hand over the same permanent item record.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Device / ID</th><th>Pickup details</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows || '<tr><td colspan="4"><div class="empty-state">No assigned collection tasks.</div></td></tr>'}</tbody></table></div></section>`;
  }

  function renderSellerNotifications() {
    const notifications = data.notifications.filter((entry) => entry.sellerEmail === currentUser.email).sort((a, b) => new Date(b.time) - new Date(a.time));
    notifications.forEach((entry) => { entry.read = true; });
    saveData();
    const cards = notifications.map((entry) => `<article class="notification-card${entry.read ? '' : ' unread'}">
      <div class="notification-top"><strong>${escapeHtml(entry.title)}</strong><time>${formatDate(entry.time, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })}</time></div>
      <span class="eyebrow">${escapeHtml(entry.itemId)}</span>
      <p>${escapeHtml(entry.message)}</p>
      ${statusBadge(entry.status)}
    </article>`).join('');
    return `${pageHeader('SELLER UPDATES', 'Device and recycling notifications', 'Notifications are linked to your account and ReLoop Item ID.')}
      ${cards ? `<div class="notification-list">${cards}</div>` : '<section class="panel empty-state">No notifications yet.</section>'}`;
  }

  function renderServiceWorkspace() {
    const items = getVisibleItems();
    return `${pageHeader('SERVICE CENTRE', 'Assigned devices', 'Only complete the required data-security, inspection, testing and certificate stages.')}
      <div class="service-grid">${items.map((item) => `<article class="service-card"><div><span class="eyebrow">${escapeHtml(item.id)}</span><h2>${escapeHtml(item.name)}</h2><p>${escapeHtml(item.brand)} ${escapeHtml(item.model)} · ${escapeHtml(item.category)}</p></div>${statusBadge(item.status)}
      <form class="service-form" data-item-id="${escapeHtml(item.id)}">
        <label>Data-security status</label><select name="dataSecurity"><option value="">Keep pending</option><option>Verified</option></select>
        <label>Classification</label><select name="classification"><option value="">Choose classification</option><option>Working</option><option>Repairable</option><option>Beyond Repair</option></select>
        <label>Reason for disposal (required for Beyond Repair)</label><select name="disposalReason"><option value="">No disposal reason</option><option>Unsafe or damaged components</option><option>Irreparable hardware failure</option><option>Expired or obsolete device</option><option>Data-risk or battery hazard</option><option>Not technically feasible to restore</option></select>
        <label>Testing result</label><select name="testing"><option value="">Choose result</option><option>Passed</option><option>Failed</option></select>
        <label>Notes</label><textarea class="field-textarea" name="notes" maxlength="300" placeholder="Inspection, repair or verification notes"></textarea>
        <button class="button button-primary" type="submit">Save demo stage</button>
      </form></article>`).join('') || '<div class="panel empty-state">No devices are assigned to this Service Centre.</div>'}</div>`;
  }

  function renderLifecycle() {
    return `${pageHeader('MEDIATOR WORKSPACE', 'Device lifecycle monitor', 'Review central item records and move only to authorized demo stages.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Item</th><th>Receiver</th><th>Service Centre</th><th>Status</th><th>Lifecycle action</th></tr></thead><tbody>${data.items.map((item) => `<tr>
        <td><strong>${escapeHtml(item.name)}</strong><br><span>${escapeHtml(item.id)}</span></td><td>${escapeHtml(item.receiver || 'Not assigned')}</td><td>${escapeHtml(item.serviceCenter || 'Not assigned')}</td><td>${statusBadge(item.status)}</td>
        <td>${item.status === 'Collection Requested' ? `<button class="table-action lifecycle-action" data-action="assign-receiver" data-item-id="${escapeHtml(item.id)}" type="button">Assign receiver</button>` : ''}
        ${item.status === 'Receiver Assigned' ? `<button class="table-action lifecycle-action" data-action="assign-service" data-item-id="${escapeHtml(item.id)}" type="button">Assign service centre</button>` : ''}
        ${item.status === 'Certified' ? `<button class="table-action lifecycle-action" data-action="marketplace" data-item-id="${escapeHtml(item.id)}" type="button">Send for listing approval</button>` : ''}
        ${item.status === 'Beyond Repair' ? `<button class="table-action lifecycle-action" data-action="recycling" data-item-id="${escapeHtml(item.id)}" type="button">Assign recycling</button>` : ''}</td>
      </tr>`).join('')}</tbody></table></div></section>`;
  }

  function renderRecyclingWorkflow() {
    const devices = data.items.filter((item) => item.classification === 'Beyond Repair' || ['Beyond Repair', 'Recycling Assigned', 'Handed Over for Recycling', 'Recycling in Progress', 'Recycling Completed', 'Recycled'].includes(item.status));
    const rows = devices.map((item) => {
      const recycling = item.recycling || {};
      return `<tr>
        <td><strong>${escapeHtml(item.name)}</strong><br><span>${escapeHtml(item.id)}</span></td>
        <td>${escapeHtml(item.inspection?.summary || 'No inspection findings')}</td>
        <td>${escapeHtml(recycling.disposalReason || item.disposalReason || 'Reason pending')}</td>
        <td>${escapeHtml(recycling.centreName || 'Not assigned')}</td>
        <td>${statusBadge(item.status)}</td>
        <td><form class="recycling-form" data-item-id="${escapeHtml(item.id)}">
          <select name="action" aria-label="Recycling update">
            <option value="">Choose update</option>
            <option value="assign">Assign recycling centre</option>
            <option value="handover">Record handover</option>
            <option value="progress">Mark recycling in progress</option>
            <option value="complete">Record recycling completion</option>
          </select>
          ${data.recyclingCentres.length ? `<select name="centre"><option value="">Select recycling centre</option>${data.recyclingCentres.map((centre) => `<option value="${escapeHtml(centre.name)}">${escapeHtml(centre.name)} · ${escapeHtml(centre.area)}</option>`).join('')}</select>` : ''}
          <input name="remarks" class="field-input" maxlength="300" placeholder="Handover or completion remarks">
          <button class="table-action" type="submit">Save update</button>
        </form></td>
      </tr>`;
    }).join('');
    return `${pageHeader('MEDIATOR WORKSPACE', 'Beyond Repair and recycling', 'Coordinate only the disposal route for devices that cannot be safely reused.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Device / ID</th><th>Inspection findings</th><th>Disposal reason</th><th>Recycling centre</th><th>Status</th><th>Update</th></tr></thead><tbody>${rows || '<tr><td colspan="6"><div class="empty-state">No devices are awaiting recycling coordination.</div></td></tr>'}</tbody></table></div></section>`;
  }

  function renderRecyclingAdmin() {
    const devices = data.items.filter((item) => item.classification === 'Beyond Repair' || item.recycling);
    const rows = devices.map((item) => {
      const recycling = item.recycling || {};
      return `<tr><td>${escapeHtml(item.id)}</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(recycling.disposalReason || item.disposalReason || '-')}</td><td>${escapeHtml(recycling.centreName || '-')}</td><td>${escapeHtml(recycling.assignmentDate ? formatDate(recycling.assignmentDate) : '-')}</td><td>${escapeHtml(recycling.handoverDate ? formatDate(recycling.handoverDate) : '-')}</td><td>${escapeHtml(recycling.completionDate ? formatDate(recycling.completionDate) : '-')}</td><td>${statusBadge(item.status)}</td></tr>`;
    }).join('');
    return `${pageHeader('ADMIN WORKSPACE', 'Disposal and recycling monitoring', 'Monitor recycling records and confirm that no disposed device appears in the marketplace.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Item ID</th><th>Device</th><th>Reason</th><th>Centre</th><th>Assigned</th><th>Handed over</th><th>Completed</th><th>Status</th></tr></thead><tbody>${rows || '<tr><td colspan="8"><div class="empty-state">No disposal records yet.</div></td></tr>'}</tbody></table></div></section>`;
  }

  function renderMarketplaceAdmin() {
    const pending = data.items.filter((item) => item.status === 'Marketplace Approval Pending');
    const approved = data.items.filter((item) => item.status === 'Listed for Sale');
    return `${pageHeader('MARKETPLACE APPROVAL', 'Certified listing reviews', 'Only items with verified data security, testing and certificates can be approved.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Item</th><th>Certificate</th><th>Testing</th><th>Action</th></tr></thead><tbody>${pending.map((item) => `<tr><td>${escapeHtml(item.name)} · ${escapeHtml(item.id)}</td><td>${escapeHtml(item.certificate?.id || 'Missing')}</td><td>${escapeHtml(item.testing?.result || 'Missing')}</td><td><button class="table-action listing-action" data-result="approve" data-item-id="${escapeHtml(item.id)}" type="button">Approve listing</button></td></tr>`).join('')}${approved.length ? approved.map((item) => `<tr><td>${escapeHtml(item.name)} · ${escapeHtml(item.id)}</td><td>${escapeHtml(item.certificate?.id || '-')}</td><td>${escapeHtml(item.testing?.result || '-')}</td><td>${statusBadge(item.status)}</td></tr>`).join('') : '' || '<tr><td colspan="4"><div class="empty-state">No listing reviews available.</div></td></tr>'}</tbody></table></div></section>`;
  }

  function renderUserManagement() {
    const rows = data.users.map((user) => `<tr><td>${escapeHtml(user.name)}</td><td>${escapeHtml(user.email)}</td><td>${escapeHtml(user.role)}</td></tr>`).join('');
    return `${pageHeader('ADMIN WORKSPACE', 'User and role management', 'Demo accounts and role assignments stored in this browser.')}
      <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>${rows}</tbody></table></div></section>
      <button class="button button-danger" id="reset-demo" type="button" style="margin-top:15px">Reset demo data</button>`;
  }

  function renderPage() {
    const isAdmin = currentUser.role === 'admin';
    const pages = {
      home: renderHome,
      overview: isAdmin ? renderOverview : renderOverview,
      'my-items': () => renderMyItems(false),
      register: renderRegister,
      collections: renderCollections,
      marketplace: renderMarketplace,
      purchases: renderPurchases,
      notifications: renderSellerNotifications,
      assigned: renderServiceWorkspace,
      inspections: renderServiceWorkspace,
      assignments: renderReceiverAssignments,
      requests: isAdmin ? renderRequests : renderLifecycle,
      lifecycle: renderLifecycle,
      recycling: renderRecyclingWorkflow,
      'marketplace-admin': renderMarketplaceAdmin,
      inventory: () => renderMyItems(true),
      centres: renderCentres,
      reports: renderReports,
      'recycling-admin': renderRecyclingAdmin,
      users: renderUserManagement
    };
    const nav = navItems[currentUser.role];
    if (!pages[activePage]) activePage = 'overview';
    elements.nav.innerHTML = nav.map((item) => {
      const count = item.id === 'requests'
        ? getVisibleItems().filter((entry) => ['Registered', 'Collection Requested', 'Receiver Assigned'].includes(entry.status)).length
        : item.id === 'notifications'
          ? data.notifications.filter((entry) => entry.sellerEmail === currentUser.email && !entry.read).length
          : 0;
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
    if (item.classification === 'Beyond Repair' && item.recycling) {
      const recycling = item.recycling;
      document.querySelector('#history-content').insertAdjacentHTML('beforeend', `<div class="recycling-tracking">
        <h3>Disposal and recycling</h3>
        <p><strong>Reason:</strong> ${escapeHtml(recycling.disposalReason || item.disposalReason || 'Not recorded')}</p>
        <p><strong>Centre:</strong> ${escapeHtml(recycling.centreName || 'Awaiting assignment')}</p>
        <p><strong>Progress:</strong> ${escapeHtml(recycling.progress || 'Pending')}</p>
        ${recycling.completionDate ? `<p><strong>Completion confirmation:</strong> ${escapeHtml(recycling.confirmation || 'Recorded')}</p>` : ''}
      </div>`);
    }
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
    activePage = 'home';
    elements.landingPage.hidden = true;
    elements.loginScreen.hidden = true;
    elements.appScreen.hidden = false;
    document.querySelector('#account-name').textContent = user.name;
    const roleLabels = { seller: 'Seller account', customer: 'Customer account', service: 'Service Centre', receiver: 'Receiver account', mediator: 'Mediator account', admin: 'Administrator' };
    document.querySelector('#account-role').textContent = roleLabels[user.role] || 'Demo account';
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
  } else if (!location.hash || location.hash === '#home') {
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
      if (registrationMode) {
        elements.email.value = '';
        elements.password.value = '';
        elements.credentials.textContent = 'Local demo account · browser storage only';
      } else {
        elements.email.value = account.email;
        elements.password.value = account.password;
        elements.credentials.textContent = `${account.email} · ${account.password}`;
      }
    });
  });

  document.querySelector('#demo-mode-toggle').addEventListener('click', (event) => {
    registrationMode = !registrationMode;
    event.currentTarget.textContent = registrationMode ? 'Use an existing demo account' : 'Create a demo account';
    document.querySelector('.login-submit').firstChild.textContent = registrationMode ? 'Create account ' : 'Continue ';
    if (registrationMode) {
      elements.email.value = '';
      elements.password.value = '';
      elements.credentials.textContent = 'Local demo account · browser storage only';
    } else {
      const account = demoAccounts[selectedRole];
      elements.email.value = account.email;
      elements.password.value = account.password;
      elements.credentials.textContent = `${account.email} · ${account.password}`;
    }
  });

  elements.loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (registrationMode) {
      const email = elements.email.value.trim().toLowerCase();
      const password = elements.password.value;
      if (!email || !password) {
        showToast('Enter an email and password for the demo account.', true);
        return;
      }
      const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
      const account = { email, password, name, role: selectedRole };
      demoAccounts[selectedRole] = account;
      if (!data.users.some((user) => user.email === email)) data.users.push({ email, name, role: selectedRole });
      saveData();
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email: account.email, role: account.role }));
      } catch (error) {
        console.error('Could not save the demo session.', error);
        showToast('Could not start a session in this browser.', true);
        return;
      }
      openApp(account);
      showToast('Demo account created in this browser.');
      return;
    }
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
    const purchaseButton = event.target.closest('[data-purchase-item]');
    if (purchaseButton) {
      const itemId = purchaseButton.dataset.purchaseItem;
      const product = data.marketplace.find((entry) => entry.itemId === itemId);
      if (!product || data.purchaseRequests.some((entry) => entry.itemId === itemId && entry.customer === currentUser.email && entry.status === 'Pending')) {
        showToast('A purchase request already exists for this device.', true);
        return;
      }
      data.purchaseRequests.unshift({ id: `PUR-${Date.now()}`, itemId, customer: currentUser.email, status: 'Pending', createdAt: new Date().toISOString() });
      const item = data.items.find((entry) => entry.id === itemId);
      if (item) updateItemStatus(item, 'Purchase Requested', `Purchase requested by ${currentUser.name}.`);
      saveData();
      renderPage();
      showToast('Purchase request submitted for mediator review.');
      return;
    }
    const purchaseAction = event.target.closest('.purchase-action');
    if (purchaseAction) {
      const request = data.purchaseRequests.find((entry) => entry.id === purchaseAction.dataset.purchaseId);
      if (!request) return;
      request.status = purchaseAction.dataset.result;
      request.reviewedAt = new Date().toISOString();
      request.reviewedBy = currentUser.email;
      const item = data.items.find((entry) => entry.id === request.itemId);
      if (item) updateItemStatus(item, request.status === 'Approved' ? 'Sold' : 'Listed for Sale', `Purchase request ${request.status.toLowerCase()}.`);
      saveData();
      renderPage();
      showToast(`Purchase request ${request.status.toLowerCase()}.`);
      return;
    }
    const receiverAction = event.target.closest('.receiver-action');
    if (receiverAction) {
      const item = data.items.find((entry) => entry.id === receiverAction.dataset.itemId);
      if (!item) return;
      if (receiverAction.dataset.action === 'accept') updateItemStatus(item, 'Collection Accepted', 'Receiver accepted the collection assignment.');
      if (receiverAction.dataset.action === 'collect') updateItemStatus(item, 'Collected', 'Receiver recorded the physical collection.');
      if (receiverAction.dataset.action === 'facility') updateItemStatus(item, 'Received at Facility', 'Device handed over to the Service Centre facility.');
      saveData();
      renderPage();
      showToast('Receiver update saved.');
      return;
    }
    const lifecycleAction = event.target.closest('.lifecycle-action');
    if (lifecycleAction) {
      const item = data.items.find((entry) => entry.id === lifecycleAction.dataset.itemId);
      if (!item) return;
      if (lifecycleAction.dataset.action === 'assign-receiver') {
        item.receiver = 'leo@reloop.demo';
        updateItemStatus(item, 'Receiver Assigned', 'Mediator assigned demo Receiver Leo Fernandes.');
      }
      if (lifecycleAction.dataset.action === 'assign-service') {
        item.serviceCenter = 'riya@reloop.demo';
        updateItemStatus(item, 'Data Security Pending', 'Mediator assigned demo Service Centre Riya Patel.');
      }
      if (lifecycleAction.dataset.action === 'marketplace') updateItemStatus(item, 'Marketplace Approval Pending', 'Mediator sent the certified device for marketplace approval.');
      if (lifecycleAction.dataset.action === 'recycling') {
        activePage = 'recycling';
        renderPage();
        showToast('Open the recycling workflow to assign a recycling centre.');
        return;
      }
      saveData();
      renderPage();
      showToast('Lifecycle assignment updated.');
      return;
    }
    const listingAction = event.target.closest('.listing-action');
    if (listingAction) {
      const item = data.items.find((entry) => entry.id === listingAction.dataset.itemId);
      if (!item || item.classification === 'Beyond Repair' || !item.certificate || item.testing?.result !== 'Passed' || item.dataSecurity?.status !== 'Verified') {
        showToast('Required certificate and verification checks are missing.', true);
        return;
      }
      updateItemStatus(item, 'Listed for Sale', 'Mediator approved the certified device for marketplace listing.');
      if (!data.marketplace.some((entry) => entry.itemId === item.id)) {
        data.marketplace.push({ id: `MKT-${item.id.slice(-5)}`, itemId: item.id, name: `Certified ${item.name}`, brand: item.brand, model: item.model, category: item.category, image: '', condition: item.classification || 'Certified', price: 999, availability: 'Available', status: 'Listed for Sale', repairHistory: item.repair?.summary || 'No repair required', inspectionSummary: item.inspection?.summary || 'Verified', testingResult: item.testing?.result || 'Passed', certificateId: item.certificate.id });
      }
      saveData();
      renderPage();
      showToast('Certified item listed in the refurbished marketplace.');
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
    if (event.target.closest('#reset-demo') && currentUser.role === 'admin') {
      if (!window.confirm('Reset all ReLoop demo data to the initial sample data?')) return;
      data = structuredClone(initialData);
      saveData();
      renderPage();
      showToast('ReLoop demo data reset.');
    }
  });

  elements.page.addEventListener('submit', (event) => {
    if (event.target.classList.contains('recycling-form') && ['mediator', 'admin'].includes(currentUser.role)) {
      event.preventDefault();
      const formData = new FormData(event.target);
      const item = data.items.find((entry) => entry.id === event.target.dataset.itemId);
      if (!item) return;
      const action = String(formData.get('action'));
      const remarks = String(formData.get('remarks')).trim();
      const centreName = String(formData.get('centre'));
      item.recycling = item.recycling || {};

      if (action === 'assign') {
        if (!centreName) {
          showToast('Select a recycling centre before assigning the device.', true);
          return;
        }
        const centre = data.recyclingCentres.find((entry) => entry.name === centreName);
        item.recycling.status = 'Recycling Assigned';
        item.recycling.centreName = centreName;
        item.recycling.centreDetails = centre ? `${centre.address}; ${centre.accepts}; ${centre.contact}` : centreName;
        item.recycling.assignmentDate = new Date().toISOString();
        item.recycling.responsibleStaff = currentUser.name;
        item.recycling.progress = 'Assigned to recycling centre.';
        updateItemStatus(item, 'Recycling Assigned', `Assigned to ${centreName}.`);
        addSellerNotification(item, 'Recycling assignment confirmed', `${item.name} (${item.id}) has been assigned to ${centreName}. Its recycling status is now: Recycling Assigned.`);
      } else if (action === 'handover') {
        if (!item.recycling.centreName) {
          showToast('Assign a recycling centre before recording handover.', true);
          return;
        }
        item.recycling.handoverDate = new Date().toISOString();
        item.recycling.handoverRemarks = remarks || 'Device handed over to the recycling centre.';
        updateItemStatus(item, 'Handed Over for Recycling', remarks || 'Device handed over for recycling.');
        addSellerNotification(item, 'Handed over for recycling', `${item.name} (${item.id}) was handed over to ${item.recycling.centreName}. Handover remarks: ${item.recycling.handoverRemarks}`);
      } else if (action === 'progress') {
        if (!item.recycling.handoverDate) {
          showToast('Record handover before marking recycling in progress.', true);
          return;
        }
        item.recycling.status = 'Recycling in Progress';
        item.recycling.progress = remarks || 'Recycling processing is in progress.';
        updateItemStatus(item, 'Recycling in Progress', item.recycling.progress);
        addSellerNotification(item, 'Recycling in progress', `${item.name} (${item.id}) is currently in recycling processing. Update: ${item.recycling.progress}`);
      } else if (action === 'complete') {
        if (!item.recycling.handoverDate) {
          showToast('Record handover before confirming recycling completion.', true);
          return;
        }
        if (!remarks) {
          showToast('Enter recycling centre completion confirmation remarks.', true);
          return;
        }
        item.recycling.status = 'Recycling Completed';
        item.recycling.completionDate = new Date().toISOString();
        item.recycling.confirmation = remarks;
        item.recycling.confirmedBy = currentUser.name;
        item.recycling.progress = 'Recycling completion confirmed.';
        updateItemStatus(item, 'Recycling Completed', `Recycling completion confirmed: ${remarks}`);
        addSellerNotification(item, 'Recycling completed', `${item.name} (${item.id}) has reached the final recorded recycling outcome. Confirmation: ${remarks}`);
      } else {
        showToast('Choose a recycling update.', true);
        return;
      }
      saveData();
      renderPage();
      showToast('Recycling record updated.');
    }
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
        brand: String(formData.get('brand')).trim(),
        model: String(formData.get('model')).trim(),
        category: String(formData.get('category')),
        quantity,
        condition: String(formData.get('condition')),
        location: String(formData.get('location')).trim(),
        address: String(formData.get('address')).trim(),
        collection: String(formData.get('collection')),
        status: 'Collection Requested',
        createdAt: new Date().toISOString(),
        owner: currentUser.email,
        receiver: '',
        serviceCenter: '',
        classification: '',
        dataSecurity: null,
        inspection: null,
        repair: null,
        testing: null,
        certificate: null,
        recycling: null,
        images: formData.getAll('images').filter((file) => file && file.name).map((file) => file.name)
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
    if (event.target.classList.contains('service-form') && currentUser.role === 'service') {
      event.preventDefault();
      const formData = new FormData(event.target);
      const item = data.items.find((entry) => entry.id === event.target.dataset.itemId);
      if (!item) return;
      const notes = String(formData.get('notes')).trim();
      const dataSecurity = String(formData.get('dataSecurity'));
      const classification = String(formData.get('classification'));
      const testing = String(formData.get('testing'));
      const disposalReason = String(formData.get('disposalReason'));
      if (classification === 'Beyond Repair' && !disposalReason) {
        showToast('Select a reason for disposal before classifying the device as Beyond Repair.', true);
        return;
      }
      if (notes) {
        item.inspection = item.inspection || {};
        item.inspection.summary = notes;
        item.inspection.date = new Date().toISOString();
      }
      if (item.status === 'Received at Facility' || item.status === 'Initial Inspection') {
        updateItemStatus(item, 'Under Inspection', 'Service Centre began detailed device inspection.');
      }
      if (dataSecurity === 'Verified') {
        item.dataSecurity = { status: 'Verified', date: new Date().toISOString(), staff: currentUser.name, notes: notes || 'Demo data-security verification complete.', evidence: `Evidence ID DW-${item.id.slice(-5)}` };
        updateItemStatus(item, 'Data Wiping Verified', 'Service Centre recorded successful data-security verification.');
      }
      if (classification) {
        item.classification = classification;
        item.inspection = { result: classification, summary: notes || 'Demo inspection completed.', date: new Date().toISOString() };
        if (classification === 'Beyond Repair') {
          item.disposalReason = disposalReason;
          item.certificate = null;
          item.testing = null;
          item.recycling = {
            status: 'Beyond Repair',
            disposalReason,
            inspectionSummary: notes || 'Device not suitable for reuse.',
            progress: 'Awaiting mediator recycling assignment.',
            assignmentDate: null,
            handoverDate: null,
            completionDate: null,
            confirmation: '',
            responsibleStaff: currentUser.name,
            centreName: ''
          };
          data.marketplace = data.marketplace.filter((product) => product.itemId !== item.id);
          updateItemStatus(item, 'Beyond Repair', 'Service Centre classified the device for recycling.');
          addSellerNotification(
            item,
            'Device classified as Beyond Repair',
            `Your device ${item.name} (${item.id}) was inspected and is not suitable for repair or reuse. Reason: ${disposalReason}. It has been sent to the recycling coordination workflow.`
          );
        } else if (classification === 'Repairable') {
          item.repair = { status: 'Repair Requirements Recorded', summary: notes || 'Repair requirements recorded.', date: new Date().toISOString() };
          updateItemStatus(item, 'Repairable', 'Service Centre classified the device as repairable.');
        } else {
          updateItemStatus(item, 'Working', 'Service Centre classified the device as working.');
        }
      }
      if (testing) {
        if (item.classification === 'Beyond Repair') {
          item.testing = null;
        } else {
        item.testing = { result: testing, summary: notes || 'Demo testing completed.', date: new Date().toISOString() };
        if (testing === 'Passed' && item.dataSecurity?.status === 'Verified') {
          item.certificate = { id: `CERT-${item.id.slice(-5)}`, date: new Date().toISOString(), issuer: currentUser.name };
          updateItemStatus(item, 'Certified', 'Testing passed and a demonstration certificate was issued.');
        } else {
          updateItemStatus(item, testing === 'Passed' ? 'Testing Passed' : 'Testing Failed', 'Service Centre recorded a demo testing result.');
        }
        }
      }
      saveData();
      renderPage();
      showToast('Service Centre stage saved.');
    }
  });

  elements.page.addEventListener('change', (event) => {
    const select = event.target.closest('[data-status-id]');
    if (!select || currentUser.role !== 'admin') return;
    const item = data.items.find((entry) => entry.id === select.dataset.statusId);
    if (!item || !allowedNextStatuses(item.status).includes(select.value)) {
      showToast('That lifecycle transition is not allowed from the current status.', true);
      renderPage();
      return;
    }
    updateItemStatus(item, select.value, `Admin demo role updated the status.`);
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
