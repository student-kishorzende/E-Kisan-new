// ===== E-Kisan ADMIN DASHBOARD =====
(function () {
  var saved = localStorage.getItem('ekisan_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

var adminUser = null;
try { adminUser = JSON.parse(localStorage.getItem('ekisan_user')); } catch(e){}
if (!adminUser || adminUser.role !== 'admin') { window.location.href = 'auth.html'; }

var isDemoAdmin = adminUser && adminUser.email === 'admin@ekisan.com';

// ===== DEMO DATA =====
var demoFarmers = [
  { name:'Ramesh Singh', email:'farmer@ekisan.com', location:'Punjab', products:24, revenue:'₹1,24,500', rating:4.8, status:'Verified', joined:'12 Jan 2024' },
  { name:'Suresh Patel', email:'suresh@demo.com', location:'Gujarat', products:18, revenue:'₹89,200', rating:4.6, status:'Verified', joined:'5 Feb 2024' },
  { name:'Anita Devi', email:'anita@demo.com', location:'Haryana', products:12, revenue:'₹56,800', rating:4.5, status:'Verified', joined:'20 Feb 2024' },
  { name:'Mohan Yadav', email:'mohan@demo.com', location:'UP', products:9, revenue:'₹34,100', rating:4.2, status:'Pending', joined:'1 Mar 2024' },
  { name:'Kavita Sharma', email:'kavita@demo.com', location:'Rajasthan', products:15, revenue:'₹72,300', rating:4.7, status:'Verified', joined:'10 Mar 2024' },
  { name:'Raju Nair', email:'raju@demo.com', location:'Kerala', products:7, revenue:'₹28,900', rating:4.1, status:'Pending', joined:'18 Mar 2024' },
  { name:'Priya Reddy', email:'priya.r@demo.com', location:'Telangana', products:11, revenue:'₹47,600', rating:4.4, status:'Verified', joined:'25 Mar 2024' },
  { name:'Vikram Joshi', email:'vikram@demo.com', location:'Maharashtra', products:20, revenue:'₹98,400', rating:4.9, status:'Verified', joined:'2 Apr 2024' },
  { name:'Sunita Kumari', email:'sunita@demo.com', location:'Bihar', products:6, revenue:'₹22,100', rating:3.9, status:'Rejected', joined:'8 Apr 2024' },
  { name:'Deepak Verma', email:'deepak@demo.com', location:'MP', products:13, revenue:'₹61,700', rating:4.3, status:'Verified', joined:'15 Apr 2024' },
  { name:'Geeta Bai', email:'geeta@demo.com', location:'Chhattisgarh', products:8, revenue:'₹31,200', rating:4.0, status:'Pending', joined:'22 Apr 2024' },
  { name:'Harish Kumar', email:'harish@demo.com', location:'Karnataka', products:16, revenue:'₹78,500', rating:4.6, status:'Verified', joined:'30 Apr 2024' }
];
var demoCustomers = [
  { name:'Priya Kapoor', email:'customer@ekisan.com', orders:14, spent:'₹18,400', joined:'15 Jan 2024', status:'Active' },
  { name:'Amit Sharma', email:'amit@demo.com', orders:8, spent:'₹9,200', joined:'20 Jan 2024', status:'Active' },
  { name:'Neha Gupta', email:'neha@demo.com', orders:22, spent:'₹31,600', joined:'1 Feb 2024', status:'Active' },
  { name:'Rohit Mehta', email:'rohit@demo.com', orders:5, spent:'₹4,800', joined:'10 Feb 2024', status:'Active' },
  { name:'Sonal Jain', email:'sonal@demo.com', orders:17, spent:'₹24,100', joined:'18 Feb 2024', status:'Active' },
  { name:'Karan Singh', email:'karan@demo.com', orders:3, spent:'₹2,700', joined:'5 Mar 2024', status:'Inactive' },
  { name:'Pooja Tiwari', email:'pooja@demo.com', orders:11, spent:'₹14,300', joined:'12 Mar 2024', status:'Active' },
  { name:'Manish Agarwal', email:'manish@demo.com', orders:19, spent:'₹27,800', joined:'20 Mar 2024', status:'Active' }
];
var demoOrders = [
  { id:'EK-001', customerName:'Priya Kapoor', customerEmail:'customer@ekisan.com', product:'Organic Wheat', farmer:'Ramesh Singh', amount:'₹1,200', status:'Delivered', date:'12 Jan 2024' },
  { id:'EK-002', customerName:'Amit Sharma', customerEmail:'amit@demo.com', product:'Basmati Rice', farmer:'Suresh Patel', amount:'₹2,400', status:'Delivered', date:'15 Jan 2024' },
  { id:'EK-003', customerName:'Neha Gupta', customerEmail:'neha@demo.com', product:'Fresh Tomatoes', farmer:'Anita Devi', amount:'₹450', status:'Delivered', date:'20 Jan 2024' },
  { id:'EK-004', customerName:'Rohit Mehta', customerEmail:'rohit@demo.com', product:'Mustard Oil', farmer:'Kavita Sharma', amount:'₹890', status:'Processing', date:'25 Jan 2024' },
  { id:'EK-005', customerName:'Sonal Jain', customerEmail:'sonal@demo.com', product:'Organic Turmeric', farmer:'Vikram Joshi', amount:'₹680', status:'Delivered', date:'1 Feb 2024' },
  { id:'EK-006', customerName:'Karan Singh', customerEmail:'karan@demo.com', product:'Desi Ghee', farmer:'Priya Reddy', amount:'₹1,800', status:'Cancelled', date:'5 Feb 2024' },
  { id:'EK-007', customerName:'Pooja Tiwari', customerEmail:'pooja@demo.com', product:'Mango Pulp', farmer:'Deepak Verma', amount:'₹560', status:'Delivered', date:'10 Feb 2024' },
  { id:'EK-008', customerName:'Manish Agarwal', customerEmail:'manish@demo.com', product:'Groundnut Oil', farmer:'Harish Kumar', amount:'₹1,100', status:'Pending', date:'15 Feb 2024' },
  { id:'EK-009', customerName:'Priya Kapoor', customerEmail:'customer@ekisan.com', product:'Organic Jaggery', farmer:'Ramesh Singh', amount:'₹340', status:'Delivered', date:'20 Feb 2024' },
  { id:'EK-010', customerName:'Neha Gupta', customerEmail:'neha@demo.com', product:'Chilli Powder', farmer:'Anita Devi', amount:'₹290', status:'Processing', date:'25 Feb 2024' }
];
var demoProducts = [
  { id:'P001', name:'Organic Wheat', farmer:'Ramesh Singh', category:'Grains', price:'₹45/kg', stock:'500 kg', status:'Approved' },
  { id:'P002', name:'Basmati Rice', farmer:'Suresh Patel', category:'Grains', price:'₹120/kg', stock:'200 kg', status:'Approved' },
  { id:'P003', name:'Fresh Tomatoes', farmer:'Anita Devi', category:'Vegetables', price:'₹30/kg', stock:'100 kg', status:'Approved' },
  { id:'P004', name:'Mustard Oil', farmer:'Kavita Sharma', category:'Oils', price:'₹180/L', stock:'50 L', status:'Pending' },
  { id:'P005', name:'Organic Turmeric', farmer:'Vikram Joshi', category:'Spices', price:'₹340/kg', stock:'30 kg', status:'Approved' },
  { id:'P006', name:'Desi Ghee', farmer:'Priya Reddy', category:'Diary', price:'₹600/kg', stock:'20 kg', status:'Approved' },
  { id:'P007', name:'Mango Pulp', farmer:'Deepak Verma', category:'Fruits', price:'₹140/kg', stock:'80 kg', status:'Pending' },
  { id:'P008', name:'Groundnut Oil', farmer:'Harish Kumar', category:'Oils', price:'₹220/L', stock:'40 L', status:'Approved' },
  { id:'P009', name:'Organic Jaggery', farmer:'Ramesh Singh', category:'Sweeteners', price:'₹85/kg', stock:'150 kg', status:'Approved' },
  { id:'P010', name:'Chilli Powder', farmer:'Anita Devi', category:'Spices', price:'₹290/kg', stock:'25 kg', status:'Pending' }
];

// ===== REAL DATA HELPERS =====
function getRegistered() {
  try { return JSON.parse(localStorage.getItem('ekisan_registered') || '[]'); } catch(e) { return []; }
}
function getAllOrders() {
  var all = [];
  var registered = getRegistered();
  registered.filter(function(u){ return u.role === 'customer'; }).forEach(function(u) {
    try {
      var orders = JSON.parse(localStorage.getItem('ekisan_orders_' + u.email) || '[]');
      orders.forEach(function(o){ all.push(Object.assign({}, o, { customerName: u.name, customerEmail: u.email })); });
    } catch(e){}
  });
  if (isDemoAdmin) {
    demoOrders.forEach(function(o) {
      if (!all.find(function(x){ return x.id === o.id; })) all.push(o);
    });
  }
  return all;
}
function getFarmerStats(farmerName) {
  // Count published products for this farmer
  var products = 0;
  try {
    var published = JSON.parse(localStorage.getItem('ekisan_published_products') || '[]');
    products = published.filter(function(p){ return p.farmerName === farmerName; }).length;
  } catch(e){}
  // Sum revenue from all customer orders for this farmer
  var revenue = 0;
  try {
    var registered = getRegistered();
    registered.filter(function(u){ return u.role === 'customer'; }).forEach(function(u){
      try {
        var orders = JSON.parse(localStorage.getItem('ekisan_orders_' + u.email) || '[]');
        orders.forEach(function(o){
          if ((o.farmer || '') === farmerName || (o.items && o.items.some(function(i){ return (i.farmer||'') === farmerName; }))) {
            var amt = parseInt((o.amount||'0').replace(/[^\d]/g,'') || 0);
            revenue += amt;
          }
        });
      } catch(e){}
    });
  } catch(e){}
  return { products: products, revenue: revenue > 0 ? '\u20B9' + revenue.toLocaleString('en-IN') : '\u20B90' };
}

function getRealFarmers() {
  var reg = getRegistered().filter(function(u){ return u.role === 'farmer'; });
  if (!isDemoAdmin) return reg.map(function(u){
    var stats = getFarmerStats(u.name);
    return { name:u.name, email:u.email, location:u.location||'India', products:stats.products, revenue:stats.revenue, rating:0, status:u.farmerStatus||'Pending', joined:u.joinedDate||'Recently' };
  });
  var merged = demoFarmers.slice();
  reg.forEach(function(u){
    if (!merged.find(function(f){ return f.email===u.email; })) {
      var stats = getFarmerStats(u.name);
      merged.push({ name:u.name, email:u.email, location:u.location||'India', products:stats.products, revenue:stats.revenue, rating:0, status:u.farmerStatus||'Pending', joined:u.joinedDate||'Recently' });
    }
  });
  return merged;
}
function getRealCustomers() {
  var reg = getRegistered().filter(function(u){ return u.role === 'customer'; });
  if (!isDemoAdmin) return reg.map(function(u){
    var orders = [];
    try { orders = JSON.parse(localStorage.getItem('ekisan_orders_' + u.email) || '[]'); } catch(e){}
    var spent = orders.reduce(function(s,o){ return s + parseInt((o.amount||'0').replace(/[^\d]/g,'')||0); },0);
    return { name:u.name, email:u.email, orders:orders.length, spent:spent>0?'₹'+spent.toLocaleString('en-IN'):'₹0', joined:u.joinedDate||'Recently', status:'Active' };
  });
  var merged = demoCustomers.slice();
  reg.forEach(function(u){
    if (!merged.find(function(c){ return c.email===u.email; })){
      var orders = [];
      try { orders = JSON.parse(localStorage.getItem('ekisan_orders_' + u.email) || '[]'); } catch(e){}
      var spent = orders.reduce(function(s,o){ return s + parseInt((o.amount||'0').replace(/[^\d]/g,'')||0); },0);
      merged.push({ name:u.name, email:u.email, orders:orders.length, spent:spent>0?'₹'+spent.toLocaleString('en-IN'):'₹0', joined:u.joinedDate||'Recently', status:'Active' });
    }
  });
  return merged;
}

// ===== PAGE NAVIGATION =====
function showPage(id, btn) {
  document.querySelectorAll('.page-section').forEach(function(s){ s.classList.remove('active'); });
  var page = document.getElementById('page-' + id);
  if (page) page.classList.add('active');
  document.querySelectorAll('.sidebar-link').forEach(function(l){ l.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  var titles = { overview:'Dashboard', analytics:'Analytics', farmers:'Farmers', customers:'Customers', products:'Products', orders:'Orders', reports:'Reports', settings:'Settings', profile:'Profile' };
  var titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = titles[id] || id;
  if (id === 'farmers') renderFarmers();
  if (id === 'customers') renderCustomers();
  if (id === 'products') renderProducts();
  if (id === 'orders') renderOrders();
  if (id === 'analytics') initAnalyticsCharts();
}

// ===== OVERVIEW STATS =====
function updateOverviewStats() {
  var farmers = getRealFarmers();
  var customers = getRealCustomers();
  var orders = getAllOrders();
  var products = isDemoAdmin ? demoProducts : [];

  var totalRevenue = orders.reduce(function(s,o){
    return s + parseInt((o.amount||'0').replace(/[^\d]/g,'')||0);
  }, 0);

  var revenueStr = totalRevenue > 0 ? '₹' + totalRevenue.toLocaleString('en-IN') : '₹0';
  var el = function(id){ return document.getElementById(id); };
  if (el('overviewRevenue')) el('overviewRevenue').textContent = revenueStr;
  if (el('statRevenue')) el('statRevenue').textContent = revenueStr;
  if (el('overviewFarmersCount')) el('overviewFarmersCount').textContent = farmers.length;
  if (el('overviewCustomersCount')) el('overviewCustomersCount').textContent = customers.length;
  if (el('overviewOrdersToday')) el('overviewOrdersToday').textContent = orders.length;
  if (el('statOrders')) el('statOrders').textContent = orders.length;
  if (el('statUsers')) el('statUsers').textContent = farmers.length + customers.length;
  if (el('statProducts')) el('statProducts').textContent = products.length;

  // Sidebar badges
  var pendingFarmers = farmers.filter(function(f){ return f.status === 'Pending'; }).length;
  var pendingProducts = products.filter(function(p){ return p.status === 'Pending'; }).length;
  if (el('farmerBadge')) el('farmerBadge').textContent = pendingFarmers || '';
  if (el('productBadge')) el('productBadge').textContent = pendingProducts || '';

  renderRecentOrders(orders);
}

function renderRecentOrders(orders) {
  var tbody = document.getElementById('recentOrdersBody');
  if (!tbody) return;
  var recent = orders.slice(-8).reverse();
  if (recent.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:32px">No orders yet</td></tr>';
    return;
  }
  tbody.innerHTML = recent.map(function(o){
    var sc = { Delivered:'status-delivered', Processing:'status-processing', Pending:'status-pending', Cancelled:'status-cancelled' };
    return '<tr><td><code style="font-size:12px">' + (o.id||'—') + '</code></td><td>' + (o.customerName||'—') + '</td><td>' + (o.product||o.items&&o.items[0]&&o.items[0].name||'—') + '</td><td>' + (o.farmer||'—') + '</td><td style="color:var(--primary);font-weight:700">' + (o.amount||'—') + '</td><td><span class="status-badge ' + (sc[o.status]||'') + '">' + (o.status||'—') + '</span></td><td style="color:var(--text3);font-size:12px">' + (o.date||'—') + '</td></tr>';
  }).join('');
}

// ===== FARMERS =====
function renderFarmers() {
  var tbody = document.getElementById('farmersBody');
  if (!tbody) return;
  var filter = (document.getElementById('farmerStatusFilter')||{}).value || '';
  var farmers = getRealFarmers();
  if (filter) farmers = farmers.filter(function(f){ return f.status === filter; });
  if (farmers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:32px">No farmers registered yet</td></tr>';
    return;
  }
  tbody.innerHTML = farmers.map(function(f){
    var sc = { Verified:'status-delivered', Pending:'status-pending', Rejected:'status-cancelled' };
    var initials = f.name.split(' ').map(function(w){ return w[0]; }).join('').toUpperCase().slice(0,2);
    var actions = '';
    if (f.status !== 'Verified') actions += '<button class="verify-btn" onclick="verifyFarmer(\'' + f.email + '\')">Verify</button> ';
    if (f.status !== 'Rejected') actions += '<button class="reject-btn" onclick="rejectFarmer(\'' + f.email + '\')">Reject</button>';
    return '<tr><td><div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff">' + initials + '</div><div><div style="font-weight:600">' + f.name + '</div><div style="font-size:12px;color:var(--text3)">' + f.email + '</div></div></div></td><td>' + f.location + '</td><td>' + f.products + '</td><td style="color:var(--primary);font-weight:700">' + f.revenue + '</td><td>' + (f.rating > 0 ? '⭐ ' + f.rating : '—') + '</td><td><span class="status-badge ' + (sc[f.status]||'') + '">' + f.status + '</span></td><td>' + actions + '</td></tr>';
  }).join('');
}

function verifyFarmer(email) {
  var reg = getRegistered();
  var idx = reg.findIndex(function(u){ return u.email === email; });
  if (idx > -1) { reg[idx].farmerStatus = 'Verified'; localStorage.setItem('ekisan_registered', JSON.stringify(reg)); }
  // Also update demo array in memory
  var df = demoFarmers.find(function(f){ return f.email === email; });
  if (df) df.status = 'Verified';
  renderFarmers();
  updateOverviewStats();
  showToast('Farmer verified successfully!', 'success');
}

function rejectFarmer(email) {
  var reg = getRegistered();
  var idx = reg.findIndex(function(u){ return u.email === email; });
  if (idx > -1) { reg[idx].farmerStatus = 'Rejected'; localStorage.setItem('ekisan_registered', JSON.stringify(reg)); }
  var df = demoFarmers.find(function(f){ return f.email === email; });
  if (df) df.status = 'Rejected';
  renderFarmers();
  updateOverviewStats();
  showToast('Farmer rejected.', 'error');
}

// ===== CUSTOMERS =====
function renderCustomers() {
  var tbody = document.getElementById('customersBody');
  if (!tbody) return;
  var customers = getRealCustomers();
  if (customers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:32px">No customers registered yet</td></tr>';
    return;
  }
  tbody.innerHTML = customers.map(function(c){
    var initials = c.name.split(' ').map(function(w){ return w[0]; }).join('').toUpperCase().slice(0,2);
    return '<tr><td><div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--accent));display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff">' + initials + '</div><div style="font-weight:600">' + c.name + '</div></div></td><td style="color:var(--text3);font-size:13px">' + c.email + '</td><td>' + c.orders + '</td><td style="color:var(--primary);font-weight:700">' + c.spent + '</td><td style="color:var(--text3);font-size:12px">' + c.joined + '</td><td><span class="status-badge ' + (c.status==='Active'?'status-delivered':'status-cancelled') + '">' + c.status + '</span></td><td><button class="verify-btn" onclick="showToast(\'Customer details viewed\',\'info\')">View</button></td></tr>';
  }).join('');
}

// ===== PRODUCTS =====
var allProductsData = [];
function renderProducts() {
  var tbody = document.getElementById('productsBody');
  if (!tbody) return;
  allProductsData = isDemoAdmin ? demoProducts.slice() : [];
  if (allProductsData.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:32px">No products listed yet</td></tr>';
    return;
  }
  renderProductRows(allProductsData);
}
function renderProductRows(products) {
  var tbody = document.getElementById('productsBody');
  if (!tbody) return;
  tbody.innerHTML = products.map(function(p){
    var sc = { Approved:'status-delivered', Pending:'status-pending', Rejected:'status-cancelled' };
    var actions = '';
    if (p.status !== 'Approved') actions += '<button class="verify-btn" onclick="approveProduct(\'' + p.id + '\')">Approve</button> ';
    if (p.status !== 'Rejected') actions += '<button class="reject-btn" onclick="rejectProduct(\'' + p.id + '\')">Reject</button>';
    return '<tr><td style="font-weight:600">' + p.name + '</td><td>' + p.farmer + '</td><td>' + p.category + '</td><td style="color:var(--primary);font-weight:700">' + p.price + '</td><td>' + p.stock + '</td><td><span class="status-badge ' + (sc[p.status]||'') + '">' + p.status + '</span></td><td>' + actions + '</td></tr>';
  }).join('');
}
function filterProductsByStatus(val) {
  var filtered = val ? allProductsData.filter(function(p){ return p.status === val; }) : allProductsData;
  renderProductRows(filtered);
}
function approveProduct(id) {
  var p = demoProducts.find(function(x){ return x.id === id; });
  if (p) p.status = 'Approved';
  renderProducts(); updateOverviewStats();
  showToast('Product approved!', 'success');
}
function rejectProduct(id) {
  var p = demoProducts.find(function(x){ return x.id === id; });
  if (p) p.status = 'Rejected';
  renderProducts(); updateOverviewStats();
  showToast('Product rejected.', 'error');
}

// ===== ORDERS =====
var allOrdersData = [];
function renderOrders() {
  var orders = getAllOrders();
  allOrdersData = orders;
  var pending = orders.filter(function(o){ return o.status === 'Pending'; }).length;
  var processing = orders.filter(function(o){ return o.status === 'Processing'; }).length;
  var delivered = orders.filter(function(o){ return o.status === 'Delivered'; }).length;
  var cancelled = orders.filter(function(o){ return o.status === 'Cancelled'; }).length;
  var el = function(id){ return document.getElementById(id); };
  if (el('pendingCount')) el('pendingCount').textContent = pending;
  if (el('processingCount')) el('processingCount').textContent = processing;
  if (el('deliveredCount')) el('deliveredCount').textContent = delivered;
  if (el('cancelledCount')) el('cancelledCount').textContent = cancelled;
  renderOrderRows(orders);
}
function renderOrderRows(orders) {
  var tbody = document.getElementById('allOrdersBody');
  if (!tbody) return;
  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--text3);padding:32px">No orders yet</td></tr>';
    return;
  }
  tbody.innerHTML = orders.slice().reverse().map(function(o){
    var sc = { Delivered:'status-delivered', Processing:'status-processing', Pending:'status-pending', Cancelled:'status-cancelled' };
    return '<tr><td><code style="font-size:12px">' + (o.id||'—') + '</code></td><td>' + (o.customerName||'—') + '</td><td>' + (o.product||o.items&&o.items[0]&&o.items[0].name||'—') + '</td><td>' + (o.farmer||'—') + '</td><td style="color:var(--primary);font-weight:700">' + (o.amount||'—') + '</td><td><span class="status-badge ' + (sc[o.status]||'') + '">' + (o.status||'—') + '</span></td><td style="color:var(--text3);font-size:12px">' + (o.date||'—') + '</td><td><button class="verify-btn" onclick="showToast(\'Order viewed\',\'info\')">View</button></td></tr>';
  }).join('');
}
function filterOrdersByStatus(val) {
  var filtered = val ? allOrdersData.filter(function(o){ return o.status === val; }) : allOrdersData;
  renderOrderRows(filtered);
}

// ===== CHARTS =====
var revenueChartInst = null, userChartInst = null;
function initCharts() {
  var orders = getAllOrders();
  var farmers = getRealFarmers();
  var customers = getRealCustomers();

  // Revenue bar chart
  var revenueCtx = document.getElementById('revenueChart');
  if (!revenueCtx) return;
  var labels, data;
  if (isDemoAdmin) {
    labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    data = [12400, 18900, 9800, 24100, 16700, 31200, 22800];
  } else {
    labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    data = [0,0,0,0,0,0,0];
    orders.forEach(function(o){
      var amt = parseInt((o.amount||'0').replace(/[^\d]/g,'')||0);
      data[6] += amt;
    });
  }
  if (revenueChartInst) revenueChartInst.destroy();
  revenueChartInst = new Chart(revenueCtx, {
    type: 'bar',
    data: { labels: labels, datasets: [{ label: 'Revenue (₹)', data: data, backgroundColor: 'rgba(34,197,94,0.7)', borderRadius: 8 }] },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { ticks: { color: '#888' }, grid: { display: false } } } }
  });

  // User donut chart
  var userCtx = document.getElementById('userChart');
  if (!userCtx) return;
  if (userChartInst) userChartInst.destroy();
  userChartInst = new Chart(userCtx, {
    type: 'doughnut',
    data: { labels: ['Farmers','Customers'], datasets: [{ data: [farmers.length || (isDemoAdmin?12:0), customers.length || (isDemoAdmin?8:0)], backgroundColor: ['rgba(34,197,94,0.8)','rgba(59,130,246,0.8)'], borderWidth: 0 }] },
    options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { color: '#aaa', padding: 16 } } }, cutout: '65%' }
  });
}

var revenueData = {
  week:  { labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], data:[12400,18900,9800,24100,16700,31200,22800] },
  month: { labels:['W1','W2','W3','W4'], data:[84200,112400,98700,134600] },
  year:  { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], data:[124000,98000,145000,167000,189000,212000,198000,234000,256000,278000,301000,345000] }
};
function switchRevenueChart(period, btn) {
  document.querySelectorAll('.chart-tab').forEach(function(t){ t.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  if (!revenueChartInst) return;
  var d = isDemoAdmin ? revenueData[period] : { labels: revenueData[period].labels, data: revenueData[period].labels.map(function(){ return 0; }) };
  revenueChartInst.data.labels = d.labels;
  revenueChartInst.data.datasets[0].data = d.data;
  revenueChartInst.update();
}

var growthChartInst = null, catChartInst = null;
function initAnalyticsCharts() {
  var orders = getAllOrders();
  var farmers = getRealFarmers();
  var customers = getRealCustomers();
  var totalUsers = farmers.length + customers.length;
  var verifiedFarmers = farmers.filter(function(f){ return f.status === 'Verified'; }).length;
  var totalRevenue = orders.reduce(function(s,o){ return s + parseInt((o.amount||'0').replace(/[^\d]/g,'')||0); },0);
  var avgOrder = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

  // Update stat cards
  var el = function(id){ return document.getElementById(id); };
  if (el('analyticsTotalUsers')) el('analyticsTotalUsers').textContent = totalUsers;
  if (el('analyticsTotalOrders')) el('analyticsTotalOrders').textContent = orders.length;
  if (el('analyticsVerifiedFarmers')) el('analyticsVerifiedFarmers').textContent = verifiedFarmers;
  if (el('analyticsAvgOrder')) el('analyticsAvgOrder').textContent = '₹' + avgOrder.toLocaleString('en-IN');

  // Build monthly user growth from joinedDate in registered list
  var reg = getRegistered();
  var monthLabels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var growthData = new Array(12).fill(0);
  reg.forEach(function(u){
    if (u.joinedDate) {
      var d = new Date(u.joinedDate);
      if (!isNaN(d)) growthData[d.getMonth()] += 1;
    }
  });
  // cumulative
  for (var i = 1; i < 12; i++) growthData[i] += growthData[i-1];

  // Order status split for pie
  var statusCounts = { Pending:0, Processing:0, Delivered:0, Cancelled:0 };
  orders.forEach(function(o){ if (statusCounts[o.status] !== undefined) statusCounts[o.status]++; });

  // Growth chart
  var gCtx = document.getElementById('growthChart');
  if (gCtx) {
    if (growthChartInst) growthChartInst.destroy();
    growthChartInst = new Chart(gCtx, {
      type: 'line',
      data: {
        labels: monthLabels,
        datasets: [{
          label: 'Total Users',
          data: growthData,
          borderColor: 'rgba(34,197,94,1)',
          backgroundColor: 'rgba(34,197,94,0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: 'rgba(34,197,94,1)'
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { color:'#888', precision:0 }, grid: { color:'rgba(255,255,255,0.05)' } },
          x: { ticks: { color:'#888' }, grid: { display:false } }
        }
      }
    });
  }

  // Order status pie chart
  var cCtx = document.getElementById('catSalesChart');
  if (cCtx) {
    if (catChartInst) catChartInst.destroy();
    catChartInst = new Chart(cCtx, {
      type: 'doughnut',
      data: {
        labels: ['Pending','Processing','Delivered','Cancelled'],
        datasets: [{
          data: [statusCounts.Pending, statusCounts.Processing, statusCounts.Delivered, statusCounts.Cancelled],
          backgroundColor: ['rgba(245,158,11,0.8)','rgba(59,130,246,0.8)','rgba(34,197,94,0.8)','rgba(239,68,68,0.8)'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position:'bottom', labels: { color:'#aaa', padding:14 } } },
        cutout: '60%'
      }
    });
  }
}

// ===== REPORTS — PDF via window.print() =====
function downloadReport(type) {
  var orders = getAllOrders();
  var farmers = getRealFarmers();
  var customers = getRealCustomers();
  var date = new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });
  var totalRevenue = orders.reduce(function(s,o){ return s + parseInt((o.amount||'0').replace(/[^\d]/g,'')||0); },0);

  var content = '';
  var title = '';

  if (type === 'revenue') {
    title = 'Revenue Report';
    var rows = orders.map(function(o){
      return '<tr><td>' + (o.id||'—') + '</td><td>' + (o.customerName||'—') + '</td><td>' + (o.product||'—') + '</td><td>' + (o.amount||'—') + '</td><td>' + (o.status||'—') + '</td><td>' + (o.date||'—') + '</td></tr>';
    }).join('');
    content = '<h3>Total Revenue: ₹' + totalRevenue.toLocaleString('en-IN') + '</h3><table border="1" cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;margin-top:16px"><thead><tr style="background:#22c55e;color:#fff"><th>Order ID</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead><tbody>' + rows + '</tbody></table>';
  } else if (type === 'farmers') {
    title = 'Farmer Report';
    var rows = farmers.map(function(f){
      return '<tr><td>' + f.name + '</td><td>' + f.email + '</td><td>' + f.location + '</td><td>' + f.products + '</td><td>' + f.revenue + '</td><td>' + f.status + '</td><td>' + f.joined + '</td></tr>';
    }).join('');
    content = '<h3>Total Farmers: ' + farmers.length + '</h3><table border="1" cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;margin-top:16px"><thead><tr style="background:#22c55e;color:#fff"><th>Name</th><th>Email</th><th>Location</th><th>Products</th><th>Revenue</th><th>Status</th><th>Joined</th></tr></thead><tbody>' + rows + '</tbody></table>';
  } else if (type === 'orders') {
    title = 'Order Report';
    var rows = orders.map(function(o){
      return '<tr><td>' + (o.id||'—') + '</td><td>' + (o.customerName||'—') + '</td><td>' + (o.product||'—') + '</td><td>' + (o.farmer||'—') + '</td><td>' + (o.amount||'—') + '</td><td>' + (o.status||'—') + '</td><td>' + (o.date||'—') + '</td></tr>';
    }).join('');
    content = '<h3>Total Orders: ' + orders.length + '</h3><table border="1" cellpadding="8" cellspacing="0" style="width:100%;border-collapse:collapse;margin-top:16px"><thead><tr style="background:#22c55e;color:#fff"><th>Order ID</th><th>Customer</th><th>Product</th><th>Farmer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  var logoSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="52" height="52"><path d="M100 20 C85 40 78 70 80 100 C82 115 90 125 100 130 C110 125 118 115 120 100 C122 70 115 40 100 20Z" fill="#3d5a1e"/><line x1="100" y1="130" x2="100" y2="155" stroke="#1a2a0a" stroke-width="3"/><circle cx="100" cy="108" r="4" fill="#1a2a0a"/><path d="M100 130 C80 110 50 100 30 105 C25 115 35 130 55 135 C70 138 88 135 100 130Z" fill="#3d5a1e"/><line x1="100" y1="130" x2="45" y2="118" stroke="#1a2a0a" stroke-width="2.5"/><circle cx="48" cy="119" r="4" fill="#1a2a0a"/><path d="M100 130 C120 110 150 100 170 105 C175 115 165 130 145 135 C130 138 112 135 100 130Z" fill="#3d5a1e"/><line x1="100" y1="130" x2="155" y2="118" stroke="#1a2a0a" stroke-width="2.5"/><circle cx="152" cy="119" r="4" fill="#1a2a0a"/><path d="M55 160 Q70 153 85 160 Q100 167 115 160 Q130 153 145 160" fill="none" stroke="#3d5a1e" stroke-width="3" stroke-linecap="round"/><path d="M60 172 Q75 165 90 172 Q105 179 120 172 Q135 165 140 172" fill="none" stroke="#3d5a1e" stroke-width="3" stroke-linecap="round"/></svg>';

  var win = window.open('', '_blank');
  win.document.write('<!DOCTYPE html><html><head><title>E-Kisan \u2013 ' + title + '</title><style>body{font-family:Arial,sans-serif;padding:40px;color:#111;position:relative}h1{color:#16a34a;margin:0 0 2px}h2{color:#555;font-size:15px;margin:0}table{font-size:13px;width:100%;border-collapse:collapse;margin-top:16px}td,th{padding:8px 12px;border:1px solid #ddd}thead tr{background:#16a34a;color:#fff}tr:nth-child(even){background:#f6fdf6}.watermark{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-35deg);font-size:90px;font-weight:900;color:rgba(34,197,94,0.07);white-space:nowrap;pointer-events:none;z-index:0}.content{position:relative;z-index:1}.header-bar{display:flex;align-items:center;gap:18px;padding-bottom:18px;border-bottom:3px solid #16a34a;margin-bottom:20px}.logo-box{background:#f0fdf4;border:2px solid #bbf7d0;border-radius:14px;padding:6px;display:flex;align-items:center;justify-content:center}.brand-name{font-size:26px;font-weight:900;color:#16a34a;letter-spacing:-0.5px}.brand-name span{color:#3b82f6}.report-meta{font-size:12px;color:#888;margin-top:4px}.footer{margin-top:40px;font-size:12px;color:#888;border-top:1px solid #ddd;padding-top:12px;display:flex;justify-content:space-between;align-items:center}.footer-logo{display:flex;align-items:center;gap:8px}@media print{.no-print{display:none}}</style></head><body>'
    + '<div class="watermark">E-Kisan</div>'
    + '<div class="content">'
    + '<div class="header-bar">'
    +   '<div class="logo-box">' + logoSvg + '</div>'
    +   '<div>'
    +     '<div class="brand-name">E-<span>Kisan</span> <span style="font-size:14px;font-weight:600;color:#555;letter-spacing:0">AgriTech Platform</span></div>'
    +     '<div style="font-size:20px;font-weight:800;color:#111;margin-top:4px">' + title + '</div>'
    +     '<div class="report-meta">Generated on: ' + date + ' &nbsp;&bull;&nbsp; Admin: ' + (adminUser.name||'Admin') + '</div>'
    +   '</div>'
    + '</div>'
    + content
    + '<div class="footer">'
    +   '<div class="footer-logo">' + logoSvg.replace('width="52" height="52"','width="28" height="28"') + ' <span style="font-weight:700;color:#16a34a">E-Kisan</span> AgriTech Platform</div>'
    +   '<div>Confidential Report &nbsp;&bull;&nbsp; support@ekisan.com &nbsp;&bull;&nbsp; &copy; 2024</div>'
    + '</div>'
    + '</div>'
    + '<div class="no-print" style="margin-top:32px;text-align:center"><button onclick="window.print()" style="background:#16a34a;color:#fff;border:none;padding:12px 32px;border-radius:8px;font-size:16px;cursor:pointer;font-weight:700">&#x2B07; Save as PDF</button></div>'
    + '</body></html>');
  win.document.close();
  setTimeout(function(){ win.print(); }, 600);
}

// ===== PROFILE =====
function handleProfilePhoto(input) {
  if (!input.files || !input.files[0]) return;
  var file = input.files[0];
  if (file.size > 5 * 1024 * 1024) { showToast('Image too large. Max 5MB.', 'error'); return; }
  var reader = new FileReader();
  reader.onload = function(e) { applyProfilePhoto(e.target.result); };
  reader.readAsDataURL(file);
}
function applyProfilePhoto(dataUrl) {
  var img = document.getElementById('profilePhotoImg');
  var initials = document.getElementById('profileAvatarInitials');
  var sidebarAvatar = document.getElementById('userAvatar');
  if (img) { img.src = dataUrl; img.style.display = 'block'; }
  if (initials) initials.style.display = 'none';
  if (sidebarAvatar) { sidebarAvatar.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>'; }
}
function saveProfile() {
  var name = (document.getElementById('profileNameInput')||{}).value || '';
  var phone = (document.getElementById('profilePhoneInput')||{}).value || '';
  var email = (document.getElementById('profileEmailInput')||{}).value || '';
  var dept = (document.getElementById('profileDeptInput')||{}).value || '';
  var bio = (document.getElementById('profileBioInput')||{}).value || '';
  var photo = '';
  var img = document.getElementById('profilePhotoImg');
  if (img && img.style.display !== 'none') photo = img.src;

  // Update session
  adminUser.name = name || adminUser.name;
  adminUser.phone = phone;
  adminUser.dept = dept;
  adminUser.bio = bio;
  if (photo) adminUser.photo = photo;
  localStorage.setItem('ekisan_user', JSON.stringify(adminUser));

  // Update registered list
  var reg = getRegistered();
  var idx = reg.findIndex(function(u){ return u.email === adminUser.email; });
  if (idx > -1) {
    reg[idx].name = adminUser.name; reg[idx].phone = phone; reg[idx].dept = dept; reg[idx].bio = bio;
    if (photo) reg[idx].photo = photo;
    localStorage.setItem('ekisan_registered', JSON.stringify(reg));
  }

  // Update UI
  var nameEl = document.getElementById('profileName');
  if (nameEl) nameEl.textContent = adminUser.name;
  var userNameEl = document.getElementById('userName');
  if (userNameEl) userNameEl.textContent = adminUser.name;
  showToast('Profile saved successfully!', 'success');
}

// ===== FILTER TABLE =====
function filterTable(input, tbodyId) {
  var q = input.value.toLowerCase();
  var tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  Array.from(tbody.querySelectorAll('tr')).forEach(function(row){
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

// ===== CHATBOT =====
function toggleChatbot() {
  var w = document.getElementById('chatbotWindow');
  if (w) w.classList.toggle('open');
}
function quickReply(msg) {
  var input = document.getElementById('chatInput');
  if (input) { input.value = msg; sendChat(); }
}
function handleChatKey(e) { if (e.key === 'Enter') sendChat(); }
function sendChat() {
  var input = document.getElementById('chatInput');
  if (!input || !input.value.trim()) return;
  var msg = input.value.trim();
  appendMsg(msg, 'user');
  input.value = '';
  setTimeout(function(){
    var orders = getAllOrders();
    var farmers = getRealFarmers();
    var totalRevenue = orders.reduce(function(s,o){ return s + parseInt((o.amount||'0').replace(/[^\d]/g,'')||0); },0);
    var pending = farmers.filter(function(f){ return f.status==='Pending'; }).length;
    var reply = 'Platform has ' + farmers.length + ' farmers, ' + orders.length + ' orders, and ₹' + totalRevenue.toLocaleString('en-IN') + ' total revenue.';
    var lm = msg.toLowerCase();
    if (lm.includes('revenue')) reply = 'Total platform revenue is ₹' + totalRevenue.toLocaleString('en-IN') + '.';
    else if (lm.includes('order')) reply = 'There are ' + orders.length + ' total orders on the platform.';
    else if (lm.includes('farmer')) reply = 'There are ' + farmers.length + ' farmers. ' + pending + ' pending verification.';
    else if (lm.includes('pending')) reply = pending + ' farmers are pending verification. Go to Farmers section to verify.';
    appendMsg(reply, 'bot');
  }, 600);
}
function appendMsg(text, sender) {
  var container = document.getElementById('chatMessages');
  if (!container) return;
  var div = document.createElement('div');
  div.className = 'chat-msg ' + sender;
  div.innerHTML = '<div class="msg-bubble">' + text + '</div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ===== UTILITIES =====
function toggleSidebar() {
  var s = document.getElementById('sidebar');
  if (s) s.classList.toggle('collapsed');
}
function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur);
  localStorage.setItem('ekisan_theme', cur);
}
function logout() {
  localStorage.removeItem('ekisan_user');
  window.location.href = 'auth.html';
}
function showToast(msg, type) {
  type = type || 'info';
  var container = document.getElementById('toastContainer');
  if (!container) return;
  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  var icons = { success:'fa-check-circle', error:'fa-times-circle', info:'fa-info-circle' };
  var colors = { success:'var(--primary)', error:'var(--red)', info:'var(--accent)' };
  toast.innerHTML = '<i class="fas ' + (icons[type]||'fa-info-circle') + '" style="color:' + (colors[type]||'var(--accent)') + '"></i>' + msg;
  container.appendChild(toast);
  setTimeout(function(){ toast.remove(); }, 3500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  // Load user info
  var nameEl = document.getElementById('userName');
  var emailEl = document.getElementById('userEmail');
  var avatarEl = document.getElementById('userAvatar');
  if (nameEl) nameEl.textContent = adminUser.name || 'Admin User';
  if (emailEl) emailEl.textContent = adminUser.email || 'admin@ekisan.com';

  // Sidebar avatar / photo
  if (avatarEl) {
    if (adminUser.photo) {
      avatarEl.innerHTML = '<img src="' + adminUser.photo + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
    } else {
      var initials = (adminUser.name||'AU').split(' ').map(function(w){ return w[0]; }).join('').toUpperCase().slice(0,2);
      avatarEl.textContent = initials;
    }
  }

  // Profile section
  var pName = document.getElementById('profileName');
  if (pName) pName.textContent = adminUser.name || 'Admin User';
  var pInitials = document.getElementById('profileAvatarInitials');
  if (pInitials) pInitials.textContent = (adminUser.name||'AU').split(' ').map(function(w){ return w[0]; }).join('').toUpperCase().slice(0,2);
  if (adminUser.photo) {
    var pImg = document.getElementById('profilePhotoImg');
    if (pImg) { pImg.src = adminUser.photo; pImg.style.display = 'block'; if (pInitials) pInitials.style.display = 'none'; }
  }
  var fields = { profileNameInput: adminUser.name||'', profilePhoneInput: adminUser.phone||'', profileEmailInput: adminUser.email||'', profileDeptInput: adminUser.dept||'', profileBioInput: adminUser.bio||'' };
  Object.keys(fields).forEach(function(id){
    var el = document.getElementById(id);
    if (el) el.value = fields[id];
  });

  updateOverviewStats();
  renderOrders();
  initCharts();
});
