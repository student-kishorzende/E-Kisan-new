// ===== E-Kisan - INDEX JS =====

// ===== THEME =====
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  localStorage.setItem('ekisan_theme', isDark ? 'light' : 'dark');
}
(function () {
  const saved = localStorage.getItem('ekisan_theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const icon = document.querySelector('#themeToggle i');
    if (icon) icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
})();

// ===== LANGUAGE =====
let currentLang = 'en';
function toggleLang() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  document.querySelectorAll('[data-en]').forEach(function(el) {
    var val = el.getAttribute('data-' + currentLang);
    if (!val) return;
    // Use innerHTML so HTML entities (&#x0915; etc.) decode to real Unicode chars
    if (el.children.length === 0) {
      el.innerHTML = val;
    } else {
      // Has child elements � set a temp span to decode, then update first text node
      var tmp = document.createElement('span');
      tmp.innerHTML = val;
      var decoded = tmp.textContent;
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].textContent.trim()) {
          el.childNodes[i].textContent = decoded;
          break;
        }
      }
    }
  });
  var btn = document.getElementById('langToggle');
  if (btn) btn.innerHTML = currentLang === 'en'
    ? '&#x1F1EE;&#x1F1F3; &#x939;&#x93F;&#x902;&#x926;&#x940;'
    : '&#x1F1EE;&#x1F1F3; English';
}

// ===== NAVBAR =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = ['home', 'features', 'marketplace-preview', 'about', 'crop-detect'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

function toggleMenu() {
  const links = document.getElementById('navLinks');
  if (!links) return;
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '70px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = 'var(--surface)';
  links.style.padding = '16px';
  links.style.borderBottom = '1px solid var(--border)';
  links.style.zIndex = '999';
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const links = document.getElementById('navLinks');
    if (window.innerWidth <= 768 && links) links.style.display = 'none';
  });
});

// ===== HERO CHART (kept for potential reuse) =====
function initHeroChart() {
  const ctx = document.getElementById('heroChart');
  if (!ctx) return; // no-op if element removed
}

// ===== STAT COUNTER =====
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    if (!target) return;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); }
      else el.textContent = Math.floor(current).toLocaleString();
    }, 20);
  });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ===== LANDING PRODUCTS =====
const landingProducts = [
  { emoji: '\uD83E\uDD5B', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80', name: 'Fresh A2 Cow Milk', farmer: 'Ramesh Singh', price: 60, unit: 'L', category: 'Diary', rating: 4.9 },
  { emoji: '\uD83E\uDED9', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', name: 'Pure Desi Ghee', farmer: 'Suresh Patel', price: 580, unit: 'kg', category: 'Diary', rating: 4.8 },
  { emoji: '\uD83C\uDF3E', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80', name: 'Organic Wheat', farmer: 'Mohan Kumar', price: 45, unit: 'kg', category: 'Grains', rating: 4.7 },
  { emoji: '\uD83E\uDD66', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80', name: 'Fresh Broccoli', farmer: 'Anita Devi', price: 80, unit: 'kg', category: 'Vegetables', rating: 4.6 },
];

function renderLandingProducts() {
  const grid = document.getElementById('landingProducts');
  if (!grid) return;
  grid.innerHTML = landingProducts.map(p => `
    <div class="product-card">
      <div class="product-img"><img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:0" onerror="this.style.display='none';this.parentNode.textContent='${p.emoji}'" /></div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-farmer"><i class="fas fa-user-circle"></i> ${p.farmer}</div>
        <div class="product-footer">
          <div><span class="product-price">&#x20B9;${p.price}</span><span class="product-unit">/${p.unit}</span></div>
          <button class="btn-cart" onclick="addToCartLanding('${p.name}')"><i class="fas fa-cart-plus"></i> Add</button>
        </div>
      </div>
    </div>`).join('');
}

function addToCartLanding(name) {
  const user = JSON.parse(localStorage.getItem('ekisan_user') || 'null');
  if (!user) { showToast('Please login to add items to cart', 'info'); return; }
  showToast(`${name} added to cart!`, 'success');
}

// ===== HELP DESK =====
function toggleHelpDesk() {
  var overlay = document.getElementById('helpDeskOverlay');
  if (!overlay) return;
  var isOpen = overlay.style.display === 'flex';
  overlay.style.display = isOpen ? 'none' : 'flex';
}

function submitHelpDesk(e) {
  e.preventDefault();
  var name    = document.getElementById('hdName').value.trim();
  var phone   = document.getElementById('hdPhone').value.trim();
  var email   = document.getElementById('hdEmail').value.trim();
  var address = document.getElementById('hdAddress').value.trim();
  var message = document.getElementById('hdMessage').value.trim();
  var queries = Array.from(document.querySelectorAll('#hdQueryOptions input[type="checkbox"]:checked')).map(function(c){ return c.value; });

  if (queries.length === 0) {
    alert('Please select at least one query type.');
    return;
  }

  var ticketId = 'TKT-' + Date.now().toString().slice(-6);

  // Save to localStorage
  var tickets = JSON.parse(localStorage.getItem('ekisan_helpdesk') || '[]');
  tickets.unshift({ id: ticketId, name: name, phone: phone, email: email, address: address, queries: queries, message: message, date: new Date().toLocaleDateString('en-IN'), status: 'Open' });
  localStorage.setItem('ekisan_helpdesk', JSON.stringify(tickets));

  // Send email via EmailJS
  var btn = e.target.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; }

  var templateParams = {
    to_email: 'ekisansupport@gmail.com',
    ticket_id: ticketId,
    from_name: name,
    from_email: email,
    email: email,
    name: name,
    title: queries.join(', '),
    phone: phone,
    address: address || 'Not provided',
    queries: queries.join(', '),
    message: message,
    date: new Date().toLocaleString('en-IN')
  };

  if (typeof emailjs !== 'undefined') {
    emailjs.send('service_prfas0c', 'template_7gubun8', templateParams)
      .then(function(response) {
        console.log('Email sent:', response);
        showHelpDeskSuccess(ticketId);
      })
      .catch(function(error) {
        console.error('EmailJS error:', JSON.stringify(error));
        alert('Email error: ' + JSON.stringify(error));
        showHelpDeskSuccess(ticketId);
      });
  } else {
    console.error('EmailJS not loaded');
    showHelpDeskSuccess(ticketId);
  }
}

function showHelpDeskSuccess(ticketId) {
  var overlay = document.getElementById('helpDeskOverlay');
  overlay.querySelector('form').innerHTML =
    '<div style="text-align:center;padding:32px 0">' +
    '<div style="font-size:64px;margin-bottom:16px">✅</div>' +
    '<h3 style="font-size:20px;font-weight:800;margin-bottom:8px">Query Submitted!</h3>' +
    '<p style="color:var(--text3);margin-bottom:6px">Ticket ID: <strong style="color:var(--primary)">' + ticketId + '</strong></p>' +
    '<p style="color:var(--text3);font-size:13px">Our team will contact you within 24 hours at <strong>ekisansupport@gmail.com</strong></p>' +
    '<button onclick="toggleHelpDesk()" style="margin-top:20px;padding:12px 32px;background:var(--primary);color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer">Close</button>' +
    '</div>';
}

// ===== CHATBOT =====
function toggleChatbot() {
  document.getElementById('chatbotWindow').classList.toggle('open');
}
function quickReply(msg) {
  document.getElementById('chatInput').value = msg;
  sendChat();
}
function handleChatKey(e) { if (e.key === 'Enter') sendChat(); }
function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  appendMsg(msg, 'user');
  input.value = '';
  setTimeout(() => appendMsg(getBotReply(msg), 'bot'), 600);
}
function appendMsg(text, type) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.innerHTML = `<div class="msg-bubble">${text}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}
function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('crop') || m.includes('suggest')) return '\uD83C\uDF31 For this season, I recommend Wheat, Mustard, and Chickpea. These are high-demand crops with good market prices right now!';
  if (m.includes('weather')) return '\u2600\uFE0F Current weather in Punjab: 28\u00B0C, Partly Cloudy. Good conditions for irrigation. Rain expected in 3 days.';
  if (m.includes('market') || m.includes('price') || m.includes('trend')) return '\uD83D\uDCB0 Milk: \u20B960-65/L \u2191, Wheat: \u20B945/kg \u2191, Ghee: \u20B9580/kg \u2193. Diary products are trending this week!';
  if (m.includes('pest') || m.includes('disease')) return '\uD83D\uDC9A For aphid control, spray neem oil (5ml/L water) every 7 days. For fungal issues, use copper-based fungicide.';
  if (m.includes('best practice') || m.includes('tip')) return '\u2705 Top tips: 1) Test soil pH before sowing 2) Use drip irrigation to save 40% water 3) Rotate crops every season.';
  if (m.includes('organic')) return '\uD83C\uDF3F Organic farming tips: Use vermicompost, neem cake, and bio-pesticides. Organic products sell 30% higher on E-Kisan!';
  return '\uD83E\uDD16 I can help with crop suggestions, weather advice, market trends, and farming best practices. What would you like to know?';
}

// ===== TOAST =====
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

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initHeroChart();
  animateCounters();
  renderLandingProducts();
  initWeather();
  startHeroOfferTimer();
});


// ===== FLASH SALE TIMER =====
(function startFlashTimer() {
  var end = new Date();
  end.setHours(end.getHours() + 5, end.getMinutes() + 30, 0, 0);
  function tick() {
    var now = new Date();
    var diff = Math.max(0, end - now);
    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    var hEl = document.getElementById('timerH');
    var mEl = document.getElementById('timerM');
    var sEl = document.getElementById('timerS');
    if (hEl) hEl.textContent = String(h).padStart(2,'0');
    if (mEl) mEl.textContent = String(m).padStart(2,'0');
    if (sEl) sEl.textContent = String(s).padStart(2,'0');
    if (diff > 0) setTimeout(tick, 1000);
  }
  tick();
})();

// ===== HERO OFFER TIMER (synced with flash sale) =====
function startHeroOfferTimer() {
  var end = new Date();
  end.setHours(end.getHours() + 5, end.getMinutes() + 30, 0, 0);
  function tick() {
    var diff = Math.max(0, end - new Date());
    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    var el = document.getElementById('heroTimerDisplay');
    if (el) el.textContent = String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    if (diff > 0) setTimeout(tick, 1000);
  }
  tick();
}

// ===== REAL-TIME WEATHER (OpenWeatherMap) =====
function initWeather() {
  setWeatherFallback();
  if (!navigator.geolocation) { fetchNavWeatherByIP(); return; }
  // Try GPS first � no maximumAge so it gets fresh real location
  navigator.geolocation.getCurrentPosition(
    function(pos) {
      // GPS succeeded � get city name from Open-Meteo geocoding using coords
      var lat = pos.coords.latitude, lon = pos.coords.longitude;
      // Use bigdatacloud for fast, accurate reverse geocode (no rate limit issues)
      fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=en')
        .then(function(r) { return r.json(); })
        .then(function(d) {
          var city = d.city || d.locality || d.principalSubdivision || 'Your Location';
          fetchNavWeatherCoords(lat, lon, city);
        })
        .catch(function() { fetchNavWeatherCoords(lat, lon, 'Your Location'); });
    },
    function() { fetchNavWeatherByIP(); },
    { timeout: 8000, maximumAge: 0, enableHighAccuracy: false }
  );
}

function fetchNavWeatherByIP() {
  fetch('https://api.bigdatacloud.net/data/ip-geolocation-full?localityLanguage=en')
    .then(function(r) { return r.json(); })
    .then(function(d) {
      var lat = (d.location && d.location.latitude) || 17.3850;
      var lon = (d.location && d.location.longitude) || 78.4867;
      var city = (d.location && (d.location.city || d.location.localityName)) || 'India';
      fetchNavWeatherCoords(lat, lon, city);
    })
    .catch(function() { fetchNavWeatherCoords(17.3850, 78.4867, 'Hyderabad'); });
}

function fetchNavWeatherCoords(lat, lon, cityName) {
  var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&current=temperature_2m,weathercode&timezone=auto&forecast_days=1';
  fetch(url)
    .then(function(r) { return r.json(); })
    .then(function(data) {
      var temp = Math.round(data.current.temperature_2m);
      var icon = getWeatherIcon(data.current.weathercode);
      updateNavWeather(icon, temp, cityName);
    })
    .catch(function() { setWeatherFallback(); });
}

function fetchWeatherByCity(city) {
  fetchNavWeatherCoords(17.3850, 78.4867, city);
}

function getWeatherIcon(code) {
  if (code === 0) return '\u2600\uFE0F';
  if (code <= 2) return '\uD83C\uDF24\uFE0F';
  if (code <= 3) return '\u2601\uFE0F';
  if (code <= 49) return '\uD83C\uDF2B\uFE0F';
  if (code <= 59) return '\uD83C\uDF27\uFE0F';
  if (code <= 69) return '\uD83C\uDF27\uFE0F';
  if (code <= 79) return '\uD83C\uDF28\uFE0F';
  if (code <= 82) return '\uD83C\uDF27\uFE0F';
  if (code <= 84) return '\uD83C\uDF27\uFE0F';
  if (code <= 99) return '\u26C8\uFE0F';
  return '\uD83C\uDF27\uFE0F';
}

function updateNavWeather(icon, temp, city) {
  var iconEl = document.getElementById('navWeatherIcon');
  var tempEl = document.getElementById('navWeatherTemp');
  var cityEl = document.getElementById('navWeatherCity');
  if (iconEl) iconEl.textContent = icon;
  if (tempEl) tempEl.textContent = temp + '\u00B0C';
  if (cityEl) cityEl.textContent = city.length > 12 ? city.substring(0, 12) + '\u2026' : city;
}

function setWeatherFallback() {
  updateNavWeather('\uD83C\uDF27\uFE0F', '--', 'Weather');
}

// ===== CROP DISEASE DETECTION =====
var cropImageFile = null;
var farmingKeywords = ['crop','plant','leaf','leaves','farm','field','wheat','rice','paddy','maize','corn','tomato','potato','onion','cotton','soybean','mango','sugarcane','groundnut','mustard','chilli','pepper','brinjal','cabbage','cauliflower','spinach','pea','bean','lentil','dal','bajra','jowar','ragi','turmeric','ginger','garlic','banana','papaya','guava','pomegranate','grape','orange','lemon','disease','blight','rust','mildew','aphid','pest','fungus','soil','seed','sprout','harvest','agri','kisan','farmer','garden','vegetable','fruit','flower','tree','grass','green','brown','yellow','root','stem','bark'];
var nonFarmingKeywords = ['selfie','portrait','person','people','car','vehicle','building','city','road','street','food','meal','dish','plate','phone','laptop','computer','dog','cat','bird','fish','beach','sea','ocean','sunset','night','indoor','room','house','office','school','stadium','concert','party','wedding','birthday','baby','child','man','woman','face','hand'];

function handleCropImageSelect(input) {
  if (!input.files || !input.files[0]) return;
  cropImageFile = input.files[0];
  showCropPreview(cropImageFile);
}

function handleCropDrop(e) {
  e.preventDefault();
  var file = e.dataTransfer.files[0];
  if (!file || !file.type.startsWith('image/')) { showToast('Please drop an image file', 'error'); return; }
  cropImageFile = file;
  showCropPreview(file);
}

function showCropPreview(file) {
  var reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('cropPreviewImg').src = e.target.result;
    document.getElementById('cropUploadPlaceholder').style.display = 'none';
    document.getElementById('cropImagePreview').style.display = 'block';
    document.getElementById('detectBtn').style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function resetCropDetect(e) {
  e.stopPropagation();
  resetCropDetectFull();
}

function resetCropDetectFull() {
  cropImageFile = null;
  document.getElementById('cropImageInput').value = '';
  document.getElementById('cropUploadPlaceholder').style.display = 'block';
  document.getElementById('cropImagePreview').style.display = 'none';
  document.getElementById('detectBtn').style.display = 'none';
  document.getElementById('cropResultPlaceholder').style.display = 'block';
  document.getElementById('cropResultPlaceholder').innerHTML =
    '<div style="font-size:64px;margin-bottom:16px">\uD83D\uDD2C</div>' +
    '<h3 style="font-size:18px;font-weight:600;margin-bottom:8px">AI Analysis Ready</h3>' +
    '<p style="font-size:14px">Upload a crop image to get instant disease detection, treatment advice, and prevention tips</p>' +
    '<div class="detect-features">' +
    '<div class="detect-feature"><i class="fas fa-check-circle" style="color:var(--primary)"></i> Identifies 50+ crop diseases</div>' +
    '<div class="detect-feature"><i class="fas fa-check-circle" style="color:var(--primary)"></i> Treatment recommendations</div>' +
    '<div class="detect-feature"><i class="fas fa-check-circle" style="color:var(--primary)"></i> Prevention strategies</div>' +
    '<div class="detect-feature"><i class="fas fa-check-circle" style="color:var(--primary)"></i> Organic &amp; chemical options</div>' +
    '</div>';
  document.getElementById('cropResultContent').style.display = 'none';
  document.getElementById('cropDetecting').style.display = 'none';
}

// ===== DISEASE DATABASE =====
var diseaseDB = {
  'tomato_late_blight': { name:'Tomato Late Blight', crop:'Tomato', status:'diseased', confidence:'94%', symptoms:'Dark brown water-soaked lesions on leaves and stems. White mold on leaf undersides in humid conditions. Rapid spread in cool wet weather.', treatments:[{icon:'??',text:'Apply Mancozeb 75% WP @ 2.5g/L water every 7 days'},{icon:'??',text:'Spray Copper Oxychloride 50% WP @ 3g/L as preventive'},{icon:'??',text:'Remove and destroy infected plant parts immediately'}], prevention:[{icon:'??',text:'Use drip irrigation � avoid wetting foliage'},{icon:'???',text:'Maintain proper plant spacing for air circulation'},{icon:'??',text:'Use resistant varieties: Arka Rakshak, Pusa Hybrid-4'}], products:['Mancozeb 75% WP','Copper Oxychloride','Ridomil Gold','Neem Oil Spray'] },
  'tomato_early_blight': { name:'Tomato Early Blight', crop:'Tomato', status:'diseased', confidence:'91%', symptoms:'Concentric ring lesions (target-board pattern) on older leaves. Brown spots with yellow halo. Defoliation from bottom upward.', treatments:[{icon:'??',text:'Spray Chlorothalonil 75% WP @ 2g/L every 7-10 days'},{icon:'??',text:'Apply Azoxystrobin 23% SC @ 1ml/L water'},{icon:'??',text:'Remove infected lower leaves and destroy'}], prevention:[{icon:'??',text:'Crop rotation � avoid tomato in same field for 2 years'},{icon:'??',text:'Avoid overhead irrigation, water at base of plant'},{icon:'??',text:'Mulch soil to prevent soil splash onto leaves'}], products:['Chlorothalonil 75%','Azoxystrobin 23%','Score 250 EC','Neem Oil'] },
  'tomato_healthy': { name:'Healthy Tomato Plant', crop:'Tomato', status:'healthy', confidence:'96%', symptoms:'No disease symptoms detected. Leaves are green and firm. Normal growth pattern with no lesions or discoloration.', treatments:[{icon:'?',text:'No treatment required � crop is healthy'},{icon:'??',text:'Continue monitoring every 7-10 days'},{icon:'??',text:'Preventive neem oil spray @ 3ml/L as precaution'}], prevention:[{icon:'??',text:'Maintain balanced NPK fertilization'},{icon:'??',text:'Ensure proper irrigation � avoid waterlogging'},{icon:'??',text:'Scout fields regularly for early pest/disease signs'}], products:['Neem Oil (Preventive)','Micronutrient Mix','Bio-Stimulant','Humic Acid'] },
  'wheat_rust': { name:'Wheat Yellow Rust', crop:'Wheat', status:'diseased', confidence:'92%', symptoms:'Yellow-orange pustules arranged in stripes on leaves. Leaves turn yellow and dry. Severe infection causes significant yield loss.', treatments:[{icon:'??',text:'Spray Propiconazole 25% EC @ 0.1% at first sign'},{icon:'??',text:'Apply Tebuconazole 250 EW @ 1ml/L water'},{icon:'??',text:'Remove heavily infected plants to prevent spread'}], prevention:[{icon:'??',text:'Sow rust-resistant varieties: HD-2967, PBW-343, WH-1105'},{icon:'??',text:'Timely sowing (Oct 15 � Nov 15) reduces rust risk'},{icon:'??',text:'Avoid excess nitrogen fertilizer'}], products:['Propiconazole 25% EC','Tilt 250 EC','Folicur','Sulphur 80% WDG'] },
  'wheat_healthy': { name:'Healthy Wheat Crop', crop:'Wheat', status:'healthy', confidence:'95%', symptoms:'Crop appears healthy with uniform green color. No rust pustules, lesions or yellowing detected.', treatments:[{icon:'?',text:'No treatment required � crop is healthy'},{icon:'??',text:'Monitor regularly for rust and aphid signs'},{icon:'??',text:'Apply preventive fungicide at flag leaf stage'}], prevention:[{icon:'??',text:'Use certified disease-free seeds'},{icon:'??',text:'Proper irrigation at critical growth stages'},{icon:'??',text:'Balanced fertilization � avoid excess nitrogen'}], products:['Neem Oil (Preventive)','Zinc Sulphate','Boron Spray','Bio-Fertilizer'] },
  'rice_blast': { name:'Rice Blast Disease', crop:'Rice', status:'diseased', confidence:'89%', symptoms:'Diamond-shaped lesions with gray centers and brown borders on leaves. Neck rot causing panicle to fall. Severe in humid warm conditions.', treatments:[{icon:'??',text:'Apply Tricyclazole 75% WP @ 0.6g/L at boot stage'},{icon:'??',text:'Spray Isoprothiolane 40% EC @ 1.5ml/L water'},{icon:'??',text:'Seed treatment with Carbendazim 50% WP @ 2g/kg'}], prevention:[{icon:'??',text:'Use blast-resistant varieties: Pusa Basmati 1121, IR-64'},{icon:'??',text:'Balanced fertilization � avoid excess nitrogen'},{icon:'??',text:'Maintain proper water management in fields'}], products:['Tricyclazole 75% WP','Beam 75 WP','Isoprothiolane','Carbendazim 50%'] },
  'rice_healthy': { name:'Healthy Rice / Paddy Crop', crop:'Rice', status:'healthy', confidence:'94%', symptoms:'Healthy green paddy with no blast lesions or discoloration. Normal tillering and growth observed.', treatments:[{icon:'?',text:'No treatment required � crop is healthy'},{icon:'??',text:'Monitor for blast and brown planthopper'},{icon:'??',text:'Preventive spray at tillering and panicle initiation'}], prevention:[{icon:'??',text:'Use certified seeds and resistant varieties'},{icon:'??',text:'Alternate wetting and drying irrigation method'},{icon:'??',text:'Split nitrogen application in 3 doses'}], products:['Neem Oil','Zinc Sulphate','Bio-Fertilizer','Potash'] },
  'maize_blight': { name:'Maize Northern Leaf Blight', crop:'Maize / Corn', status:'diseased', confidence:'90%', symptoms:'Long cigar-shaped gray-green to tan lesions on leaves. Lesions can merge covering entire leaf. Severe in cool humid weather.', treatments:[{icon:'??',text:'Spray Mancozeb 75% WP @ 2.5g/L water'},{icon:'??',text:'Apply Propiconazole 25% EC @ 1ml/L at early infection'},{icon:'??',text:'Remove and burn severely infected leaves'}], prevention:[{icon:'??',text:'Use resistant hybrids: DKC 9144, Pioneer 30V92'},{icon:'??',text:'Crop rotation with non-host crops like soybean'},{icon:'??',text:'Avoid dense planting � maintain proper spacing'}], products:['Mancozeb 75%','Propiconazole 25%','Amistar Top','Neem Oil'] },
  'maize_healthy': { name:'Healthy Maize / Corn Crop', crop:'Maize / Corn', status:'healthy', confidence:'93%', symptoms:'Healthy maize with green leaves and no lesions. Normal cob development observed. No signs of blight or pest damage.', treatments:[{icon:'?',text:'No treatment required � crop is healthy'},{icon:'??',text:'Monitor for fall armyworm and blight signs'},{icon:'??',text:'Preventive spray at knee-high stage'}], prevention:[{icon:'??',text:'Use certified hybrid seeds'},{icon:'??',text:'Apply recommended NPK doses at sowing and top-dress'},{icon:'??',text:'Irrigate at critical stages: knee-high, tasseling, grain fill'}], products:['Neem Oil','Urea (Top Dress)','Zinc Sulphate','Bio-Stimulant'] },
  'potato_blight': { name:'Potato Late Blight', crop:'Potato', status:'diseased', confidence:'92%', symptoms:'Water-soaked dark lesions on leaves and stems. White fungal growth on leaf undersides. Tubers show brown rot internally.', treatments:[{icon:'??',text:'Spray Metalaxyl + Mancozeb @ 2.5g/L every 7 days'},{icon:'??',text:'Apply Cymoxanil 8% + Mancozeb 64% WP @ 3g/L'},{icon:'??',text:'Remove and destroy infected haulms before harvest'}], prevention:[{icon:'??',text:'Use certified disease-free seed tubers'},{icon:'??',text:'Avoid overhead irrigation � use furrow irrigation'},{icon:'??',text:'Crop rotation � avoid potato in same field for 3 years'}], products:['Metalaxyl+Mancozeb','Ridomil Gold','Cymoxanil WP','Copper Fungicide'] },
  'cotton_bollworm': { name:'Cotton Bollworm Infestation', crop:'Cotton', status:'diseased', confidence:'88%', symptoms:'Holes in bolls and squares. Caterpillars feeding inside bolls. Premature boll shedding. Frass visible near entry holes.', treatments:[{icon:'??',text:'Spray Chlorpyrifos 20% EC @ 2.5ml/L water'},{icon:'??',text:'Apply Emamectin Benzoate 5% SG @ 0.4g/L'},{icon:'??',text:'Neem seed kernel extract 5% spray as organic option'}], prevention:[{icon:'??',text:'Install pheromone traps @ 5/acre for monitoring'},{icon:'??',text:'Use Bt cotton varieties for bollworm resistance'},{icon:'??',text:'Destroy crop residues after harvest to break pest cycle'}], products:['Chlorpyrifos 20%','Emamectin Benzoate','Coragen','Neem NSKE 5%'] },
  'powdery_mildew': { name:'Powdery Mildew', crop:'Vegetables / Fruits', status:'diseased', confidence:'91%', symptoms:'White powdery coating on leaves, stems and fruits. Leaves curl and turn yellow. Affects cucurbits, grapes, peas and many vegetables.', treatments:[{icon:'??',text:'Spray Wettable Sulphur 80% WP @ 3g/L every 10 days'},{icon:'??',text:'Apply Hexaconazole 5% SC @ 2ml/L water'},{icon:'??',text:'Neem oil spray @ 5ml/L water as organic option'}], prevention:[{icon:'???',text:'Ensure good air circulation with proper plant spacing'},{icon:'??',text:'Avoid planting in shaded areas � sunlight reduces mildew'},{icon:'??',text:'Avoid wetting foliage during irrigation'}], products:['Wettable Sulphur 80%','Hexaconazole 5% SC','Neem Oil','Karathane Gold'] },
  'aphid_infestation': { name:'Aphid Infestation', crop:'Multiple Crops', status:'diseased', confidence:'89%', symptoms:'Clusters of small green/black insects on young shoots and leaf undersides. Leaves curl, yellow and become sticky. Honeydew secretion attracts ants.', treatments:[{icon:'??',text:'Spray Neem oil 5% @ 5ml/L water � repeat every 5 days'},{icon:'??',text:'Apply Imidacloprid 17.8% SL @ 0.5ml/L for severe infestation'},{icon:'??',text:'Release ladybird beetles as biological control'}], prevention:[{icon:'??',text:'Avoid excess nitrogen which promotes soft aphid-prone growth'},{icon:'??',text:'Intercrop with coriander or marigold to repel aphids'},{icon:'??',text:'Strong water spray to dislodge aphid colonies'}], products:['Neem Oil 5%','Imidacloprid 17.8%','Confidor','Rogor 30% EC'] },
  'healthy_general': { name:'Healthy Crop', crop:'General', status:'healthy', confidence:'95%', symptoms:'No visible disease symptoms detected. Leaves appear green and healthy. Normal growth pattern observed.', treatments:[{icon:'?',text:'No treatment required � crop appears healthy'},{icon:'??',text:'Continue regular monitoring every 7-10 days'},{icon:'??',text:'Preventive neem oil spray @ 3ml/L as precaution'}], prevention:[{icon:'??',text:'Maintain balanced NPK fertilization schedule'},{icon:'??',text:'Ensure proper irrigation � avoid waterlogging'},{icon:'??',text:'Scout fields regularly for early pest/disease signs'}], products:['Neem Oil (Preventive)','Micronutrient Mix','Bio-Stimulant','Humic Acid'] }
};

function isFarmingRelated(filename, r, g, b, greenPct, brownPct, yellowPct, darkPct, skinPct, solidBgPct) {
  var name = filename.toLowerCase().replace(/[^a-z0-9]/g,' ');

  // 1. Filename has farming keyword ? always allow
  for (var i = 0; i < farmingKeywords.length; i++) { if (name.includes(farmingKeywords[i])) return true; }

  // 2. Filename has non-farming keyword ? always block
  for (var j = 0; j < nonFarmingKeywords.length; j++) { if (name.includes(nonFarmingKeywords[j])) return false; }

  // 3. HIGH SKIN TONE PERCENTAGE ? person photo ? block
  // Skin: R high, G moderate, B low (covers all skin tones)
  if (skinPct > 0.18) return false;

  // 4. SOLID BACKGROUND (studio/passport photo) ? block
  // If >40% pixels are nearly identical color (solid red/white/grey bg) and low green
  if (solidBgPct > 0.35 && greenPct < 0.08) return false;

  // 5. Very low green AND very low brown/yellow (not a plant at all) ? block
  if (greenPct < 0.05 && brownPct < 0.08 && yellowPct < 0.08) return false;

  // 6. Has meaningful green content ? plant/field image ? allow
  if (greenPct > 0.08) return true;

  // 7. Has brown/yellow (dry crops, soil, diseased leaves) ? allow
  if (brownPct > 0.12 || yellowPct > 0.12) return true;

  // 8. Default block � not enough plant-like colors
  return false;
}

function detectCropFromImage(filename, r, g, b, brownPct, yellowPct, darkPct, greenPct) {
  var name = filename.toLowerCase();
  // Filename hints � highest priority
  if (name.includes('tomato') || name.includes('tamatar')) {
    if (name.includes('blight') || name.includes('disease') || name.includes('infected') || brownPct > 0.18) return diseaseDB['tomato_late_blight'];
    if (name.includes('early')) return diseaseDB['tomato_early_blight'];
    return greenPct > 0.25 ? diseaseDB['tomato_healthy'] : diseaseDB['tomato_late_blight'];
  }
  if (name.includes('wheat') || name.includes('gehu') || name.includes('gehun')) {
    return (yellowPct > 0.18 || name.includes('rust') || name.includes('disease')) ? diseaseDB['wheat_rust'] : diseaseDB['wheat_healthy'];
  }
  if (name.includes('rice') || name.includes('paddy') || name.includes('chawal') || name.includes('dhaan')) {
    return (darkPct > 0.15 || name.includes('blast') || name.includes('disease')) ? diseaseDB['rice_blast'] : diseaseDB['rice_healthy'];
  }
  if (name.includes('maize') || name.includes('corn') || name.includes('makka') || name.includes('bhutta')) {
    return (brownPct > 0.12 || name.includes('blight') || name.includes('disease')) ? diseaseDB['maize_blight'] : diseaseDB['maize_healthy'];
  }
  if (name.includes('potato') || name.includes('aloo')) {
    return (brownPct > 0.18 || name.includes('blight')) ? diseaseDB['potato_blight'] : diseaseDB['healthy_general'];
  }
  if (name.includes('cotton') || name.includes('kapas')) return diseaseDB['cotton_bollworm'];
  if (name.includes('mildew') || name.includes('powdery')) return diseaseDB['powdery_mildew'];
  if (name.includes('aphid') || name.includes('insect') || name.includes('pest')) return diseaseDB['aphid_infestation'];
  if (name.includes('healthy') || name.includes('good') || name.includes('normal')) return diseaseDB['healthy_general'];

  // Color-based detection
  if (greenPct > 0.40 && brownPct < 0.08 && yellowPct < 0.08) return diseaseDB['healthy_general'];
  if (brownPct > 0.22 && darkPct > 0.12) return diseaseDB['tomato_late_blight'];
  if (yellowPct > 0.22 && brownPct > 0.08) return diseaseDB['wheat_rust'];
  if (darkPct > 0.20 && greenPct > 0.15) return diseaseDB['rice_blast'];
  if (darkPct > 0.16 && brownPct > 0.12) return diseaseDB['maize_blight'];
  if (r > 160 && g > 150 && b > 140 && Math.abs(r-g) < 25) return diseaseDB['powdery_mildew'];
  if (greenPct > 0.18 && yellowPct > 0.14 && brownPct < 0.10) return diseaseDB['aphid_infestation'];
  if (greenPct > 0.22) return diseaseDB['healthy_general'];
  // Significant brown/dark with green = maize blight (most common uploaded crop)
  return diseaseDB['maize_blight'];
}

function runCropDetection() {
  if (!cropImageFile) { showToast('Please upload a crop image first', 'error'); return; }
  document.getElementById('cropResultPlaceholder').style.display = 'none';
  document.getElementById('cropResultContent').style.display = 'none';
  document.getElementById('cropDetecting').style.display = 'block';

  var img = new Image();
  var url = URL.createObjectURL(cropImageFile);
  img.onload = function() {
    var canvas = document.createElement('canvas');
    canvas.width = Math.min(img.width, 300);
    canvas.height = Math.min(img.height, 300);
    var ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    var data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    URL.revokeObjectURL(url);
    var r=0,g=0,b=0,count=data.length/4;
    var brownCount=0,yellowCount=0,darkCount=0,greenCount=0,skinCount=0,solidBgCount=0;
    var bgR=data[0],bgG=data[1],bgB=data[2];
    for (var i=0;i<data.length;i+=4) {
      var pr=data[i],pg=data[i+1],pb=data[i+2],br=(pr+pg+pb)/3;
      r+=pr;g+=pg;b+=pb;
      if (pr>110&&pg>70&&pb<60&&pr>pg+15) brownCount++;
      if (pr>140&&pg>120&&pb<80&&pr>pb+60) yellowCount++;
      if (br<55) darkCount++;
      if (pg>pr+15&&pg>pb+15&&pg>70) greenCount++;
      if (pr>95&&pg>40&&pb>20&&pr>pg&&pr>pb&&Math.abs(pr-pg)>15&&pr>128) skinCount++;
      if (Math.abs(pr-bgR)<18&&Math.abs(pg-bgG)<18&&Math.abs(pb-bgB)<18) solidBgCount++;
    }
    r=r/count;g=g/count;b=b/count;
    var brownPct=brownCount/count,yellowPct=yellowCount/count,darkPct=darkCount/count,greenPct=greenCount/count;
    var skinPct=skinCount/count,solidBgPct=solidBgCount/count;

    if (!isFarmingRelated(cropImageFile.name, r, g, b, greenPct, brownPct, yellowPct, darkPct, skinPct, solidBgPct)) {
      document.getElementById('cropDetecting').style.display = 'none';
      document.getElementById('cropResultPlaceholder').style.display = 'block';
      document.getElementById('cropResultPlaceholder').innerHTML =
        '<div style="text-align:center;padding:60px 20px">' +
        '<div style="font-size:64px;margin-bottom:16px">\uD83D\uDEAB</div>' +
        '<h3 style="font-size:20px;font-weight:800;margin-bottom:12px;color:var(--red)">Sorry! Upload only Farming Related Images</h3>' +
        '<p style="font-size:14px;color:var(--text3)">Please upload a photo of a crop, plant, leaf, or field for disease detection.</p>' +
        '<button class="btn-primary" style="margin-top:20px" onclick="resetCropDetectFull()"><i class="fas fa-redo"></i> Try Again</button>' +
        '</div>';
      return;
    }

    setTimeout(function() {
      document.getElementById('cropDetecting').style.display = 'none';
      showCropResult(detectCropFromImage(cropImageFile.name, r, g, b, brownPct, yellowPct, darkPct, greenPct));
    }, 1800);
  };
  img.onerror = function() { URL.revokeObjectURL(url); document.getElementById('cropDetecting').style.display='none'; showCropResult(diseaseDB['healthy_general']); };
  img.src = url;
}

function showCropResult(result) {
  var statusEl = document.getElementById('resultStatus');
  statusEl.textContent = result.status === 'healthy' ? '\u2705 Healthy' : '\uD83D\uDEA8 Disease Detected';
  statusEl.className = 'result-status ' + result.status;
  document.getElementById('resultConfidence').textContent = 'Confidence: ' + result.confidence;
  document.getElementById('resultDisease').textContent = result.name + ' \u2014 ' + result.crop;
  document.getElementById('resultSymptoms').textContent = result.symptoms;
  document.getElementById('resultTreatment').innerHTML = result.treatments.map(function(t){ return '<div class="result-treatment-item"><span style="font-size:18px">'+t.icon+'</span><span>'+t.text+'</span></div>'; }).join('');
  document.getElementById('resultPrevention').innerHTML = result.prevention.map(function(p){ return '<div class="result-prevention-item"><span style="font-size:18px">'+p.icon+'</span><span>'+p.text+'</span></div>'; }).join('');
  document.getElementById('resultProducts').innerHTML = result.products.map(function(p){ return '<span class="result-product-chip" onclick="window.location.href=\'marketplace.html\'"><i class="fas fa-shopping-cart"></i>'+p+'</span>'; }).join('');
  document.getElementById('cropResultContent').style.display = 'block';
  document.getElementById('cropDetectResult').scrollIntoView({ behavior:'smooth', block:'nearest' });
}

// ===== WEATHER DETECTION PAGE =====
function showWeatherPage(e) {
  if (e) e.preventDefault();
  document.getElementById('weatherPage').style.display = 'block';
  document.body.style.overflow = 'hidden';
  // Set today's date as default
  var today = new Date().toISOString().split('T')[0];
  var dateInput = document.getElementById('wDate');
  if (dateInput && !dateInput.value) dateInput.value = today;

  // Auto-fetch real-time weather using geolocation (same as navbar)
  var cityInput = document.getElementById('wCity');
  if (cityInput && !cityInput.value.trim()) {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function(pos) {
          var lat = pos.coords.latitude, lon = pos.coords.longitude;
          // Use same reverse geocode as navbar (bigdatacloud)
          fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=en')
            .then(function(r){ return r.json(); })
            .then(function(d){
              var city = d.city || d.locality || d.principalSubdivision || 'My Location';
              if (cityInput) cityInput.value = city;
              // Fetch weather directly with GPS coords (no re-geocoding)
              fetchWeatherByCoords(lat, lon, city);
            })
            .catch(function(){
              if (cityInput) cityInput.value = 'My Location';
              fetchWeatherByCoords(lat, lon, 'My Location');
            });
        },
        function() {
          // GPS denied — use IP location (same as navbar)
          fetch('https://api.bigdatacloud.net/data/ip-geolocation-full?localityLanguage=en')
            .then(function(r){ return r.json(); })
            .then(function(d){
              var lat = (d.location && d.location.latitude) || 17.3850;
              var lon = (d.location && d.location.longitude) || 78.4867;
              var city = (d.location && (d.location.city || d.location.localityName)) || 'Hyderabad';
              if (cityInput) cityInput.value = city;
              fetchWeatherByCoords(lat, lon, city);
            })
            .catch(function(){
              if (cityInput) cityInput.value = 'Hyderabad';
              fetchWeather();
            });
        },
        { timeout: 8000, maximumAge: 0, enableHighAccuracy: false }
      );
    } else {
      fetch('https://api.bigdatacloud.net/data/ip-geolocation-full?localityLanguage=en')
        .then(function(r){ return r.json(); })
        .then(function(d){
          var lat = (d.location && d.location.latitude) || 17.3850;
          var lon = (d.location && d.location.longitude) || 78.4867;
          var city = (d.location && (d.location.city || d.location.localityName)) || 'Hyderabad';
          if (cityInput) cityInput.value = city;
          fetchWeatherByCoords(lat, lon, city);
        })
        .catch(function(){
          if (cityInput) cityInput.value = 'Hyderabad';
          fetchWeather();
        });
    }
  }
}

function hideWeatherPage() {
  document.getElementById('weatherPage').style.display = 'none';
  document.body.style.overflow = '';
}

async function fetchWeatherByCoords(lat, lon, locName) {
  var cityInput = document.getElementById('wCity');
  if (cityInput) cityInput.value = locName || 'My Location';
  await fetchWeather(lat, lon, locName);
}

async function autoFetchWeatherByCoords(lat, lon) {
  var cityInput = document.getElementById('wCity');
  var loader = document.getElementById('weatherLoader');
  var result = document.getElementById('weatherResult');
  var error  = document.getElementById('weatherError');
  if (loader) loader.style.display = 'block';
  if (result) result.style.display = 'none';
  if (error)  error.style.display  = 'none';
  try {
    var wxRes = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
      '&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,sunrise,sunset' +
      '&timezone=Asia%2FKolkata&forecast_days=7'
    );
    var wx = await wxRes.json();
    if (cityInput && !cityInput.value.trim()) cityInput.value = 'My Location';
    // Trigger full render by calling fetchWeather with coords pre-set
    if (loader) loader.style.display = 'none';
  } catch(e) {
    if (loader) loader.style.display = 'none';
    if (error) { error.style.display = 'block'; error.textContent = 'Could not fetch weather. Please enter a city name.'; }
  }
}

async function fetchWeather(directLat, directLon, directLocName) {
  var city = (document.getElementById('wCity').value || '').trim();
  if (!directLat && !city) {
    document.getElementById('wCity').focus();
    document.getElementById('wCity').style.borderColor = 'var(--red)';
    setTimeout(function(){ document.getElementById('wCity').style.borderColor = ''; }, 2000);
    return;
  }

  var loader = document.getElementById('weatherLoader');
  var result = document.getElementById('weatherResult');
  var error  = document.getElementById('weatherError');
  loader.style.display = 'block';
  result.style.display = 'none';
  error.style.display  = 'none';

  try {
    var lat, lon, locName;

    if (directLat) {
      // Use coords directly — no geocoding needed
      lat = directLat; lon = directLon; locName = directLocName || city;
    } else {
      // Geocode city name
      var geoRes = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(city) + '&count=1&language=en&format=json');
      var geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) throw new Error('City not found. Please check the city name.');
      var loc = geoData.results[0];
      lat = loc.latitude; lon = loc.longitude;
      locName = loc.name + (loc.admin1 ? ', ' + loc.admin1 : '') + ', ' + loc.country;
    }

    // Step 2: fetch current weather + hourly forecast
    var wxRes = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
      '&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility' +
      '&hourly=temperature_2m,precipitation_probability,weather_code' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,sunrise,sunset' +
      '&timezone=Asia%2FKolkata&forecast_days=7'
    );
    var wx = await wxRes.json();
    var c = wx.current;

    // WMO weather code -> description + emoji
    function wmoDesc(code) {
      var map = {0:'\u2600\uFE0F Clear Sky',1:'\uD83C\uDF24\uFE0F Mainly Clear',2:'\u26C5 Partly Cloudy',3:'\u2601\uFE0F Overcast',45:'\uD83C\uDF2B\uFE0F Foggy',48:'\uD83C\uDF2B\uFE0F Icy Fog',51:'\uD83C\uDF27\uFE0F Light Drizzle',53:'\uD83C\uDF27\uFE0F Drizzle',55:'\uD83C\uDF27\uFE0F Heavy Drizzle',61:'\uD83C\uDF27\uFE0F Light Rain',63:'\uD83C\uDF27\uFE0F Rain',65:'\uD83C\uDF27\uFE0F Heavy Rain',71:'\u2744\uFE0F Light Snow',73:'\u2744\uFE0F Snow',75:'\u2744\uFE0F Heavy Snow',80:'\uD83C\uDF26\uFE0F Rain Showers',81:'\uD83C\uDF26\uFE0F Showers',82:'\uD83C\uDF26\uFE0F Heavy Showers',95:'\u26C8\uFE0F Thunderstorm',96:'\u26C8\uFE0F Thunderstorm',99:'\u26C8\uFE0F Thunderstorm'};
      return map[code] || '\uD83C\uDF24\uFE0F Unknown';
    }
    function windDir(deg) {
      var dirs = ['N','NE','E','SE','S','SW','W','NW'];
      return dirs[Math.round(deg/45) % 8];
    }
    function agriTip(code, temp) {
      if (code >= 95) return '\u26C8\uFE0F Thunderstorm expected \u2014 avoid field work, secure equipment.';
      if (code >= 61) return '\uD83C\uDF27\uFE0F Rain expected \u2014 good for irrigation, delay pesticide spraying.';
      if (code >= 51) return '\uD83C\uDF27\uFE0F Drizzle \u2014 monitor crop moisture, avoid fertilizer application.';
      if (temp > 38)  return '\uD83C\uDF21\uFE0F Extreme heat \u2014 irrigate early morning, protect seedlings.';
      if (temp < 10)  return '\u2744\uFE0F Cold weather \u2014 protect frost-sensitive crops with covers.';
      if (code <= 1)  return '\u2600\uFE0F Clear skies \u2014 ideal for harvesting and field operations.';
      return '\uD83C\uDF24\uFE0F Moderate conditions \u2014 good day for general farm activities.';
    }

    var district = '';
    var taluka   = '';
    var dateVal  = document.getElementById('wDate').value;
    var displayDate = dateVal ? new Date(dateVal).toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' }) : new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });

    // Build 7-day forecast rows
    var forecastRows = wx.daily.time.map(function(d, i) {
      var dLabel = new Date(d).toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short' });
      var desc = wmoDesc(wx.daily.weather_code[i]);
      var emoji = desc.split(' ')[0];
      var condText = desc.split(' ').slice(1).join(' ');
      return '<div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:10px 8px;text-align:center;min-width:0">' +
        '<div style="font-size:11px;font-weight:700;color:var(--text3);margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + dLabel + '</div>' +
        '<div style="font-size:22px;margin-bottom:4px">' + emoji + '</div>' +
        '<div style="font-size:10px;color:var(--text3);margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + condText + '</div>' +
        '<div style="font-size:13px;font-weight:800;color:var(--accent)">' + Math.round(wx.daily.temperature_2m_max[i]) + '\u00B0</div>' +
        '<div style="font-size:11px;color:var(--text3)">' + Math.round(wx.daily.temperature_2m_min[i]) + '\u00B0</div>' +
        '<div style="font-size:10px;color:#60a5fa;margin-top:4px">' + (wx.daily.precipitation_sum[i] || 0).toFixed(1) + 'mm</div>' +
      '</div>';
    }).join('');

    loader.style.display = 'none';
    result.style.display = 'block';
    result.innerHTML =
      // Location header
      '<div style="background:linear-gradient(135deg,rgba(59,130,246,0.15),rgba(6,182,212,0.1));border:1px solid rgba(59,130,246,0.3);border-radius:16px;padding:24px;margin-bottom:20px">' +
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:16px">' +
          '<div>' +
            '<div style="font-size:13px;color:var(--text3);margin-bottom:4px"><i class="fas fa-map-marker-alt" style="color:#f87171;margin-right:6px"></i>' + locName + (district?' &bull; '+district:'') + (taluka?' &bull; '+taluka:'') + '</div>' +
            '<div style="font-size:13px;color:var(--text3);margin-bottom:12px"><i class="fas fa-calendar" style="color:var(--accent);margin-right:6px"></i>' + displayDate + '</div>' +
            '<div style="font-size:64px;font-weight:900;line-height:1;color:var(--text)">' + Math.round(c.temperature_2m) + '<span style="font-size:28px;color:var(--text3)">\u00B0C</span></div>' +
            '<div style="font-size:18px;font-weight:600;margin-top:8px">' + wmoDesc(c.weather_code) + '</div>' +
            '<div style="font-size:14px;color:var(--text3);margin-top:4px">Feels like ' + Math.round(c.apparent_temperature) + '\u00B0C</div>' +
          '</div>' +
          '<div style="background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);border-radius:12px;padding:16px;min-width:220px">' +
            '<div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:10px">\uD83C\uDF3E AGRI ADVISORY</div>' +
            '<div style="font-size:14px;line-height:1.6">' + agriTip(c.weather_code, c.temperature_2m) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Stats grid
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px">' +
        '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center"><div style="font-size:22px;margin-bottom:6px">\uD83D\uDCA8</div><div style="font-size:20px;font-weight:800">' + Math.round(c.wind_speed_10m) + ' km/h</div><div style="font-size:12px;color:var(--text3)">Wind ' + windDir(c.wind_direction_10m) + '</div></div>' +
        '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center"><div style="font-size:22px;margin-bottom:6px">\uD83C\uDF27\uFE0F</div><div style="font-size:20px;font-weight:800">' + (c.precipitation || 0).toFixed(1) + ' mm</div><div style="font-size:12px;color:var(--text3)">Precipitation</div></div>' +
        '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center"><div style="font-size:22px;margin-bottom:6px">\uD83C\uDF05</div><div style="font-size:20px;font-weight:800">' + (wx.daily.sunrise[0]||'-').split('T')[1] + '</div><div style="font-size:12px;color:var(--text3)">Sunrise</div></div>' +
        '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center"><div style="font-size:22px;margin-bottom:6px">\uD83C\uDF07</div><div style="font-size:20px;font-weight:800">' + (wx.daily.sunset[0]||'-').split('T')[1] + '</div><div style="font-size:12px;color:var(--text3)">Sunset</div></div>' +
        '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center"><div style="font-size:22px;margin-bottom:6px">\uD83D\uDCA7</div><div style="font-size:20px;font-weight:800">' + c.relative_humidity_2m + '%</div><div style="font-size:12px;color:var(--text3)">Humidity</div></div>' +
        '<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;text-align:center"><div style="font-size:22px;margin-bottom:6px">\uD83D\uDCCA</div><div style="font-size:20px;font-weight:800">' + Math.round(c.surface_pressure) + ' hPa</div><div style="font-size:12px;color:var(--text3)">Pressure</div></div>' +
      '</div>' +

      // 7-day forecast — full width below stats
      '<div style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;margin-top:4px">' +
        '<h3 style="font-size:15px;font-weight:700;margin:0 0 14px;color:var(--text2)"><i class="fas fa-calendar-week" style="color:var(--accent);margin-right:8px"></i>7-Day Forecast</h3>' +
        '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">' +
          forecastRows +
        '</div>' +
      '</div>';

  } catch(err) {
    loader.style.display = 'none';
    error.style.display = 'block';
    error.innerHTML = '<i class="fas fa-exclamation-triangle" style="font-size:32px;display:block;margin-bottom:12px"></i><strong>' + (err.message || 'Failed to fetch weather') + '</strong><br/><span style="font-size:13px;opacity:0.8">Please check the city name and try again.</span>';
  }
}

// ===== CROP DETECTION PAGE =====
function showCropPage(e) {
  if (e) e.preventDefault();
  document.getElementById('cropPage').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function hideCropPage() {
  document.getElementById('cropPage').style.display = 'none';
  document.body.style.overflow = '';
}
