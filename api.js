// ===== E-Kisan API Helper =====
// Connects frontend to backend at http://localhost:5000
// Falls back to localStorage if backend is unavailable

var API_BASE = 'http://localhost:5000/api';

var EkisanAPI = {

  // ── Get stored JWT token ──
  getToken: function() {
    try {
      var u = JSON.parse(localStorage.getItem('ekisan_user') || '{}');
      return u.token || null;
    } catch(e) { return null; }
  },

  // ── Base fetch with auth header ──
  request: async function(method, path, body) {
    var headers = { 'Content-Type': 'application/json' };
    var token = this.getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;
    try {
      var res = await fetch(API_BASE + path, {
        method: method,
        headers: headers,
        body: body ? JSON.stringify(body) : undefined
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Request failed');
      return { ok: true, data: data };
    } catch(e) {
      return { ok: false, error: e.message };
    }
  },

  // ── AUTH ──
  register: async function(name, email, password, role, phone) {
    return await this.request('POST', '/auth/register', { name, email, password, role, phone: phone || '' });
  },

  login: async function(email, password) {
    return await this.request('POST', '/auth/login', { email, password });
  },

  updateProfile: async function(data) {
    return await this.request('PUT', '/auth/profile', data);
  },

  // ── ORDERS ──
  placeOrder: async function(orderData) {
    return await this.request('POST', '/orders', orderData);
  },

  getMyOrders: async function() {
    return await this.request('GET', '/orders/my');
  },

  getFarmerOrders: async function() {
    return await this.request('GET', '/orders/farmer');
  },

  updateOrderStatus: async function(orderId, status) {
    return await this.request('PUT', '/orders/' + orderId + '/status', { status });
  },

  // ── PRODUCTS ──
  getProducts: async function() {
    return await this.request('GET', '/products');
  },

  getMyProducts: async function() {
    return await this.request('GET', '/products/my');
  },

  addProduct: async function(productData) {
    return await this.request('POST', '/products', productData);
  },

  deleteProduct: async function(id) {
    return await this.request('DELETE', '/products/' + id);
  }
};
