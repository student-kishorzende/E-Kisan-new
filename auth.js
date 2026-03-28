// ===== E-Kisan - AUTH JS =====
let selectedRole = 'farmer';

// Check URL params on load
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'register') switchTab('register');
  const roleParam = params.get('role');
  if (roleParam) {
    const card = document.querySelector(`.role-card.${roleParam}`);
    if (card) selectRole(roleParam, card);
  }
  // Apply saved theme
  const theme = localStorage.getItem('ekisan_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
});

function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t, i) => {
    t.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1));
  });
  document.getElementById('loginForm').classList.toggle('active', tab === 'login');
  document.getElementById('registerForm').classList.toggle('active', tab === 'register');
}

function selectRole(role, el) {
  selectedRole = role;
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  if (el) el.classList.add('selected');
}

function togglePassword(id, icon) {
  const input = document.getElementById(id);
  if (input.type === 'password') { input.type = 'text'; icon.classList.replace('fa-eye', 'fa-eye-slash'); }
  else { input.type = 'password'; icon.classList.replace('fa-eye-slash', 'fa-eye'); }
}

function checkStrength(input) {
  const bar = document.getElementById('strengthBar');
  const val = input.value;
  let strength = 0;
  if (val.length >= 8) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;
  bar.className = 'password-strength';
  if (val.length === 0) return;
  if (strength <= 1) bar.classList.add('strength-weak');
  else if (strength <= 3) bar.classList.add('strength-medium');
  else bar.classList.add('strength-strong');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  // Built-in demo accounts (always work offline)
  const builtIn = {
    'farmer@ekisan.com':   { role: 'farmer',   name: 'Ramesh Singh',  password: 'farmer123' },
    'customer@ekisan.com': { role: 'customer',  name: 'Priya Kapoor',  password: 'customer123' },
    'admin@ekisan.com':    { role: 'admin',     name: 'Admin User',    password: 'admin123' }
  };

  if (builtIn[email]) {
    if (builtIn[email].password === password) {
      const u = builtIn[email];
      localStorage.setItem('ekisan_user', JSON.stringify({ email, role: u.role, name: u.name }));
      showToast(`Welcome back, ${u.name}!`, 'success');
      setTimeout(() => redirectByRole(u.role), 1200);
      return;
    } else {
      showToast('Wrong password. Try demo accounts above.', 'error');
      return;
    }
  }

  // Check localStorage first (works offline)
  const registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]');
  const found = registered.find(u => u.email === email);
  if (found && found.password === password) {
    const session = { email: found.email, role: found.role, name: found.name, phone: found.phone || '', photo: found.photo || '', location: found.location || '' };
    localStorage.setItem('ekisan_user', JSON.stringify(session));
    showToast(`Welcome back, ${found.name}!`, 'success');
    setTimeout(() => redirectByRole(found.role), 1200);
    // Also try API in background to get token
    EkisanAPI.login(email, password).then(function(res) {
      if (res.ok) {
        const s = Object.assign({}, session, { token: res.data.token });
        localStorage.setItem('ekisan_user', JSON.stringify(s));
      }
    });
    return;
  }

  if (found && found.password !== password) {
    showToast('Incorrect password. Please try again.', 'error');
    return;
  }

  // Not in localStorage — try API
  const btn = document.querySelector('#loginForm .btn-primary');
  if (btn) { btn.disabled = true; btn.textContent = 'Logging in...'; }
  EkisanAPI.login(email, password).then(function(res) {
    if (btn) { btn.disabled = false; btn.textContent = 'Login'; }
    if (res.ok) {
      const session = Object.assign({}, res.data.user, { token: res.data.token });
      localStorage.setItem('ekisan_user', JSON.stringify(session));
      showToast(`Welcome back, ${res.data.user.name}!`, 'success');
      setTimeout(() => redirectByRole(res.data.user.role), 1200);
    } else {
      showToast('No account found. Please register first.', 'error');
    }
  });
}

function handleRegister(e) {
  e.preventDefault();
  const firstName = document.getElementById('regFirstName').value.trim();
  const lastName  = document.getElementById('regLastName').value.trim();
  const email     = document.getElementById('regEmail').value.trim().toLowerCase();
  const phone     = document.getElementById('regPhone').value.trim();
  const password  = document.getElementById('regPassword').value;

  if (!firstName || !email || !password) { showToast('Please fill all required fields.', 'error'); return; }
  if (password.length < 6) { showToast('Password must be at least 6 characters.', 'error'); return; }

  const fullName = lastName ? `${firstName} ${lastName}` : firstName;

  // Check if already registered
  const registered = JSON.parse(localStorage.getItem('ekisan_registered') || '[]');
  if (registered.find(u => u.email === email)) {
    showToast('Email already registered. Please login.', 'error');
    return;
  }

  // Save to localStorage immediately (works offline)
  const newUser = { name: fullName, email, phone, password, role: selectedRole, joinedDate: new Date().toLocaleDateString('en-IN') };
  registered.push(newUser);
  localStorage.setItem('ekisan_registered', JSON.stringify(registered));
  localStorage.setItem('ekisan_user', JSON.stringify({ email, role: selectedRole, name: fullName, phone }));
  showToast(`Account created! Welcome, ${fullName}!`, 'success');
  setTimeout(() => redirectByRole(selectedRole), 1200);

  // Also try API in background
  EkisanAPI.register(fullName, email, password, selectedRole, phone).then(function(res) {
    if (res.ok) {
      const session = Object.assign({ email, role: selectedRole, name: fullName, phone }, { token: res.data.token });
      localStorage.setItem('ekisan_user', JSON.stringify(session));
    }
  });
}

function demoLogin(role) {
  const demos = {
    farmer:   { email: 'farmer@ekisan.com',   name: 'Ramesh Singh', role: 'farmer' },
    customer: { email: 'customer@ekisan.com', name: 'Priya Kapoor', role: 'customer' },
    admin:    { email: 'admin@ekisan.com',    name: 'Admin User',   role: 'admin' }
  };
  const user = demos[role];
  if (!user) return;
  localStorage.setItem('ekisan_user', JSON.stringify(user));
  showToast(`Logging in as ${user.name}...`, 'success');
  setTimeout(() => redirectByRole(role), 1000);
}

function redirectByRole(role) {
  const routes = { farmer: 'farmer-dashboard.html', customer: 'customer-dashboard.html', admin: 'admin-dashboard.html' };
  window.location.href = routes[role] || 'index.html';
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const colors = { success: 'var(--primary)', error: 'var(--red)', info: 'var(--accent)' };
  toast.innerHTML = `<i class="fas ${icons[type]}" style="color:${colors[type]}"></i>${msg}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

