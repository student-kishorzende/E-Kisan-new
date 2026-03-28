// ===== E-Kisan - FARMER DASHBOARD JS =====

// Apply saved theme immediately
(function() {
  var saved = localStorage.getItem('ekisan_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

// Auth guard
var user = null;
try { user = JSON.parse(localStorage.getItem('ekisan_user')); } catch(e){}
if (!user || user.role !== 'farmer') { window.location.href = 'auth.html'; }

// Demo farmer flag
var isDemoFarmer = user && (user.email === 'farmer@ekisan.com');

// ===== SAMPLE DATA (demo only) =====
var sampleOrders = isDemoFarmer ? [
  { id: '#ORD-001', customer: 'Priya K.',  product: 'Fresh Milk',    qty: 5,  amount: '\u20b9300', status: 'Delivered',  date: '2024-01-15' },
  { id: '#ORD-002', customer: 'Amit S.',   product: 'Desi Ghee',     qty: 1,  amount: '\u20b9580', status: 'Processing', date: '2024-01-16' },
  { id: '#ORD-003', customer: 'Sunita R.', product: 'Organic Wheat', qty: 10, amount: '\u20b9450', status: 'Pending',    date: '2024-01-17' },
  { id: '#ORD-004', customer: 'Raj M.',    product: 'Paneer',        qty: 2,  amount: '\u20b9360', status: 'Delivered',  date: '2024-01-14' },
  { id: '#ORD-005', customer: 'Meena P.',  product: 'Fresh Milk',    qty: 3,  amount: '\u20b9180', status: 'Pending',    date: '2024-01-17' },
  { id: '#ORD-006', customer: 'Vikram T.', product: 'Butter',        qty: 2,  amount: '\u20b9240', status: 'Processing', date: '2024-01-16' },
] : [];

// Merge real customer orders for this farmer
(function() {
  try {
    var real = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + (user ? user.email : '')) || '[]');
    // Prepend real orders (newest first) before demo orders
    sampleOrders = real.concat(sampleOrders);
  } catch(e) {}
})();
var farmerProducts = isDemoFarmer ? [
  { emoji: '\ud83e\udd5b', name: 'Fresh Cow Milk',  category: 'Diary',      price: '\u20b960/L',    stock: 200 },
  { emoji: '\ud83e\uddc8', name: 'Desi Ghee',       category: 'Diary',      price: '\u20b9580/kg',  stock: 50  },
  { emoji: '\ud83c\udf3e', name: 'Organic Wheat',   category: 'Grains',     price: '\u20b945/kg',   stock: 500 },
  { emoji: '\ud83e\uddc0', name: 'Fresh Paneer',    category: 'Diary',      price: '\u20b9180/kg',  stock: 30  },
  { emoji: '\ud83e\udd5b', name: 'Buttermilk',      category: 'Diary',      price: '\u20b920/L',    stock: 100 },
  { emoji: '\ud83c\udf3d', name: 'Sweet Corn',      category: 'Vegetables', price: '\u20b930/piece',stock: 150 },
] : (function() {
  try { return JSON.parse(localStorage.getItem('ekisan_farmer_products_' + (user ? user.email : '')) || '[]'); } catch(e) { return []; }
})();

function saveFarmerProducts() {
  localStorage.setItem('ekisan_farmer_products_' + user.email, JSON.stringify(farmerProducts));
  // Also write to global published products list so marketplace can read it
  var allPublished = [];
  try { allPublished = JSON.parse(localStorage.getItem('ekisan_published_products') || '[]'); } catch(e) {}
  // Remove old entries from this farmer, then re-add current ones
  allPublished = allPublished.filter(function(p){ return p.farmerEmail !== user.email; });
  farmerProducts.forEach(function(p) {
    allPublished.push({
      farmerEmail: user.email,
      farmerName: user.name || user.email,
      location: user.location || 'India',
      emoji: p.emoji,
      name: p.name,
      category: p.category,
      price: p.price,
      stock: p.stock
    });
  });
  localStorage.setItem('ekisan_published_products', JSON.stringify(allPublished));
}

var diaryEntries = [
  { date: 'Jan 15, 2024', title: 'Wheat Sowing Complete',       content: 'Completed sowing 5 acres of wheat. Used organic fertilizer. Expecting good yield in March.',                          tags: ['Wheat','Sowing','Organic']       },
  { date: 'Jan 12, 2024', title: 'Milk Production Increase',    content: 'Milk production increased to 80L/day after changing feed composition. Added mineral supplements.',                    tags: ['Diary','Production','Feed']      },
  { date: 'Jan 10, 2024', title: 'Pest Alert \u2013 Aphids',   content: 'Noticed aphid infestation on mustard crop. Applied neem oil spray. Will monitor for next 3 days.',                    tags: ['Pest','Mustard','Neem']          },
  { date: 'Jan 8, 2024',  title: 'Irrigation Schedule Updated', content: 'Updated drip irrigation schedule for winter crops. Reduced water usage by 20% with new schedule.',                   tags: ['Irrigation','Water','Efficiency'] },
];

// ===== REAL-TIME NOTIFICATIONS =====
// Notifications are stored in localStorage under 'ekisan_farmer_notifs'
// They are added by: order placement (marketplace), product approval (admin), etc.
// This dashboard reads them live — no hardcoded demo notifications.

function getNotifications() {
  try { return JSON.parse(localStorage.getItem('ekisan_farmer_notifs_' + (user ? user.email : '')) || '[]'); } catch(e) { return []; }
}

function saveNotifications(notifs) {
  localStorage.setItem('ekisan_farmer_notifs_' + user.email, JSON.stringify(notifs));
}

function addNotification(icon, color, title, desc) {
  var notifs = getNotifications();
  notifs.unshift({ icon: icon, color: color, title: title, desc: desc, time: 'Just now', unread: true, ts: Date.now() });
  saveNotifications(notifs);
  updateNotifBadge();
}

function updateNotifBadge() {
  var notifs = getNotifications();
  var unread = notifs.filter(function(n){ return n.unread; }).length;
  var badge = document.getElementById('notifBadge');
  var dot   = document.getElementById('notifNavDot');
  if (badge) { badge.textContent = unread; badge.style.display = unread > 0 ? 'inline-flex' : 'none'; }
  if (dot)   { dot.style.display = unread > 0 ? 'block' : 'none'; }
}

function renderNotifications() {
  var list = document.getElementById('notifList');
  if (!list) return;
  var notifs = getNotifications();
  if (notifs.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text3)"><div style="font-size:48px;margin-bottom:12px">\ud83d\udd14</div><p>No notifications yet. They will appear here when you receive orders, payments, or alerts.</p></div>';
    return;
  }
  list.innerHTML = notifs.map(function(n, i) {
    return '<div class="notif-item ' + (n.unread ? 'unread' : '') + '" onclick="markRead(' + i + ')">' +
      '<div class="notif-icon" style="background:' + n.color + '">' + n.icon + '</div>' +
      '<div class="notif-body">' +
        '<div class="notif-title">' + n.title + '</div>' +
        '<div class="notif-desc">' + n.desc + '</div>' +
        '<div class="notif-time">' + formatNotifTime(n.ts) + '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function markRead(idx) {
  var notifs = getNotifications();
  if (notifs[idx]) { notifs[idx].unread = false; saveNotifications(notifs); }
  renderNotifications();
  updateNotifBadge();
}

function clearAllNotifications() {
  var notifs = getNotifications();
  notifs.forEach(function(n){ n.unread = false; });
  saveNotifications(notifs);
  renderNotifications();
  updateNotifBadge();
  showToast('All notifications marked as read', 'success');
}

function formatNotifTime(ts) {
  if (!ts) return '';
  var diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60)   return 'Just now';
  if (diff < 3600) return Math.floor(diff/60) + ' min ago';
  if (diff < 86400) return Math.floor(diff/3600) + ' hour' + (Math.floor(diff/3600)>1?'s':'') + ' ago';
  return Math.floor(diff/86400) + ' day' + (Math.floor(diff/86400)>1?'s':'') + ' ago';
}

// Poll every 15 seconds — refresh orders + stats live
setInterval(function() {
  updateNotifBadge();
  // Always reload real orders from localStorage
  try {
    var real = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]');
    var demo = isDemoFarmer ? sampleOrders.filter(function(o){ return o.id.indexOf('#ORD-00') === 0; }) : [];
    sampleOrders = real.concat(demo);
  } catch(e) {}
  // Refresh whichever page is active
  var activePage = document.querySelector('.page-section.active');
  if (!activePage) return;
  var pid = activePage.id;
  if (pid === 'page-overview') {
    renderOrders(sampleOrders.slice(0, 5), 'ordersTableBody');
    updateOverviewStats();
  }
  if (pid === 'page-orders') {
    renderOrders(sampleOrders.slice(0, 5), 'ordersTableBody');
    renderOrders(sampleOrders, 'allOrdersBody');
    updateOverviewStats();
  }
  if (pid === 'page-notifications') {
    renderNotifications();
  }
}, 15000);

// ===== LANGUAGE TOGGLE (navbar) =====
var dashLang = 'en';
var dashTranslations = {
  en: { overview:'Overview', products:'My Products', addProduct:'Add Product', orders:'Orders', analytics:'Analytics', diary:'Crop Diary', weather:'Weather', notifications:'Notifications', profile:'Profile', langBtn:'\ud83c\udf10 \u0939\u093f\u0902\u0926\u0940' },
  hi: { overview:'\u0938\u093e\u0930\u093e\u0902\u0936', products:'\u092e\u0947\u0930\u0947 \u0909\u0924\u094d\u092a\u093e\u0926', addProduct:'\u0909\u0924\u094d\u092a\u093e\u0926 \u091c\u094b\u0921\u093c\u0947\u0902', orders:'\u0911\u0930\u094d\u0921\u0930', analytics:'\u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923', diary:'\u092b\u0938\u0932 \u0921\u0947\u092f\u0930\u0940', weather:'\u092e\u094c\u0938\u092e', notifications:'\u0938\u0942\u091a\u0928\u093e\u090f\u0902', profile:'\u092a\u094d\u0930\u094b\u092b\u093e\u0907\u0932', langBtn:'\ud83c\udf10 English' }
};

function toggleDashLang() {
  dashLang = dashLang === 'en' ? 'hi' : 'en';
  var t = dashTranslations[dashLang];
  var btn = document.getElementById('langToggleBtn');
  if (btn) btn.innerHTML = t.langBtn;
  // Update sidebar nav labels
  var links = document.querySelectorAll('.sidebar-link');
  var keys = ['overview','products','addProduct','orders','analytics','diary','weather','notifications','profile'];
  // Update page title
  var pageTitle = document.getElementById('pageTitle');
  if (pageTitle) {
    var currentPage = pageTitle.textContent;
    var enTitles = dashTranslations.en;
    Object.keys(enTitles).forEach(function(k) {
      if (currentPage === enTitles[k]) pageTitle.textContent = t[k] || currentPage;
    });
  }
  showToast(dashLang === 'hi' ? '\u0939\u093f\u0902\u0926\u0940 \u092e\u094b\u0921 \u0938\u0915\u094d\u0930\u093f\u092f' : 'English mode active', 'info');
}

// ===== PAGE NAVIGATION =====
function showPage(page, btn) {
  document.querySelectorAll('.page-section').forEach(function(s){ s.classList.remove('active'); });
  document.querySelectorAll('.sidebar-link').forEach(function(l){ l.classList.remove('active'); });
  var section = document.getElementById('page-' + page);
  if (section) section.classList.add('active');
  if (btn) btn.classList.add('active');
  var titles = { overview:'Overview', products:'My Products', 'add-product':'Add Product', orders:'Orders', analytics:'Analytics', diary:'Crop Diary', weather:'Weather', notifications:'Notifications', profile:'Profile' };
  document.getElementById('pageTitle').textContent = titles[page] || page;
  if (page === 'notifications') { renderNotifications(); clearAllNotifications(); }
  if (page === 'weather') initWeather();
  if (page === 'analytics') {
    setTimeout(function(){
      if (typeof initAnalyticsCharts === 'function') initAnalyticsCharts();
    }, 50);
  }
}

// ===== ORDERS =====
function renderOrders(data, tbodyId) {
  var tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text3)">No orders yet. Add products to start receiving orders!</td></tr>';
    return;
  }
  tbody.innerHTML = data.map(function(o, i) {
    var qtyCell = (o.qty !== undefined) ? '<td>' + o.qty + '</td>' : '';
    var actionCell = (tbodyId === 'allOrdersBody')
      ? '<td><div class="action-btns">' +
          '<button class="action-btn" title="View" onclick="viewOrder(' + i + ')"><i class="fas fa-eye"></i></button>' +
          '<button class="action-btn" title="Update Status" onclick="editOrder(' + i + ')"><i class="fas fa-edit"></i></button>' +
        '</div></td>'
      : '';
    return '<tr>' +
      '<td style="font-weight:600;color:var(--primary)">' + o.id + '</td>' +
      '<td>' + o.customer + '</td>' +
      '<td>' + o.product + '</td>' +
      qtyCell +
      '<td style="font-weight:700">' + o.amount + '</td>' +
      '<td><span class="status-badge status-' + o.status.toLowerCase() + '">' + o.status + '</span></td>' +
      '<td style="color:var(--text3)">' + o.date + '</td>' +
      actionCell +
    '</tr>';
  }).join('');
}

function openModal(id) {
  var m = document.getElementById(id);
  if (!m) return;
  m.style.opacity = '1'; m.style.pointerEvents = 'all';
  m.querySelector('div').style.transform = 'scale(1)';
}
function closeModal(id) {
  var m = document.getElementById(id);
  if (!m) return;
  m.style.opacity = '0'; m.style.pointerEvents = 'none';
  m.querySelector('div').style.transform = 'scale(0.9)';
}
function closeOrderModal() { closeModal('orderViewModal'); }
function closeEditModal()  { closeModal('orderEditModal'); }

function viewOrder(idx) {
  var o = sampleOrders[idx];
  if (!o) return;
  var content = document.getElementById('orderViewContent');
  if (!content) return;
  var rows = [
    ['Order ID', o.id],
    ['Customer', o.customer || '-'],
    ['Product', o.product],
    ['Quantity', o.qty !== undefined ? o.qty : '-'],
    ['Amount', o.amount],
    ['Status', '<span class="status-badge status-' + o.status.toLowerCase() + '">' + o.status + '</span>'],
    ['Date', o.date]
  ];
  content.innerHTML = rows.map(function(r) {
    return '<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border2);font-size:14px">' +
      '<span style="color:var(--text3);font-weight:600">' + r[0] + '</span>' +
      '<span style="font-weight:600">' + r[1] + '</span>' +
    '</div>';
  }).join('') +
  '<button class="btn-primary" style="width:100%;margin-top:20px" onclick="closeOrderModal()">Close</button>';
  openModal('orderViewModal');
}

function editOrder(idx) {
  var o = sampleOrders[idx];
  if (!o) return;
  var content = document.getElementById('orderEditContent');
  if (!content) return;
  var statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  content.innerHTML =
    '<div style="margin-bottom:16px;font-size:14px">' +
      '<span style="color:var(--text3)">Order: </span><strong>' + o.id + '</strong> &bull; ' +
      '<span style="color:var(--text3)">Product: </span><strong>' + o.product + '</strong>' +
    '</div>' +
    '<div style="margin-bottom:16px">' +
      '<label style="display:block;font-size:13px;font-weight:600;color:var(--text2);margin-bottom:8px">Update Status</label>' +
      '<select id="statusSelect" style="width:100%;background:var(--surface2);border:1px solid var(--border2);color:var(--text);padding:12px 14px;border-radius:10px;font-size:14px;outline:none">' +
        statuses.map(function(s) {
          return '<option value="' + s + '"' + (s === o.status ? ' selected' : '') + '>' + s + '</option>';
        }).join('') +
      '</select>' +
    '</div>' +
    '<button class="btn-primary" style="width:100%;padding:14px" onclick="updateOrderStatus(' + idx + ')"><i class="fas fa-check"></i> Save Status</button>';
  openModal('orderEditModal');
}

function updateOrderStatus(idx) {
  var o = sampleOrders[idx];
  if (!o) return;
  var sel = document.getElementById('statusSelect');
  if (!sel) return;
  var newStatus = sel.value;
  var oldStatus = o.status;
  if (newStatus === oldStatus) { closeEditModal(); return; }

  // Update in sampleOrders (in-memory)
  sampleOrders[idx].status = newStatus;

  // Update in farmer's localStorage
  var farmerOrders = [];
  try { farmerOrders = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]'); } catch(e) {}
  var fo = farmerOrders.find(function(x){ return x.id === o.id && x.product === o.product; });
  if (fo) fo.status = newStatus;
  localStorage.setItem('ekisan_farmer_orders_' + user.email, JSON.stringify(farmerOrders));

  // Also update in MongoDB
  if (typeof EkisanAPI !== 'undefined') {
    EkisanAPI.updateOrderStatus(o.id, newStatus);
  }

  // Update in customer's localStorage — find customer by name
  var registered = [];
  try { registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]'); } catch(e) {}
  registered.forEach(function(u) {
    if (u.role !== 'customer') return;
    var custOrders = [];
    try { custOrders = JSON.parse(localStorage.getItem('ekisan_orders_' + u.email) || '[]'); } catch(e) {}
    var changed = false;
    custOrders.forEach(function(co) {
      if (co.id === o.id && co.product === o.product) { co.status = newStatus; changed = true; }
    });
    if (changed) localStorage.setItem('ekisan_orders_' + u.email, JSON.stringify(custOrders));
  });

  // Notify farmer
  addNotification('\ud83d\udce6', 'rgba(34,197,94,0.1)', 'Order Status Updated', o.id + ' \u2192 ' + newStatus);

  closeEditModal();
  // Reload sampleOrders from localStorage so in-memory is in sync
  try {
    var real = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]');
    var demo = isDemoFarmer ? sampleOrders.filter(function(x){ return x.id.indexOf('#ORD-00') === 0; }) : [];
    sampleOrders = real.concat(demo);
  } catch(e) {}
  renderOrders(sampleOrders.slice(0, 5), 'ordersTableBody');
  renderOrders(sampleOrders, 'allOrdersBody');
  updateOverviewStats();
  showToast('Order ' + o.id + ' updated to ' + newStatus, 'success');
}

// ===== PRODUCTS =====
function renderProducts() {
  var grid = document.getElementById('farmerProductsGrid');
  if (!grid) return;
  if (farmerProducts.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text3)"><div style="font-size:56px;margin-bottom:12px">&#128230;</div><h3 style="font-size:18px;font-weight:600;margin-bottom:8px">No products yet</h3><p>Add your first product to start selling!</p><button class="btn-primary" style="margin-top:16px" onclick="showPage(\'add-product\',null)"><i class="fas fa-plus"></i> Add Product</button></div>';
    return;
  }
  grid.innerHTML = farmerProducts.map(function(p, i) {
    return '<div class="dash-product-card">' +
      '<div class="dash-product-img">' + p.emoji + '</div>' +
      '<div class="dash-product-body">' +
        '<div class="product-category">' + p.category + '</div>' +
        '<div class="dash-product-name">' + p.name + '</div>' +
        '<div class="dash-product-price">' + p.price + '</div>' +
        '<div style="font-size:13px;color:var(--text3);margin-bottom:12px">Stock: ' + p.stock + ' units</div>' +
        '<div class="dash-product-footer">' +
          '<button class="btn-primary btn-sm" onclick="showToast(\'Editing ' + p.name + '\',\'info\')"><i class="fas fa-edit"></i> Edit</button>' +
          '<button class="btn-glass btn-sm" onclick="deleteProduct(' + i + ')"><i class="fas fa-trash"></i></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function deleteProduct(i) {
  farmerProducts.splice(i, 1);
  saveFarmerProducts();
  renderProducts();
  showToast('Product removed', 'info');
}

// ===== DIARY =====
function renderDiary() {
  var grid = document.getElementById('diaryGrid');
  if (!grid) return;
  grid.innerHTML = diaryEntries.map(function(e) {
    return '<div class="diary-entry">' +
      '<div class="diary-date"><i class="fas fa-calendar"></i> ' + e.date + '</div>' +
      '<div class="diary-title">' + e.title + '</div>' +
      '<div class="diary-content">' + e.content + '</div>' +
      '<div class="diary-tags">' + e.tags.map(function(t){ return '<span class="diary-tag">' + t + '</span>'; }).join('') + '</div>' +
    '</div>';
  }).join('');
}

function addDiaryEntry() {
  var title   = prompt('Entry Title:');
  var content = prompt('Entry Content:');
  if (title && content) {
    diaryEntries.unshift({ date: new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}), title: title, content: content, tags: ['New'] });
    renderDiary();
    showToast('Diary entry added!', 'success');
  }
}

// ===== ADD PRODUCT =====
function addProduct(e) {
  e.preventDefault();
  var name     = document.getElementById('prodName').value;
  var price    = document.getElementById('prodPrice').value;
  var unit     = document.getElementById('prodUnit').value;
  var category = document.getElementById('prodCategory').value;
  var stock    = parseInt(document.getElementById('prodStock').value);
  var priceStr = '\u20b9' + price + '/' + unit.replace('per ','');
  farmerProducts.unshift({ emoji: '\ud83d\udce6', name: name, category: category, price: priceStr, stock: stock });
  saveFarmerProducts();
  // Also save to MongoDB
  if (typeof EkisanAPI !== 'undefined') {
    EkisanAPI.addProduct({
      emoji: '\ud83d\udce6',
      name: name,
      category: category,
      price: priceStr,
      stock: stock,
      farmerName: user.name || user.email,
      location: user.location || 'India'
    });
  }
  addNotification('\u2705', 'rgba(34,197,94,0.1)', 'Product Published', name + ' is now live on the marketplace!');
  showToast(name + ' published successfully!', 'success');
  showPage('products', null);
  renderProducts();
  updateOverviewStats();
}

function previewImage(input) {
  var preview = document.getElementById('imgPreview');
  if (input.files && input.files[0]) {
    var reader = new FileReader();
    reader.onload = function(ev) { preview.innerHTML = '<img src="' + ev.target.result + '" style="width:100%;max-height:200px;object-fit:cover;border-radius:10px"/>'; };
    reader.readAsDataURL(input.files[0]);
  }
}

// ===== PROFILE PHOTO =====
function handleProfilePhoto(input) {
  if (!input.files || !input.files[0]) return;
  var file = input.files[0];
  if (file.size > 5 * 1024 * 1024) { showToast('Photo must be under 5MB', 'error'); input.value = ''; return; }
  var reader = new FileReader();
  reader.onload = function(e) {
    var dataUrl = e.target.result;
    user.photo = dataUrl;
    localStorage.setItem('ekisan_user', JSON.stringify(user));
    // Update registered list
    var registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]');
    var idx = registered.findIndex(function(u){ return u.email === user.email; });
    if (idx !== -1) { registered[idx].photo = dataUrl; localStorage.setItem('ekisan_registered', JSON.stringify(registered)); }
    applyProfilePhoto(dataUrl);
    showToast('Profile photo updated!', 'success');
  };
  reader.readAsDataURL(file);
}

function applyProfilePhoto(dataUrl) {
  // Profile circle
  var img      = document.getElementById('profilePhotoImg');
  var initials = document.getElementById('profileAvatarInitials');
  if (img)      { img.src = dataUrl; img.style.display = 'block'; }
  if (initials) { initials.style.display = 'none'; }
  // Sidebar avatar
  var sidebarAvatar = document.getElementById('userAvatar');
  if (sidebarAvatar) {
    sidebarAvatar.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
  }
}

// ===== SAVE PROFILE =====
function saveProfile() {
  var name     = (document.getElementById('profileNameInput').value  || '').trim();
  var phone    = (document.getElementById('profilePhoneInput').value || '').trim();
  var email    = (document.getElementById('profileEmailInput').value || '').trim();
  var locInput = document.getElementById('profileLocationInput');
  var descInput= document.getElementById('profileFarmDesc');
  var locVal   = locInput  ? locInput.value.trim()  : '';
  var descVal  = descInput ? descInput.value.trim() : '';

  if (!name) { showToast('Name cannot be empty', 'error'); return; }

  user.name = name; user.phone = phone; user.email = email;
  if (locVal)  user.location = locVal;
  if (descVal) user.farmDesc = descVal;
  localStorage.setItem('ekisan_user', JSON.stringify(user));

  var registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]');
  var idx = registered.findIndex(function(u){ return u.email === email || u.email === user.email; });
  if (idx !== -1) { registered[idx].name = name; registered[idx].phone = phone; registered[idx].location = locVal; registered[idx].farmDesc = descVal; localStorage.setItem('ekisan_registered', JSON.stringify(registered)); }

  // Reflect live
  var nameEl    = document.getElementById('userName');
  var profileH3 = document.getElementById('profileName');
  var initialsEl= document.getElementById('profileAvatarInitials');
  var initials  = name.split(' ').map(function(w){ return w[0]; }).join('').substring(0,2).toUpperCase();
  if (nameEl)    nameEl.textContent    = name;
  if (profileH3) profileH3.textContent = name;
  if (!user.photo) {
    if (initialsEl) initialsEl.textContent = initials;
    var sidebarAvatar = document.getElementById('userAvatar');
    if (sidebarAvatar && !sidebarAvatar.querySelector('img')) sidebarAvatar.textContent = initials;
  }
  // Update chatbot welcome
  var welcomeEl = document.getElementById('chatbotWelcome');
  if (welcomeEl) {
    var fn = name.split(' ')[0];
    welcomeEl.innerHTML = 'Namaste ' + fn + '! \ud83d\ude4f How can I help with your farm today?<div class="quick-replies"><button onclick="quickReply(\'crop suggestions\')">\ud83c\udf3e Crop Tips</button><button onclick="quickReply(\'weather advice\')">\u26c5 Weather</button><button onclick="quickReply(\'market trends\')">\ud83d\udcc8 Prices</button><button onclick="quickReply(\'pest control\')">\ud83d\udc1b Pest Control</button></div>';
  }
  showToast('Profile updated successfully!', 'success');
}

// ===== FILTER HELPERS =====
function filterTable(input, tbodyId) {
  var val = input.value.toLowerCase();
  document.querySelectorAll('#' + tbodyId + ' tr').forEach(function(r){ r.style.display = r.textContent.toLowerCase().includes(val) ? '' : 'none'; });
}
function filterByStatus(select, tbodyId) {
  var val = select.value.toLowerCase();
  document.querySelectorAll('#' + tbodyId + ' tr').forEach(function(r){ r.style.display = (!val || r.textContent.toLowerCase().includes(val)) ? '' : 'none'; });
}

// ===== CHARTS =====
function initCharts() {
  // Overview charts run immediately (canvas is visible)
  initOverviewCharts();
  // Analytics charts deferred — canvas is hidden, will run when page opens
}

function initOverviewCharts() {
  var gc = 'rgba(255,255,255,0.05)', tc = '#a7f3d0';
  var realOrders = [];
  try { realOrders = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]'); } catch(e) {}
  var orders = isDemoFarmer ? sampleOrders : realOrders;
  var now = new Date();

  // Sales chart — week by default
  var dayTotals = [0,0,0,0,0,0,0];
  var weekStart = new Date(now); weekStart.setDate(now.getDate() - ((now.getDay()+6)%7)); weekStart.setHours(0,0,0,0);
  orders.forEach(function(o) {
    var d = new Date(o.date); var diff = Math.floor((d - weekStart)/86400000);
    if (diff >= 0 && diff < 7) dayTotals[diff] += parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0;
  });
  if (isDemoFarmer) dayTotals = [4200,5800,3900,7200,6100,8400,5600];

  var salesCtx = document.getElementById('salesChart');
  if (salesCtx) {
    if (window.salesChart) window.salesChart.destroy();
    window.salesChart = new Chart(salesCtx, {
      type: 'line',
      data: { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets:[{ label:'Sales (\u20b9)', data:dayTotals, borderColor:'#22c55e', backgroundColor:'rgba(34,197,94,0.1)', fill:true, tension:0.4, pointBackgroundColor:'#22c55e', pointRadius:4 }] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ x:{ticks:{color:tc},grid:{color:gc}}, y:{ticks:{color:tc,callback:function(v){return '\u20b9'+v;}},grid:{color:gc}} } }
    });
  }

  // Product performance doughnut — use orders if available, else fall back to products list
  var prodCtx = document.getElementById('productChart');
  if (prodCtx) {
    var prodMap = {};
    orders.forEach(function(o){ prodMap[o.product] = (prodMap[o.product]||0)+1; });
    // If no orders yet, use farmerProducts as equal weight
    if (Object.keys(prodMap).length === 0 && farmerProducts.length > 0) {
      farmerProducts.forEach(function(p){ prodMap[p.name] = 1; });
    }
    if (isDemoFarmer && Object.keys(prodMap).length === 0) {
      prodMap = {'Fresh Milk':35,'Desi Ghee':25,'Wheat':20,'Paneer':12,'Others':8};
    }
    var prodNames = Object.keys(prodMap).sort(function(a,b){ return prodMap[b]-prodMap[a]; }).slice(0,5);
    if (prodNames.length > 0) {
      var colors = ['#22c55e','#3b82f6','#8b5cf6','#f97316','#14b8a6'];
      if (window.productChart) window.productChart.destroy();
      window.productChart = new Chart(prodCtx, {
        type:'doughnut',
        data:{ labels:prodNames, datasets:[{data:prodNames.map(function(n){return prodMap[n];}), backgroundColor:colors.slice(0,prodNames.length), borderWidth:0}] },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom',labels:{color:tc,padding:12}}},cutout:'65%'}
      });
    } else {
      prodCtx.parentElement.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text3)"><div style="font-size:40px;margin-bottom:8px">&#128202;</div><p>No product data yet.<br/>Add products to see performance.</p></div>';
    }
  }
}

function initAnalyticsCharts() {
  var gc = 'rgba(255,255,255,0.05)', tc = '#a7f3d0';
  var realOrders = [];
  try { realOrders = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]'); } catch(e) {}
  var orders = isDemoFarmer ? sampleOrders : realOrders;
  var now = new Date();
  var monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  // Monthly revenue bar — last 6 months
  var months = [], monthLabels = [];
  for (var m = 5; m >= 0; m--) {
    var d2 = new Date(now.getFullYear(), now.getMonth() - m, 1);
    months.push({ y: d2.getFullYear(), m: d2.getMonth() });
    monthLabels.push(monthNames[d2.getMonth()]);
  }
  var revData = months.map(function(mo) {
    return orders.reduce(function(sum, o) {
      var od = new Date(o.date);
      if (od.getFullYear() === mo.y && od.getMonth() === mo.m)
        return sum + (parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0);
      return sum;
    }, 0);
  });
  if (isDemoFarmer) revData = [18000,22000,19500,28000,31000,24500];

  var revCtx = document.getElementById('revenueChart');
  if (revCtx) {
    if (window.revenueChart) window.revenueChart.destroy();
    window.revenueChart = new Chart(revCtx, {
      type:'bar',
      data:{ labels:monthLabels, datasets:[{label:'Revenue (\u20b9)',data:revData,backgroundColor:'rgba(34,197,94,0.7)',borderRadius:8}] },
      options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},scales:{x:{ticks:{color:tc},grid:{color:gc}},y:{ticks:{color:tc,callback:function(v){return '\u20b9'+v;}},grid:{color:gc}}}}
    });
  }

  // Category breakdown pie — use products + orders
  var catCtx = document.getElementById('categoryChart');
  if (catCtx) {
    var catMap = {};
    farmerProducts.forEach(function(p){ catMap[p.category] = (catMap[p.category]||0)+1; });
    orders.forEach(function(o) {
      var fp = farmerProducts.find(function(p){ return p.name === o.product; });
      if (fp) catMap[fp.category] = (catMap[fp.category]||0)+1;
      else if (o.product) catMap['Other'] = (catMap['Other']||0)+1;
    });
    if (isDemoFarmer && Object.keys(catMap).length === 0)
      catMap = {Diary:55,Grains:20,Vegetables:15,Organic:10};
    var catNames = Object.keys(catMap);
    if (catNames.length > 0) {
      var catColors = ['#22c55e','#3b82f6','#f97316','#8b5cf6','#14b8a6','#f59e0b'];
      if (window.categoryChart) window.categoryChart.destroy();
      window.categoryChart = new Chart(catCtx, {
        type:'pie',
        data:{ labels:catNames, datasets:[{data:catNames.map(function(c){return catMap[c];}), backgroundColor:catColors.slice(0,catNames.length), borderWidth:0}] },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom',labels:{color:tc,padding:12}}}}
      });
    } else {
      catCtx.parentElement.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text3)"><div style="font-size:40px;margin-bottom:8px">&#129383;</div><p>No category data yet.<br/>Start selling to see breakdown.</p></div>';
    }
  }

  // Analytics stat cards
  var totalOrders = orders.length;
  var uniqueCust = orders.reduce(function(acc,o){ if(o.customer && acc.indexOf(o.customer)===-1) acc.push(o.customer); return acc; },[]).length;
  var totalRev = orders.reduce(function(s,o){ return s+(parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0); },0);
  var avgOrd = totalOrders > 0 ? Math.round(totalRev/totalOrders) : 0;
  if (!isDemoFarmer) {
    var aViews = document.getElementById('analyticsViews');
    var aConv  = document.getElementById('analyticsConversion');
    var aRepeat= document.getElementById('analyticsRepeat');
    var aAvg   = document.getElementById('analyticsAvgOrder');
    if (aViews)  aViews.textContent  = totalOrders * 12 || '0';
    if (aConv)   aConv.textContent   = totalOrders > 0 ? (Math.min(totalOrders*2,25)).toFixed(1)+'%' : '0%';
    if (aRepeat) aRepeat.textContent = uniqueCust;
    if (aAvg)    aAvg.textContent    = '\u20b9'+avgOrd;
  }
}


function updateSalesChart(period, btn) {
  document.querySelectorAll('.chart-tab').forEach(function(t){ t.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  var realOrders = [];
  try { realOrders = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]'); } catch(e) {}
  var orders = isDemoFarmer ? sampleOrders : realOrders;
  var now = new Date();
  var labels, data;

  if (period === 'week') {
    labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    data = [0,0,0,0,0,0,0];
    var weekStart = new Date(now); weekStart.setDate(now.getDate() - ((now.getDay()+6)%7)); weekStart.setHours(0,0,0,0);
    orders.forEach(function(o) {
      var d = new Date(o.date); var diff = Math.floor((d - weekStart)/86400000);
      if (diff >= 0 && diff < 7) data[diff] += parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0;
    });
    if (isDemoFarmer) data = [4200,5800,3900,7200,6100,8400,5600];
  } else if (period === 'month') {
    labels = ['W1','W2','W3','W4'];
    data = [0,0,0,0];
    var mStart = new Date(now.getFullYear(), now.getMonth(), 1);
    orders.forEach(function(o) {
      var d = new Date(o.date);
      if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) {
        var week = Math.min(Math.floor((d.getDate()-1)/7), 3);
        data[week] += parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0;
      }
    });
    if (isDemoFarmer) data = [28000,32000,27000,37500];
  } else {
    var monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    labels = monthNames;
    data = new Array(12).fill(0);
    orders.forEach(function(o) {
      var d = new Date(o.date);
      if (d.getFullYear() === now.getFullYear()) data[d.getMonth()] += parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0;
    });
    if (isDemoFarmer) data = [18000,22000,25000,21000,28000,32000,29000,35000,31000,38000,42000,45000];
  }

  if (window.salesChart) {
    window.salesChart.data.labels = labels;
    window.salesChart.data.datasets[0].data = data;
    window.salesChart.update();
  }
}

// ===== WEATHER =====
var weatherChartInstance = null;

function initWeather() {
  if (!navigator.geolocation) { loadWeatherFallback(); return; }
  navigator.geolocation.getCurrentPosition(
    function(pos){ fetchFarmerWeather(pos.coords.latitude, pos.coords.longitude); },
    function(){ fetchFarmerWeather(28.6139, 77.2090); }
  );
}

function fetchFarmerWeather(lat, lon) {
  var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&current=temperature_2m,weathercode,windspeed_10m,relativehumidity_2m,surface_pressure,visibility' +
    '&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7';
  fetch(url).then(function(r){ return r.json(); }).then(function(data) {
    var c = data.current, d = data.daily;
    document.getElementById('wIcon').textContent     = getWIcon(c.weathercode);
    document.getElementById('wTemp').textContent     = Math.round(c.temperature_2m) + '\u00b0C';
    document.getElementById('wDesc').textContent     = getWDesc(c.weathercode);
    document.getElementById('wHumidity').textContent = (c.relativehumidity_2m || '--') + '%';
    document.getElementById('wWind').textContent     = Math.round(c.windspeed_10m || 0) + ' km/h';
    document.getElementById('wPressure').textContent = Math.round(c.surface_pressure || 0) + ' hPa';
    document.getElementById('wVisibility').textContent = c.visibility ? (c.visibility/1000).toFixed(1) + ' km' : '-- km';
    fetch('https://nominatim.openstreetmap.org/reverse?lat=' + lat + '&lon=' + lon + '&format=json')
      .then(function(r){ return r.json(); }).then(function(geo){
        var city = geo.address.city || geo.address.town || geo.address.village || geo.address.county || 'Your Location';
        document.getElementById('wCity').textContent = city;
      }).catch(function(){});
    renderForecastCards(d);
    renderWeatherChart(d);
    renderCropAdvisoryWeather(c, d);
  }).catch(function(){ loadWeatherFallback(); });
}

function renderForecastCards(d) {
  var days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var container = document.getElementById('forecastCards');
  if (!container) return;
  container.innerHTML = d.time.map(function(dateStr, i) {
    var date = new Date(dateStr);
    var dayName = i === 0 ? 'Today' : days[date.getDay()];
    return '<div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:12px 8px;text-align:center">' +
      '<div style="font-size:11px;font-weight:600;color:var(--text3);margin-bottom:6px">' + dayName + '</div>' +
      '<div style="font-size:24px;margin-bottom:6px">' + getWIcon(d.weathercode[i]) + '</div>' +
      '<div style="font-size:13px;font-weight:700;color:var(--orange)">' + Math.round(d.temperature_2m_max[i]) + '\u00b0</div>' +
      '<div style="font-size:12px;color:var(--accent)">' + Math.round(d.temperature_2m_min[i]) + '\u00b0</div>' +
    '</div>';
  }).join('');
}

function renderWeatherChart(d) {
  var ctx = document.getElementById('weatherChart');
  if (!ctx) return;
  var days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var labels = d.time.map(function(ds, i){ return i===0?'Today':days[new Date(ds).getDay()]; });
  if (weatherChartInstance) weatherChartInstance.destroy();
  weatherChartInstance = new Chart(ctx, {
    type:'line',
    data:{ labels:labels, datasets:[
      {label:'Max \u00b0C',data:d.temperature_2m_max.map(function(v){return Math.round(v);}),borderColor:'#f97316',backgroundColor:'rgba(249,115,22,0.1)',tension:0.4,pointRadius:4,fill:false},
      {label:'Min \u00b0C',data:d.temperature_2m_min.map(function(v){return Math.round(v);}),borderColor:'#3b82f6',backgroundColor:'rgba(59,130,246,0.1)',tension:0.4,pointRadius:4,fill:false}
    ]},
    options:{responsive:true,plugins:{legend:{labels:{color:'#a7f3d0'}}},scales:{x:{ticks:{color:'#a7f3d0'},grid:{color:'rgba(255,255,255,0.05)'}},y:{ticks:{color:'#a7f3d0',callback:function(v){return v+'\u00b0C';}},grid:{color:'rgba(255,255,255,0.05)'}}}}
  });
}

function renderCropAdvisoryWeather(current, daily) {
  var el = document.getElementById('cropAdvisory');
  if (!el) return;
  var temp = Math.round(current.temperature_2m), wind = Math.round(current.windspeed_10m), humidity = current.relativehumidity_2m, code = current.weathercode;
  var tips = [];
  if (code >= 61 && code <= 67) tips.push({icon:'\ud83c\udf27\ufe0f',text:'Rain detected \u2014 avoid spraying pesticides today',color:'var(--accent)'});
  else if (code >= 95) tips.push({icon:'\u26c8\ufe0f',text:'Thunderstorm alert \u2014 secure farm equipment',color:'var(--red)'});
  else tips.push({icon:'\u2600\ufe0f',text:'Good weather for field operations today',color:'var(--primary)'});
  if (temp > 35) tips.push({icon:'\ud83c\udf21\ufe0f',text:'High temperature \u2014 irrigate crops in early morning',color:'var(--orange)'});
  else if (temp < 10) tips.push({icon:'\u2744\ufe0f',text:'Cold weather \u2014 protect sensitive crops from frost',color:'var(--accent)'});
  else tips.push({icon:'\ud83c\udf21\ufe0f',text:'Temperature ideal for most crop growth (' + temp + '\u00b0C)',color:'var(--primary)'});
  if (humidity > 80) tips.push({icon:'\ud83d\udca7',text:'High humidity \u2014 watch for fungal diseases',color:'var(--orange)'});
  if (wind > 30) tips.push({icon:'\ud83d\udca8',text:'Strong winds \u2014 avoid spraying operations',color:'var(--red)'});
  el.innerHTML = tips.map(function(t){ return '<div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--surface2);border-radius:10px"><span style="font-size:24px">'+t.icon+'</span><span style="font-size:14px;color:'+t.color+';font-weight:500">'+t.text+'</span></div>'; }).join('');
}

function renderCropAdvisory() {
  var el = document.getElementById('cropAdvisory');
  if (!el) return;
  var tips = [{icon:'\ud83c\udf3e',text:'Good time to sow Rabi crops',color:'var(--primary)'},{icon:'\ud83d\udca7',text:'Irrigate wheat fields every 3 days',color:'var(--accent)'},{icon:'\ud83c\udf21\ufe0f',text:'Temperature ideal for mustard growth',color:'var(--orange)'},{icon:'\u26a0\ufe0f',text:'Watch for frost damage this week',color:'var(--red)'}];
  el.innerHTML = tips.map(function(t){ return '<div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--surface2);border-radius:10px"><span style="font-size:24px">'+t.icon+'</span><span style="font-size:14px;color:'+t.color+';font-weight:500">'+t.text+'</span></div>'; }).join('');
}

function loadWeatherFallback() {
  document.getElementById('wIcon').textContent = '\ud83c\udf24\ufe0f';
  document.getElementById('wTemp').textContent = '--\u00b0C';
  document.getElementById('wDesc').textContent = 'Unable to fetch weather';
  document.getElementById('wCity').textContent = 'Location unavailable';
  renderCropAdvisory();
}

function getWIcon(code) {
  if (code===0) return '\u2600\ufe0f'; if (code<=2) return '\u26c5'; if (code<=3) return '\u2601\ufe0f';
  if (code<=49) return '\ud83c\udf2b\ufe0f'; if (code<=59) return '\ud83c\udf26\ufe0f'; if (code<=69) return '\ud83c\udf27\ufe0f';
  if (code<=79) return '\u2744\ufe0f'; if (code<=82) return '\ud83c\udf27\ufe0f'; if (code<=84) return '\ud83c\udf28\ufe0f';
  if (code<=99) return '\u26c8\ufe0f'; return '\ud83c\udf24\ufe0f';
}
function getWDesc(code) {
  if (code===0) return 'Clear Sky'; if (code<=2) return 'Partly Cloudy'; if (code<=3) return 'Overcast';
  if (code<=49) return 'Foggy'; if (code<=59) return 'Drizzle'; if (code<=69) return 'Rainy';
  if (code<=79) return 'Snowfall'; if (code<=82) return 'Rain Showers'; if (code<=84) return 'Snow Showers';
  if (code<=99) return 'Thunderstorm'; return 'Cloudy';
}

// ===== OVERVIEW STATS UPDATE =====
function updateOverviewStats() {
  var earnings = document.getElementById('overviewEarnings');
  var ordersEl = document.getElementById('overviewOrders');
  var products = document.getElementById('overviewProducts');
  var rating   = document.getElementById('overviewRating');
  var aViews   = document.getElementById('analyticsViews');
  var aConv    = document.getElementById('analyticsConversion');
  var aRepeat  = document.getElementById('analyticsRepeat');
  var aAvg     = document.getElementById('analyticsAvgOrder');

  if (isDemoFarmer) {
    if (earnings) earnings.textContent = '\u20b91,24,500';
    if (ordersEl) ordersEl.textContent = '342';
    if (products) products.textContent = '12';
    if (rating)   rating.textContent   = '4.8';
    ['earningsChange','ordersChange','productsChange','ratingChange'].forEach(function(id){
      var el = document.getElementById(id); if (el) el.style.display = 'inline-flex';
    });
    if (aViews)  aViews.textContent  = '8,420';
    if (aConv)   aConv.textContent   = '12.4%';
    if (aRepeat) aRepeat.textContent = '284';
    if (aAvg)    aAvg.textContent    = '\u20b9362';
  } else {
    // Read real orders from localStorage
    var realOrders = [];
    try { realOrders = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]'); } catch(e) {}

    var totalOrders = realOrders.length;
    var deliveredOrders = realOrders.filter(function(o){ return o.status === 'Delivered'; });

    // Calculate earnings from delivered orders
    var totalEarnings = deliveredOrders.reduce(function(sum, o) {
      var amt = parseFloat((o.amount || '0').replace(/[^\d.]/g, '')) || 0;
      return sum + amt;
    }, 0);

    // Avg order value
    var avgOrder = totalOrders > 0
      ? Math.round(realOrders.reduce(function(s, o){ return s + (parseFloat((o.amount||'0').replace(/[^\d.]/g,''))||0); }, 0) / totalOrders)
      : 0;

    // Unique customers
    var uniqueCustomers = realOrders.reduce(function(acc, o) {
      if (o.customer && acc.indexOf(o.customer) === -1) acc.push(o.customer);
      return acc;
    }, []).length;

    if (earnings) earnings.textContent = '\u20b9' + totalEarnings.toLocaleString('en-IN');
    if (ordersEl) ordersEl.textContent = totalOrders;
    if (products) products.textContent = farmerProducts.length;
    if (rating)   rating.textContent   = totalOrders > 0 ? '4.5' : '\u2014';

    ['earningsChange','ordersChange','productsChange','ratingChange'].forEach(function(id){
      var el = document.getElementById(id); if (el) el.style.display = totalOrders > 0 ? 'inline-flex' : 'none';
    });

    if (aViews)  aViews.textContent  = totalOrders * 12 || '0';
    if (aConv)   aConv.textContent   = totalOrders > 0 ? '8.2%' : '0%';
    if (aRepeat) aRepeat.textContent = uniqueCustomers;
    if (aAvg)    aAvg.textContent    = '\u20b9' + avgOrder;
  }

  // Update orders badge in sidebar
  var badge = document.getElementById('ordersBadge');
  if (badge) {
    var realOrders2 = [];
    try { realOrders2 = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + user.email) || '[]'); } catch(e) {}
    badge.textContent = isDemoFarmer ? sampleOrders.length : realOrders2.length;
  }
}

// ===== SIDEBAR & THEME =====
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }

function toggleTheme() {
  var html = document.documentElement;
  var isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  var icon = document.querySelector('.btn-theme i');
  if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('ekisan_theme', isDark ? 'light' : 'dark');
}

function logout() { localStorage.removeItem('ekisan_user'); window.location.href = 'auth.html'; }

function showToast(msg, type) {
  type = type || 'info';
  var container = document.getElementById('toastContainer');
  if (!container) return;
  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  var icons = {success:'fa-check-circle',error:'fa-times-circle',info:'fa-info-circle'};
  var colors= {success:'var(--primary)',error:'var(--red)',info:'var(--accent)'};
  toast.innerHTML = '<i class="fas ' + icons[type] + '" style="color:' + colors[type] + '"></i>' + msg;
  container.appendChild(toast);
  setTimeout(function(){ toast.remove(); }, 3500);
}

// ===== DOMContentLoaded INIT =====
document.addEventListener('DOMContentLoaded', function() {
  if (!user) return;

  // Sidebar user info
  var nameEl   = document.getElementById('userName');
  var emailEl  = document.getElementById('userEmail');
  var avatarEl = document.getElementById('userAvatar');
  if (nameEl)  nameEl.textContent  = user.name;
  if (emailEl) emailEl.textContent = user.email;

  var initials = user.name.split(' ').map(function(w){ return w[0]; }).join('').substring(0,2).toUpperCase();

  // Profile form
  var pName  = document.getElementById('profileNameInput');
  var pPhone = document.getElementById('profilePhoneInput');
  var pEmail = document.getElementById('profileEmailInput');
  var pLoc   = document.getElementById('profileLocationInput');
  var pDesc  = document.getElementById('profileFarmDesc');
  if (pName)  pName.value  = user.name  || '';
  if (pPhone) pPhone.value = user.phone || '';
  if (pEmail) pEmail.value = user.email || '';
  if (pLoc && user.location) pLoc.value = user.location;
  if (pDesc && user.farmDesc) pDesc.value = user.farmDesc;

  // Profile header
  var profileH3 = document.getElementById('profileName');
  if (profileH3) profileH3.textContent = user.name;

  // Load photo or initials
  if (user.photo) {
    applyProfilePhoto(user.photo);
    if (avatarEl) avatarEl.innerHTML = '<img src="' + user.photo + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
  } else {
    var initialsEl = document.getElementById('profileAvatarInitials');
    if (initialsEl) initialsEl.textContent = initials;
    if (avatarEl)   avatarEl.textContent   = initials;
  }

  // Chatbot welcome
  var welcomeEl = document.getElementById('chatbotWelcome');
  if (welcomeEl) {
    var fn = user.name.split(' ')[0];
    welcomeEl.innerHTML = 'Namaste ' + fn + '! \ud83d\ude4f How can I help with your farm today?<div class="quick-replies"><button onclick="quickReply(\'crop suggestions\')">\ud83c\udf3e Crop Tips</button><button onclick="quickReply(\'weather advice\')">\u26c5 Weather</button><button onclick="quickReply(\'market trends\')">\ud83d\udcc8 Prices</button><button onclick="quickReply(\'pest control\')">\ud83d\udc1b Pest Control</button></div>';
  }

  // Render all sections
  renderOrders(sampleOrders.slice(0,5), 'ordersTableBody');
  renderOrders(sampleOrders, 'allOrdersBody');
  renderProducts();
  renderDiary();
  updateNotifBadge();
  updateOverviewStats();
  // Defer chart init so DOM is fully painted and canvas has dimensions
  setTimeout(function(){ initCharts(); }, 300);
  initWeather();

  // Orders badge (only real orders count)
  var badge = document.getElementById('ordersBadge');
  if (badge) badge.textContent = sampleOrders.length;
});
