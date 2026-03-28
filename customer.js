// ===== E-Kisan - CUSTOMER DASHBOARD JS =====

// Apply saved theme immediately
(function() {
  var saved = localStorage.getItem('ekisan_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

// Auth guard
var user = null;
try { user = JSON.parse(localStorage.getItem('ekisan_user')); } catch(e){}
if (!user || user.role !== 'customer') { window.location.href = 'auth.html'; }

// Demo user flag
var isDemoUser = user && (user.email === 'customer@ekisan.com');

var cart = JSON.parse(localStorage.getItem('ekisan_cart_' + (user ? user.email : '') ) || '[]');

var allProducts = [
  { id: 1,  emoji: '\ud83e\udd5b', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80', name: 'Fresh A2 Cow Milk',    farmer: 'Ramesh Singh',  price: 60,  unit: 'L',     category: 'Diary',      rating: 4.9 },
  { id: 2,  emoji: '\ud83e\uddc8', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', name: 'Pure Desi Ghee',        farmer: 'Suresh Patel',  price: 580, unit: 'kg',    category: 'Diary',      rating: 4.8 },
  { id: 3,  emoji: '\ud83e\uddc0', image: 'https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=400&q=80', name: 'Fresh Paneer',          farmer: 'Ramesh Singh',  price: 180, unit: 'kg',    category: 'Diary',      rating: 4.7 },
  { id: 4,  emoji: '\ud83e\udd66', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80', name: 'Fresh Broccoli',        farmer: 'Anita Devi',    price: 80,  unit: 'kg',    category: 'Vegetables', rating: 4.6 },
  { id: 5,  emoji: '\ud83c\udf45', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80', name: 'Desi Tomatoes',         farmer: 'Mohan Kumar',   price: 30,  unit: 'kg',    category: 'Vegetables', rating: 4.5 },
  { id: 6,  emoji: '\ud83c\udf4e', image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80', name: 'Kashmiri Apples',       farmer: 'Abdul Rashid',  price: 120, unit: 'kg',    category: 'Fruits',     rating: 4.9 },
  { id: 7,  emoji: '\ud83e\udd6d', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80', name: 'Alphonso Mangoes',      farmer: 'Raju Patil',    price: 350, unit: 'dozen', category: 'Fruits',     rating: 4.9 },
  { id: 8,  emoji: '\ud83c\udf3e', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80', name: 'Organic Wheat',         farmer: 'Mohan Kumar',   price: 45,  unit: 'kg',    category: 'Grains',     rating: 4.7 },
  { id: 9,  emoji: '\ud83c\udf5a', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80', name: 'Basmati Rice',          farmer: 'Pradeep Singh', price: 85,  unit: 'kg',    category: 'Grains',     rating: 4.8 },
  { id: 10, emoji: '\ud83c\udf6f', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80', name: 'Wild Forest Honey',     farmer: 'Abdul Rashid',  price: 450, unit: '500g',  category: 'Honey',      rating: 4.9 },
  { id: 11, emoji: '\ud83c\udf36\ufe0f', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80', name: 'Kashmiri Red Chilli', farmer: 'Abdul Rashid', price: 280, unit: 'kg', category: 'Spices',     rating: 4.9 },
  { id: 12, emoji: '\ud83d\udfe1', image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80', name: 'Organic Turmeric',      farmer: 'Mohan Kumar',   price: 180, unit: 'kg',    category: 'Spices',     rating: 4.8 },
];

// ===== MERGE FARMER-PUBLISHED PRODUCTS =====
(function() {
  try {
    var published = JSON.parse(localStorage.getItem('ekisan_published_products') || '[]');
    var nextId = allProducts.length + 1;
    published.forEach(function(p) {
      var priceStr = (p.price || '').replace('₹','').replace('\u20b9','');
      var parts = priceStr.split('/');
      var priceNum = parseFloat(parts[0]) || 0;
      var unit = parts[1] || 'unit';
      var exists = allProducts.some(function(x){ return x.name === p.name && x.farmer === p.farmerName; });
      if (!exists) {
        allProducts.push({
          id: nextId++,
          emoji: p.emoji || '\ud83d\udce6',
          image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&q=80',
          name: p.name,
          farmer: p.farmerName,
          price: priceNum,
          unit: unit,
          category: p.category || 'Grains',
          rating: 4.5
        });
      }
    });
  } catch(e) {}
})();


var sampleOrders = isDemoUser ? [
  { id: '#ORD-001', product: 'Fresh Cow Milk',   farmer: 'Ramesh Singh',  amount: '\u20b9300', status: 'Delivered',  date: '2024-01-15' },
  { id: '#ORD-002', product: 'Desi Ghee',         farmer: 'Suresh Patel',  amount: '\u20b9580', status: 'Processing', date: '2024-01-16' },
  { id: '#ORD-003', product: 'Kashmiri Apples',   farmer: 'Abdul Rashid',  amount: '\u20b9240', status: 'Pending',    date: '2024-01-17' },
  { id: '#ORD-004', product: 'Organic Wheat',     farmer: 'Mohan Kumar',   amount: '\u20b9450', status: 'Delivered',  date: '2024-01-14' },
  { id: '#ORD-005', product: 'Basmati Rice',      farmer: 'Pradeep Singh', amount: '\u20b9340', status: 'Delivered',  date: '2024-01-13' },
  { id: '#ORD-006', product: 'Wild Forest Honey', farmer: 'Abdul Rashid',  amount: '\u20b9450', status: 'Pending',    date: '2024-01-17' },
] : JSON.parse(localStorage.getItem('ekisan_orders_' + (user ? user.email : '')) || '[]');

// ===== PAGE NAVIGATION =====
function showPage(page, btn) {
  document.querySelectorAll('.page-section').forEach(function(s){ s.classList.remove('active'); });
  document.querySelectorAll('.sidebar-link').forEach(function(l){ l.classList.remove('active'); });
  var section = document.getElementById('page-' + page);
  if (section) section.classList.add('active');
  if (btn) btn.classList.add('active');
  var titles = { overview: 'Overview', browse: 'Browse Products', cart: 'My Cart', orders: 'My Orders', tracking: 'Track Order', wishlist: 'Wishlist', notifications: 'Notifications', profile: 'Profile' };
  document.getElementById('pageTitle').textContent = titles[page] || page;
  if (page === 'cart')          renderCart();
  if (page === 'browse')        renderBrowse();
  if (page === 'orders')        renderOrders();
  if (page === 'wishlist')      renderWishlist();
  if (page === 'notifications') renderNotifications();
}

// ===== CART =====
function saveCart() {
  localStorage.setItem('ekisan_cart_' + user.email, JSON.stringify(cart));
  var count = cart.reduce(function(s, i){ return s + i.qty; }, 0);
  var badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = count;
}

function renderCart() {
  var container = document.getElementById('cartItems');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text3)"><div style="font-size:64px">\ud83d\uded2</div><p style="margin-top:12px">Your cart is empty</p><a href="marketplace.html" class="btn-primary" style="margin-top:16px;display:inline-flex">Shop Now</a></div>';
    document.getElementById('subtotal').textContent = '\u20b90';
    document.getElementById('totalAmount').textContent = '\u20b90';
    return;
  }
  container.innerHTML = cart.map(function(item) {
    return '<div class="cart-item">' +
      '<div class="cart-item-img">' + item.emoji + '</div>' +
      '<div class="cart-item-info">' +
        '<div class="cart-item-name">' + item.name + '</div>' +
        '<div class="cart-item-farmer">' + item.farmer + '</div>' +
        '<div class="cart-item-price">\u20b9' + item.price + '/' + item.unit + '</div>' +
      '</div>' +
      '<div>' +
        '<div class="qty-control">' +
          '<button class="qty-btn" onclick="changeCartQty(' + item.id + ', -1)">-</button>' +
          '<span class="qty-val">' + item.qty + '</span>' +
          '<button class="qty-btn" onclick="changeCartQty(' + item.id + ', 1)">+</button>' +
        '</div>' +
        '<div style="text-align:center;margin-top:8px;font-size:16px;font-weight:800;color:var(--primary)">\u20b9' + (item.price * item.qty) + '</div>' +
        '<button onclick="removeCartItem(' + item.id + ')" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:13px;width:100%;margin-top:6px"><i class="fas fa-trash"></i> Remove</button>' +
      '</div>' +
    '</div>';
  }).join('');
  var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
  document.getElementById('subtotal').textContent = '\u20b9' + sub;
  var finalTotal = sub - appliedDiscount;
  document.getElementById('totalAmount').textContent = '\u20b9' + finalTotal;
  var modalTotal = document.getElementById('modalTotal');
  if (modalTotal) modalTotal.textContent = '\u20b9' + finalTotal;
}

function changeCartQty(id, delta) {
  var item = cart.find(function(x){ return x.id === id; });
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(function(x){ return x.id !== id; });
  saveCart(); renderCart();
}

function removeCartItem(id) {
  cart = cart.filter(function(x){ return x.id !== id; });
  saveCart(); renderCart();
}

// ===== BROWSE =====
function renderBrowse(filter) {
  var grid = document.getElementById('browseGrid');
  if (!grid) return;
  var products = filter
    ? allProducts.filter(function(p){ return p.category === filter || p.name.toLowerCase().includes(filter.toLowerCase()); })
    : allProducts;
  grid.innerHTML = products.map(function(p) {
    return '<div class="product-card">' +
      '<div class="product-img"><img src="' + p.image + '" alt="' + p.name + '" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display=\'none\';this.parentNode.textContent=\'' + p.emoji + '\'" /></div>' +
      '<div class="product-body">' +
        '<div class="product-category">' + p.category + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-farmer"><i class="fas fa-user-circle"></i> ' + p.farmer + '</div>' +
        '<div class="product-footer">' +
          '<div><span class="product-price">\u20b9' + p.price + '</span><span class="product-unit">/' + p.unit + '</span></div>' +
          '<button class="btn-cart" onclick="addToCartDash(' + p.id + ')"><i class="fas fa-cart-plus"></i></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function filterProducts(q) { renderBrowse(q); }
function filterByCategory(cat) { renderBrowse(cat); }

function sortProducts(val) {
  var grid = document.getElementById('browseGrid');
  if (!grid) return;
  var products = allProducts.slice();
  if (val === 'price-asc')  products.sort(function(a, b){ return a.price - b.price; });
  else if (val === 'price-desc') products.sort(function(a, b){ return b.price - a.price; });
  else if (val === 'rating') products.sort(function(a, b){ return b.rating - a.rating; });
  grid.innerHTML = products.map(function(p) {
    return '<div class="product-card">' +
      '<div class="product-img"><img src="' + p.image + '" alt="' + p.name + '" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display=\'none\';this.parentNode.textContent=\'' + p.emoji + '\'" /></div>' +
      '<div class="product-body">' +
        '<div class="product-category">' + p.category + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-farmer"><i class="fas fa-user-circle"></i> ' + p.farmer + '</div>' +
        '<div class="product-footer">' +
          '<div><span class="product-price">\u20b9' + p.price + '</span><span class="product-unit">/' + p.unit + '</span></div>' +
          '<button class="btn-cart" onclick="addToCartDash(' + p.id + ')"><i class="fas fa-cart-plus"></i></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function addToCartDash(id) {
  var p = allProducts.find(function(x){ return x.id === id; });
  if (!p) return;
  var ex = cart.find(function(x){ return x.id === id; });
  if (ex) ex.qty++; else cart.push({ id: p.id, emoji: p.emoji, name: p.name, farmer: p.farmer, price: p.price, unit: p.unit, qty: 1 });
  saveCart();
  showToast(p.name + ' added to cart!', 'success');
}

// ===== ORDERS =====
function renderOrders() {
  // Always read fresh from localStorage so farmer status updates reflect immediately
  if (!isDemoUser) {
    sampleOrders = JSON.parse(localStorage.getItem('ekisan_orders_' + user.email) || '[]');
  }
  ['custOrdersBody', 'fullOrdersBody'].forEach(function(id) {
    var tbody = document.getElementById(id);
    if (!tbody) return;
    var data = id === 'custOrdersBody' ? sampleOrders.slice(0, 4) : sampleOrders;
    if (data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--text3)"><div style="font-size:40px;margin-bottom:8px">\ud83d\udce6</div><div>No orders yet. <a href="marketplace.html" style="color:var(--primary)">Start shopping!</a></div></td></tr>';
      return;
    }
    tbody.innerHTML = data.map(function(o) {
      var actionCell = id === 'fullOrdersBody' ? '<td><button class="action-btn" onclick="trackOrderById(\'' + o.id + '\')"><i class="fas fa-truck"></i></button></td>' : '';
      return '<tr>' +
        '<td style="font-weight:600;color:var(--primary)">' + o.id + '</td>' +
        '<td>' + o.product + '</td>' +
        '<td>' + o.farmer + '</td>' +
        '<td style="font-weight:700">' + o.amount + '</td>' +
        '<td><span class="status-badge status-' + o.status.toLowerCase() + '">' + o.status + '</span></td>' +
        '<td style="color:var(--text3)">' + o.date + '</td>' +
        actionCell +
      '</tr>';
    }).join('');
  });
  updateOverviewStats();
}

function updateOverviewStats() {
  var totalOrdersEl = document.getElementById('overviewTotalOrders');
  var totalSpentEl  = document.getElementById('overviewTotalSpent');
  var wishlistEl    = document.getElementById('overviewWishlist');
  var ratingEl      = document.getElementById('overviewRating');
  if (isDemoUser) {
    if (totalOrdersEl) totalOrdersEl.textContent = '24';
    if (totalSpentEl)  totalSpentEl.textContent  = '\u20b98,420';
    if (wishlistEl)    wishlistEl.textContent     = '12';
    if (ratingEl)      ratingEl.textContent       = '4.9';
  } else {
    if (totalOrdersEl) totalOrdersEl.textContent = sampleOrders.length;
    if (totalSpentEl) {
      var spent = sampleOrders.reduce(function(s, o){ return s + parseInt(o.amount.replace(/[^\d]/g, '')); }, 0);
      totalSpentEl.textContent = spent > 0 ? '\u20b9' + spent.toLocaleString('en-IN') : '\u20b90';
    }
    if (wishlistEl) {
      var wl = JSON.parse(localStorage.getItem('ekisan_wishlist_' + user.email) || '[]');
      wishlistEl.textContent = wl.length;
    }
    if (ratingEl) ratingEl.textContent = '\u2014';
  }
}

function filterTable(input, tbodyId) {
  var val = input.value.toLowerCase();
  document.querySelectorAll('#' + tbodyId + ' tr').forEach(function(r){
    r.style.display = r.textContent.toLowerCase().includes(val) ? '' : 'none';
  });
}

// ===== TRACKING =====
function trackOrder() {
  var input = document.getElementById('trackInput');
  if (!input || !input.value.trim()) { showToast('Please enter an Order ID', 'error'); return; }
  var orderId = input.value.trim().toUpperCase();

  // Always read fresh from localStorage so farmer status updates show immediately
  var userOrders = isDemoUser
    ? sampleOrders
    : JSON.parse(localStorage.getItem('ekisan_orders_' + user.email) || '[]');

  if (userOrders.length === 0) {
    showToast('You have no orders yet. Please buy a product first!', 'info');
    document.getElementById('trackingResult').style.display = 'none';
    return;
  }

  var order = userOrders.find(function(o){ return o.id.toUpperCase() === orderId; });
  if (!order) {
    showToast('Order ID not found. Please check and try again.', 'error');
    document.getElementById('trackingResult').style.display = 'none';
    return;
  }

  renderTrackingResult(order);
}

function trackOrderById(id) {
  showPage('tracking', null);
  var input = document.getElementById('trackInput');
  if (input) input.value = id;
  trackOrder();
}

function renderTrackingResult(order) {
  var result = document.getElementById('trackingResult');
  if (!result) return;

  var statusSteps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  var currentStep = statusSteps.indexOf(order.status);
  if (currentStep === -1) currentStep = 0;

  var stepsHtml = statusSteps.map(function(step, i) {
    var done    = i < currentStep;
    var active  = i === currentStep;
    var color   = done ? 'var(--primary)' : active ? 'var(--accent)' : 'var(--border2)';
    var icon    = done ? 'fa-check-circle' : active ? 'fa-dot-circle' : 'fa-circle';
    return '<div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)">' +
      '<i class="fas ' + icon + '" style="color:' + color + ';font-size:20px;min-width:24px"></i>' +
      '<div>' +
        '<div style="font-weight:700;color:' + (active ? 'var(--accent)' : done ? 'var(--primary)' : 'var(--text3)') + '">' + step + (active ? ' (Current)' : '') + '</div>' +
        '<div style="font-size:12px;color:var(--text3)">' + (done || active ? order.date : 'Pending') + '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  result.style.display = 'block';
  result.innerHTML =
    '<div style="background:var(--surface2);border-radius:16px;padding:24px;border:1px solid var(--border)">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">' +
        '<div>' +
          '<div style="font-size:13px;color:var(--text3)">Order ID</div>' +
          '<div style="font-size:18px;font-weight:800;color:var(--primary)">' + order.id + '</div>' +
        '</div>' +
        '<span class="status-badge status-' + order.status.toLowerCase() + '">' + order.status + '</span>' +
      '</div>' +
      '<div style="margin-bottom:20px;padding:16px;background:var(--surface);border-radius:12px">' +
        '<div style="font-size:13px;color:var(--text3)">Product</div>' +
        '<div style="font-weight:700">' + order.product + '</div>' +
        '<div style="font-size:13px;color:var(--text3);margin-top:4px">Farmer: ' + order.farmer + '</div>' +
        '<div style="font-size:15px;font-weight:800;color:var(--primary);margin-top:4px">' + order.amount + '</div>' +
      '</div>' +
      '<div>' + stepsHtml + '</div>' +
    '</div>';
}

// ===== WISHLIST =====
function renderWishlist() {
  var grid = document.getElementById('wishlistGrid');
  if (!grid) return;
  var wishIds = JSON.parse(localStorage.getItem('ekisan_wishlist_' + user.email) || '[]');
  var items = allProducts.filter(function(p){ return wishIds.includes(p.id); });
  if (items.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text3)"><div style="font-size:64px">\u2764\ufe0f</div><p style="margin-top:12px">No wishlist items yet</p><a href="marketplace.html" class="btn-primary" style="margin-top:16px;display:inline-flex">Browse Products</a></div>';
    return;
  }
  grid.innerHTML = items.map(function(p) {
    return '<div class="product-card">' +
      '<div class="product-img">' + p.emoji + '</div>' +
      '<div class="product-body">' +
        '<div class="product-category">' + p.category + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-farmer"><i class="fas fa-user-circle"></i> ' + p.farmer + '</div>' +
        '<div class="product-footer">' +
          '<div><span class="product-price">\u20b9' + p.price + '</span><span class="product-unit">/' + p.unit + '</span></div>' +
          '<button class="btn-cart" onclick="addToCartDash(' + p.id + ')"><i class="fas fa-cart-plus"></i> Add</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

// ===== NOTIFICATIONS =====
function renderNotifications() {
  var list = document.getElementById('notifList');
  if (!list) return;
  var notifs = [];
  try { notifs = JSON.parse(localStorage.getItem('ekisan_customer_notifs_' + (user ? user.email : '')) || '[]'); } catch(e){}
  if (notifs.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text3)"><div style="font-size:48px;margin-bottom:12px">\ud83d\udd14</div><p>No notifications yet. They will appear here when you receive order updates.</p></div>';
    return;
  }
  list.innerHTML = notifs.map(function(n) {
    return '<div class="notif-item ' + (n.unread ? 'unread' : '') + '">' +
      '<div class="notif-icon" style="background:' + n.color + '">' + n.icon + '</div>' +
      '<div class="notif-body">' +
        '<div class="notif-title">' + n.title + '</div>' +
        '<div class="notif-desc">' + n.desc + '</div>' +
        '<div class="notif-time">' + n.time + '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

// ===== CHARTS =====
function initCharts() {
  var gc = 'rgba(255,255,255,0.05)', tc = '#a7f3d0';
  var spendCtx = document.getElementById('spendingChart');
  if (spendCtx) {
    var spendData = isDemoUser ? [1200, 1800, 1400, 2200, 1900, 2400] : [0, 0, 0, 0, 0, 0];
    new Chart(spendCtx, {
      type: 'line',
      data: {
        labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
        datasets: [{ label: 'Spending (\u20b9)', data: spendData, borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)', fill: true, tension: 0.4, pointRadius: 4 }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: tc }, grid: { color: gc } }, y: { ticks: { color: tc }, grid: { color: gc } } } }
    });
  }
  var prefCtx = document.getElementById('prefChart');
  if (prefCtx) {
    if (isDemoUser) {
      new Chart(prefCtx, {
        type: 'doughnut',
        data: {
          labels: ['Diary', 'Fruits', 'Vegetables', 'Grains', 'Others'],
          datasets: [{ data: [40, 25, 20, 10, 5], backgroundColor: ['#22c55e', '#f97316', '#3b82f6', '#8b5cf6', '#14b8a6'], borderWidth: 0 }]
        },
        options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { color: tc, padding: 12 } } }, cutout: '65%' }
      });
    } else {
      prefCtx.parentElement.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text3)"><div style="font-size:40px;margin-bottom:8px">\ud83d\udcca</div><p>No purchase data yet.<br/>Start shopping to see your preferences.</p></div>';
    }
  }
}

// ===== HELPERS =====
function todayDate() {
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}

function pushOrderToFarmer(orderId, customerName, item, status) {
  // Find which farmer this product belongs to — look up published products
  var published = [];
  try { published = JSON.parse(localStorage.getItem('ekisan_published_products') || '[]'); } catch(e) {}
  // Also check built-in allProducts for farmer email via registered users
  var registered = [];
  try { registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]'); } catch(e) {}

  // Try to find farmerEmail from published products
  var farmerEmail = null;
  var pub = published.find(function(p){ return p.name === item.name; });
  if (pub) {
    farmerEmail = pub.farmerEmail;
  } else {
    // Try matching farmer name to registered farmer accounts
    var farmerUser = registered.find(function(u){ return u.role === 'farmer' && u.name === item.farmer; });
    if (farmerUser) farmerEmail = farmerUser.email;
  }

  if (!farmerEmail) return; // built-in demo products — no real farmer account to notify

  var farmerOrders = [];
  try { farmerOrders = JSON.parse(localStorage.getItem('ekisan_farmer_orders_' + farmerEmail) || '[]'); } catch(e) {}
  farmerOrders.unshift({
    id: orderId,
    customer: customerName,
    product: item.name,
    qty: item.qty,
    amount: '\u20b9' + (item.price * item.qty),
    status: status || 'Processing',
    date: todayDate()
  });
  localStorage.setItem('ekisan_farmer_orders_' + farmerEmail, JSON.stringify(farmerOrders));

  // Also fire a notification for that farmer
  var farmerNotifs = [];
  try { farmerNotifs = JSON.parse(localStorage.getItem('ekisan_farmer_notifs_' + farmerEmail) || '[]'); } catch(e) {}
  farmerNotifs.unshift({
    icon: '\ud83d\udce6',
    color: 'rgba(34,197,94,0.1)',
    title: 'New Order Received!',
    desc: customerName + ' ordered ' + item.qty + 'x ' + item.name + ' \u2014 \u20b9' + (item.price * item.qty),
    time: 'Just now',
    unread: true,
    ts: Date.now()
  });
  localStorage.setItem('ekisan_farmer_notifs_' + farmerEmail, JSON.stringify(farmerNotifs));
}


var appliedDiscount = 0;
var validCoupons = { 'EKISAN10': 10, 'KISAN20': 20, 'FARM50': 50, 'ORGANIC15': 15 }; // percent off

function applyCoupon() {
  var input = document.getElementById('couponInput');
  var msg = document.getElementById('couponMsg');
  var code = input ? input.value.trim().toUpperCase() : '';
  if (!code) { if (msg) msg.innerHTML = '<span style="color:var(--red)">Please enter a coupon code</span>'; return; }
  var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
  if (validCoupons[code]) {
    var pct = validCoupons[code];
    appliedDiscount = Math.round(sub * pct / 100);
    var finalTotal = sub - appliedDiscount;
    var discRow = document.getElementById('discountRow');
    var discAmt = document.getElementById('discountAmt');
    var totalEl = document.getElementById('totalAmount');
    var modalTotal = document.getElementById('modalTotal');
    if (discRow) discRow.style.display = '';
    if (discAmt) discAmt.textContent = '-₹' + appliedDiscount + ' (' + pct + '% off)';
    if (totalEl) totalEl.textContent = '₹' + finalTotal;
    if (modalTotal) modalTotal.textContent = '₹' + finalTotal;
    if (msg) msg.innerHTML = '<span style="color:var(--primary)"><i class="fas fa-check-circle"></i> Coupon applied! You save ₹' + appliedDiscount + '</span>';
    showToast('Coupon ' + code + ' applied! -₹' + appliedDiscount, 'success');
  } else {
    appliedDiscount = 0;
    if (msg) msg.innerHTML = '<span style="color:var(--red)"><i class="fas fa-times-circle"></i> Invalid coupon code</span>';
  }
}


function openPayment() {
  if (cart.length === 0) { showToast('Cart is empty!', 'error'); return; }
  renderCart();
  var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
  var finalTotal = sub - appliedDiscount;
  var modalTotal = document.getElementById('modalTotal');
  if (modalTotal) modalTotal.textContent = '\u20b9' + finalTotal;
  document.getElementById('paymentModal').classList.add('open');
}
function closePayment() { document.getElementById('paymentModal').classList.remove('open'); }
function selectPayment(el) {
  el.closest('.payment-methods').querySelectorAll('.payment-method').forEach(function(m){ m.classList.remove('selected'); });
  el.classList.add('selected');
  var method = el.querySelector('span').textContent.trim();
  var btn = document.querySelector('#paymentModal .btn-primary');
  if (btn) {
    if (method === 'UPI') {
      btn.innerHTML = '<i class="fas fa-qrcode"></i> Pay via UPI (QR Scanner)';
    } else {
      btn.innerHTML = '<i class="fas fa-lock"></i> Pay Now via Razorpay';
    }
  }
}

function processPayment() {
  var selectedMethod = document.querySelector('#paymentModal .payment-method.selected span');
  var method = selectedMethod ? selectedMethod.textContent.trim() : 'Card';

  if (method === 'UPI') {
    // Build pending order data and open UPI payment page in new tab
    var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
    var finalTotal = sub - appliedDiscount;
    var tempId = 'TEMP-' + Date.now().toString().slice(-6);
    var pendingOrder = {
      tempId: tempId,
      total: finalTotal,
      items: cart.map(function(i){ return { id: i.id, name: i.name, farmer: i.farmer, price: i.price, unit: i.unit, qty: i.qty, emoji: i.emoji }; })
    };
    localStorage.setItem('ekisan_pending_upi_order', JSON.stringify(pendingOrder));
    closePayment();
    window.open('upi-payment.html', '_blank');
    return;
  }

  var btn = document.querySelector('#paymentModal .btn-primary');
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...'; btn.disabled = true; }
  setTimeout(function() {
    closePayment();
    var orderId = '#ORD-' + Date.now().toString().slice(-6);
    var newOrders = JSON.parse(localStorage.getItem('ekisan_orders_' + user.email) || '[]');
    cart.forEach(function(item) {
      var orderObj = {
        id: orderId,
        product: item.name,
        farmer: item.farmer,
        amount: '\u20b9' + (item.price * item.qty),
        status: 'Processing',
        date: todayDate()
      };
      newOrders.unshift(orderObj);
      pushOrderToFarmer(orderId, user.name || user.email, item, 'Processing');
      // Also save to MongoDB
      if (typeof EkisanAPI !== 'undefined') {
        EkisanAPI.placeOrder({
          orderId: orderId,
          customerName: user.name || user.email,
          farmerName: item.farmer,
          product: item.name,
          qty: item.qty,
          amount: '\u20b9' + (item.price * item.qty),
          status: 'Processing',
          date: todayDate()
        });
      }
    });
    localStorage.setItem('ekisan_orders_' + user.email, JSON.stringify(newOrders));
    sampleOrders = newOrders;
    cart = []; appliedDiscount = 0; saveCart();
    showToast('Order placed successfully! \ud83c\udf89', 'success');
    if (btn) { btn.innerHTML = '<i class="fas fa-lock"></i> Pay Now via Razorpay'; btn.disabled = false; }
    renderOrders();
    showPage('orders', null);
  }, 2000);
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
    var registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]');
    var idx = registered.findIndex(function(u){ return u.email === user.email; });
    if (idx !== -1) { registered[idx].photo = dataUrl; localStorage.setItem('ekisan_registered', JSON.stringify(registered)); }
    applyProfilePhoto(dataUrl);
    showToast('Profile photo updated!', 'success');
  };
  reader.readAsDataURL(file);
}

function applyProfilePhoto(dataUrl) {
  var img      = document.getElementById('profilePhotoImg');
  var initials = document.getElementById('profileAvatarInitials');
  if (img)      { img.src = dataUrl; img.style.display = 'block'; }
  if (initials) { initials.style.display = 'none'; }
  var avatarEl = document.getElementById('userAvatar');
  if (avatarEl) {
    avatarEl.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
  }
}

// ===== SAVE PROFILE =====
function saveProfile() {
  var name    = (document.getElementById('profileNameInput').value  || '').trim();
  var phone   = (document.getElementById('profilePhoneInput').value || '').trim();
  var email   = (document.getElementById('profileEmailInput').value || '').trim();
  var city    = (document.getElementById('profileCityInput')    ? document.getElementById('profileCityInput').value.trim()    : '');
  var address = (document.getElementById('profileAddressInput') ? document.getElementById('profileAddressInput').value.trim() : '');

  if (!name) { showToast('Name cannot be empty', 'error'); return; }

  user.name = name; user.phone = phone; user.email = email;
  if (city)    user.city    = city;
  if (address) user.address = address;
  localStorage.setItem('ekisan_user', JSON.stringify(user));

  var registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]');
  var idx = registered.findIndex(function(u){ return u.email === email || u.email === user.email; });
  if (idx !== -1) {
    registered[idx].name = name; registered[idx].phone = phone;
    registered[idx].city = city; registered[idx].address = address;
    localStorage.setItem('ekisan_registered', JSON.stringify(registered));
  }

  var nameEl = document.getElementById('userName');
  var profileH3 = document.getElementById('profileName');
  if (nameEl)    nameEl.textContent    = name;
  if (profileH3) profileH3.textContent = name;

  if (!user.photo) {
    var initials = name.split(' ').map(function(w){ return w[0]; }).join('').substring(0,2).toUpperCase();
    var initialsEl = document.getElementById('profileAvatarInitials');
    if (initialsEl) initialsEl.textContent = initials;
    var avatarEl = document.getElementById('userAvatar');
    if (avatarEl && !avatarEl.querySelector('img')) avatarEl.textContent = initials;
  }
  showToast('Profile updated successfully!', 'success');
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
  var icons  = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  var colors = { success: 'var(--primary)', error: 'var(--red)', info: 'var(--accent)' };
  toast.innerHTML = '<i class="fas ' + icons[type] + '" style="color:' + colors[type] + '"></i>' + msg;
  container.appendChild(toast);
  setTimeout(function(){ toast.remove(); }, 3500);
}

// ===== DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', function() {
  if (!user) return;

  // Sidebar user info
  var nameEl   = document.getElementById('userName');
  var emailEl  = document.getElementById('userEmail');
  var avatarEl = document.getElementById('userAvatar');
  if (nameEl)  nameEl.textContent  = user.name;
  if (emailEl) emailEl.textContent = user.email;
  var initials = user.name.split(' ').map(function(w){ return w[0]; }).join('').substring(0, 2).toUpperCase();
  if (avatarEl) avatarEl.textContent = initials;

  // Profile form
  var profileName  = document.getElementById('profileNameInput');
  var profilePhone = document.getElementById('profilePhoneInput');
  var profileEmail = document.getElementById('profileEmailInput');
  var profileCity  = document.getElementById('profileCityInput');
  var profileAddr  = document.getElementById('profileAddressInput');
  if (profileName)  profileName.value  = user.name    || '';
  if (profilePhone) profilePhone.value = user.phone   || '';
  if (profileEmail) profileEmail.value = user.email   || '';
  if (profileCity)  profileCity.value  = user.city    || '';
  if (profileAddr)  profileAddr.value  = user.address || '';

  var profileNameH3 = document.getElementById('profileName');
  if (profileNameH3) profileNameH3.textContent = user.name;

  // Load photo or initials
  if (user.photo) {
    applyProfilePhoto(user.photo);
    if (avatarEl) avatarEl.innerHTML = '<img src="' + user.photo + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
  } else {
    var initialsEl = document.getElementById('profileAvatarInitials');
    if (initialsEl) initialsEl.textContent = initials;
    var profileAvatar = document.getElementById('profileAvatar');
    if (profileAvatar && !profileAvatar.querySelector('img')) profileAvatar.textContent = initials;
    if (avatarEl) avatarEl.textContent = initials;
  }

  // Chatbot welcome
  var welcomeEl = document.getElementById('chatbotWelcome');
  if (welcomeEl) {
    var firstName = user.name.split(' ')[0];
    welcomeEl.innerHTML = 'Hi ' + firstName + '! \ud83d\udc4b Looking for fresh farm products?' +
      '<div class="quick-replies">' +
        '<button onclick="quickReply(\'best diary products\')">\ud83e\udd5b Diary</button>' +
        '<button onclick="quickReply(\'organic vegetables\')">\ud83e\udd66 Organic</button>' +
        '<button onclick="quickReply(\'seasonal fruits\')">\ud83c\udf4e Fruits</button>' +
      '</div>';
  }

  renderCart();
  renderBrowse();
  renderOrders();
  renderNotifications();
  initCharts();
  saveCart();
});
