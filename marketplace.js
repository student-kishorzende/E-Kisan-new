// ===== E-Kisan MARKETPLACE JS =====

// IIFE: apply saved theme + update login button
(function () {
  var saved = localStorage.getItem('ekisan_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  var icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  var user = null;
  try { user = JSON.parse(localStorage.getItem('ekisan_user')); } catch(e){}
  var btn = document.getElementById('loginBtn');
  if (btn && user) {
    btn.textContent = user.name.split(' ')[0];
    btn.href = user.role === 'farmer' ? 'farmer-dashboard.html' : 'customer-dashboard.html';
  }
})();

function toggleTheme() {
  var html = document.documentElement;
  var isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  var icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  localStorage.setItem('ekisan_theme', isDark ? 'light' : 'dark');
}

// ===== PRODUCTS DATA =====
var allProducts = [
  // ── DIARY ──
  {id:1,  emoji:'\uD83E\uDD5B', image:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80',  name:'Fresh A2 Cow Milk',       farmer:'Ramesh Singh',   location:'Punjab',      price:60,   unit:'L',      category:'Diary',       rating:4.9, reviews:284, badge:'hot'},
  {id:2,  emoji:'\uD83E\uDED9', image:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', name:'Pure Desi Ghee',          farmer:'Suresh Patel',   location:'Gujarat',     price:580,  unit:'kg',     category:'Diary',       rating:4.8, reviews:196, badge:'organic'},
  {id:3,  emoji:'\uD83E\uDDC0', image:'https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=400&q=80', name:'Fresh Paneer',            farmer:'Ramesh Singh',   location:'Punjab',      price:180,  unit:'kg',     category:'Diary',       rating:4.7, reviews:142, badge:''},
  {id:4,  emoji:'\uD83E\uDD5B', image:'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80',  name:'Buffalo Milk',            farmer:'Vijay Yadav',    location:'UP',          price:55,   unit:'L',      category:'Diary',       rating:4.6, reviews:98,  badge:''},
  {id:5,  emoji:'\uD83E\uDDC0', image:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80', name:'Malai Paneer',            farmer:'Anita Sharma',   location:'Haryana',     price:220,  unit:'kg',     category:'Diary',       rating:4.8, reviews:76,  badge:'new'},
  {id:6,  emoji:'\uD83E\uDD5B', image:'https://images.unsplash.com/photo-1571167366136-b57e40a6e5e4?w=400&q=80', name:'Organic Buttermilk',      farmer:'Ramesh Singh',   location:'Punjab',      price:20,   unit:'L',      category:'Diary',       rating:4.5, reviews:112, badge:'organic'},
  {id:7,  emoji:'\uD83E\uDED8', image:'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80', name:'White Butter Makhan',     farmer:'Kavita Devi',    location:'Rajasthan',   price:120,  unit:'250g',   category:'Diary',       rating:4.9, reviews:88,  badge:'hot'},
  {id:8,  emoji:'\uD83C\uDF6E', image:'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80', name:'Shrikhand',               farmer:'Suresh Patel',   location:'Gujarat',     price:160,  unit:'500g',   category:'Diary',       rating:4.7, reviews:64,  badge:''},
  // ── VEGETABLES ──
  {id:9,  emoji:'\uD83E\uDD66', image:'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80', name:'Fresh Broccoli',          farmer:'Anita Devi',     location:'HP',          price:80,   unit:'kg',     category:'Vegetables',  rating:4.6, reviews:54,  badge:'organic'},
  {id:10, emoji:'\uD83C\uDF45', image:'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80',  name:'Desi Tomatoes',           farmer:'Mohan Kumar',    location:'Maharashtra', price:30,   unit:'kg',     category:'Vegetables',  rating:4.5, reviews:178, badge:''},
  {id:11, emoji:'\uD83E\uDD55', image:'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80', name:'Organic Carrots',         farmer:'Pradeep Singh',  location:'Punjab',      price:40,   unit:'kg',     category:'Vegetables',  rating:4.7, reviews:92,  badge:'organic'},
  {id:12, emoji:'\uD83E\uDDC5', image:'https://images.unsplash.com/photo-1508747703725-719777637510?w=400&q=80', name:'Red Onions',              farmer:'Raju Patil',     location:'Maharashtra', price:25,   unit:'kg',     category:'Vegetables',  rating:4.4, reviews:210, badge:'hot'},
  {id:13, emoji:'\uD83C\uDF43', image:'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80', name:'Spinach Palak',           farmer:'Sunita Rani',    location:'UP',          price:20,   unit:'bunch',  category:'Vegetables',  rating:4.6, reviews:134, badge:''},
  {id:14, emoji:'\uD83C\uDF3D', image:'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&q=80',  name:'Sweet Corn',              farmer:'Ramesh Singh',   location:'Punjab',      price:15,   unit:'piece',  category:'Vegetables',  rating:4.8, reviews:88,  badge:'new'},
  {id:15, emoji:'\uD83E\uDD52', image:'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&q=80', name:'Cucumber',                farmer:'Anita Devi',     location:'HP',          price:25,   unit:'kg',     category:'Vegetables',  rating:4.5, reviews:66,  badge:''},
  {id:16, emoji:'\uD83E\uDED1', image:'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&q=80',  name:'Capsicum Mixed',          farmer:'Pradeep Singh',  location:'Punjab',      price:60,   unit:'kg',     category:'Vegetables',  rating:4.7, reviews:48,  badge:'organic'},
  // ── FRUITS ──
  {id:17, emoji:'\uD83C\uDF4E', image:'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80', name:'Kashmiri Apples',         farmer:'Abdul Rashid',   location:'Kashmir',     price:120,  unit:'kg',     category:'Fruits',      rating:4.9, reviews:312, badge:'hot'},
  {id:18, emoji:'\uD83E\uDD6D', image:'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80',  name:'Alphonso Mangoes',        farmer:'Raju Patil',     location:'Ratnagiri',   price:350,  unit:'dozen',  category:'Fruits',      rating:4.9, reviews:428, badge:'hot'},
  {id:19, emoji:'\uD83C\uDF4C', image:'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80', name:'Robusta Bananas',         farmer:'Mohan Kumar',    location:'Maharashtra', price:40,   unit:'dozen',  category:'Fruits',      rating:4.6, reviews:156, badge:''},
  {id:20, emoji:'\uD83C\uDF4A', image:'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&q=80',  name:'Nagpur Oranges',          farmer:'Vijay Yadav',    location:'Nagpur',      price:80,   unit:'kg',     category:'Fruits',      rating:4.7, reviews:98,  badge:'new'},
  {id:21, emoji:'\uD83C\uDF47', image:'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&q=80', name:'Black Grapes',            farmer:'Suresh Patel',   location:'Nashik',      price:90,   unit:'kg',     category:'Fruits',      rating:4.8, reviews:74,  badge:'organic'},
  {id:22, emoji:'\uD83C\uDF4B', image:'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=400&q=80', name:'Kagzi Lemons',            farmer:'Anita Devi',     location:'HP',          price:60,   unit:'kg',     category:'Fruits',      rating:4.5, reviews:88,  badge:''},
  // ── GRAINS ──
  {id:23, emoji:'\uD83C\uDF3E', image:'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80', name:'Organic Wheat',           farmer:'Mohan Kumar',    location:'MP',          price:45,   unit:'kg',     category:'Grains',      rating:4.7, reviews:188, badge:'organic'},
  {id:24, emoji:'\uD83C\uDF3E', image:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80', name:'Basmati Rice',            farmer:'Pradeep Singh',  location:'Punjab',      price:85,   unit:'kg',     category:'Grains',      rating:4.8, reviews:264, badge:'hot'},
  {id:25, emoji:'\uD83C\uDF3D', image:'https://images.unsplash.com/photo-1601593346740-925612772716?w=400&q=80', name:'Yellow Maize',            farmer:'Vijay Yadav',    location:'Bihar',       price:22,   unit:'kg',     category:'Grains',      rating:4.4, reviews:76,  badge:''},
  {id:26, emoji:'\uD83E\uDEB4', image:'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400&q=80', name:'Chana Dal',               farmer:'Kavita Devi',    location:'Rajasthan',   price:95,   unit:'kg',     category:'Grains',      rating:4.6, reviews:112, badge:''},
  {id:27, emoji:'\uD83E\uDEB4', image:'https://images.unsplash.com/photo-1612257416648-8a3e6e3e3e3e?w=400&q=80', name:'Masoor Dal Red',          farmer:'Sunita Rani',    location:'UP',          price:88,   unit:'kg',     category:'Grains',      rating:4.5, reviews:94,  badge:'new'},
  // ── SPICES ──
  {id:28, emoji:'\uD83C\uDF36', image:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80', name:'Kashmiri Red Chilli',     farmer:'Abdul Rashid',   location:'Kashmir',     price:280,  unit:'kg',     category:'Spices',      rating:4.9, reviews:142, badge:'hot'},
  {id:29, emoji:'\uD83D\uDFE1', image:'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80', name:'Organic Turmeric',        farmer:'Mohan Kumar',    location:'Erode',       price:180,  unit:'kg',     category:'Spices',      rating:4.8, reviews:198, badge:'organic'},
  {id:30, emoji:'\uD83C\uDF3F', image:'https://images.unsplash.com/photo-1599909533731-0e5e5e5e5e5e?w=400&q=80', name:'Coriander Seeds',         farmer:'Raju Patil',     location:'Rajasthan',   price:120,  unit:'kg',     category:'Spices',      rating:4.6, reviews:88,  badge:''},
  {id:31, emoji:'\uD83E\uDDC4', image:'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=400&q=80', name:'Cumin Jeera',             farmer:'Kavita Devi',    location:'Gujarat',     price:320,  unit:'kg',     category:'Spices',      rating:4.7, reviews:76,  badge:''},
  {id:32, emoji:'\uD83C\uDF3F', image:'https://images.unsplash.com/photo-1638436935415-c1144b0e5e5e?w=400&q=80', name:'Cardamom Elaichi',        farmer:'Abdul Rashid',   location:'Kerala',      price:1800, unit:'kg',     category:'Spices',      rating:4.9, reviews:54,  badge:'hot'},
  // ── ORGANIC ──
  {id:33, emoji:'\uD83C\uDF3F', image:'https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=400&q=80', name:'Organic Moringa Powder',  farmer:'Anita Devi',     location:'TN',          price:250,  unit:'200g',   category:'Organic',     rating:4.8, reviews:112, badge:'organic'},
  {id:34, emoji:'\uD83C\uDF3E', image:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',  name:'Wheatgrass Powder',       farmer:'Pradeep Singh',  location:'Punjab',      price:180,  unit:'100g',   category:'Organic',     rating:4.7, reviews:78,  badge:'organic'},
  {id:35, emoji:'\uD83E\uDED2', image:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80', name:'Cold-Press Mustard Oil',  farmer:'Vijay Yadav',    location:'Rajasthan',   price:220,  unit:'L',      category:'Organic',     rating:4.8, reviews:134, badge:'organic'},
  {id:36, emoji:'\uD83C\uDF3B', image:'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=400&q=80',  name:'Organic Sunflower Oil',   farmer:'Sunita Rani',    location:'Karnataka',   price:190,  unit:'L',      category:'Organic',     rating:4.6, reviews:66,  badge:'new'},
  // ── HONEY ──
  {id:37, emoji:'\uD83C\uDF6F', image:'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80', name:'Wild Forest Honey',       farmer:'Abdul Rashid',   location:'Uttarakhand', price:450,  unit:'500g',   category:'Honey',       rating:4.9, reviews:224, badge:'hot'},
  {id:38, emoji:'\uD83C\uDF6F', image:'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80',  name:'Litchi Honey',            farmer:'Kavita Devi',    location:'Bihar',       price:380,  unit:'500g',   category:'Honey',       rating:4.8, reviews:88,  badge:'organic'},
  {id:39, emoji:'\uD83C\uDF6F', image:'https://images.unsplash.com/photo-1471943311424-646960669fbc?w=400&q=80', name:'Ajwain Honey',            farmer:'Mohan Kumar',    location:'Rajasthan',   price:420,  unit:'500g',   category:'Honey',       rating:4.7, reviews:56,  badge:''},
  {id:40, emoji:'\uD83C\uDF6F', image:'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&q=80', name:'Multiflora Honey',        farmer:'Pradeep Singh',  location:'HP',          price:350,  unit:'500g',   category:'Honey',       rating:4.6, reviews:44,  badge:'new'},
  // ── SEEDS ──
  {id:41, emoji:'\uD83C\uDF31', image:'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&q=80', name:'Hybrid Tomato Seeds (Arka Rakshak)', farmer:'Mahyco Seeds',   location:'Pune',   price:180, unit:'10g pkt', category:'Seeds', rating:4.8, reviews:312, badge:'hot'},
  {id:42, emoji:'\uD83C\uDF3E', image:'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=400&q=80', name:'Basmati Rice Seeds (Pusa 1121)',     farmer:'IARI Certified', location:'Delhi',  price:95,  unit:'kg',     category:'Seeds', rating:4.7, reviews:228, badge:'organic'},
  {id:43, emoji:'\uD83C\uDF46', image:'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80', name:'Hybrid Brinjal Seeds',              farmer:'Syngenta',       location:'Pune',   price:120, unit:'5g pkt', category:'Seeds', rating:4.6, reviews:88,  badge:'new'},
  {id:44, emoji:'\uD83C\uDF3E', image:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80', name:'Wheat Seeds HD-2967',               farmer:'IARI Certified', location:'Delhi',  price:55,  unit:'kg',     category:'Seeds', rating:4.9, reviews:445, badge:'hot'},
  {id:45, emoji:'\uD83E\uDDC5', image:'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=400&q=80', name:'Onion Seeds (Nasik Red)',           farmer:'Mahyco Seeds',   location:'Nashik', price:280, unit:'100g',   category:'Seeds', rating:4.7, reviews:156, badge:''},
  // ── FERTILIZERS ──
  {id:46, emoji:'\uD83D\uDCE6', image:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80', name:'DAP Fertilizer (50kg)',             farmer:'IFFCO',          location:'Gujarat',   price:1350, unit:'bag', category:'Fertilizers', rating:4.8, reviews:524, badge:'hot'},
  {id:47, emoji:'\uD83D\uDCE6', image:'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&q=80', name:'Urea (45kg bag)',                   farmer:'IFFCO',          location:'Gujarat',   price:266,  unit:'bag', category:'Fertilizers', rating:4.7, reviews:612, badge:''},
  {id:48, emoji:'\uD83E\uDEA8', image:'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80', name:'NPK 19-19-19 Water Soluble',        farmer:'Coromandel',     location:'Hyderabad', price:480,  unit:'kg',  category:'Fertilizers', rating:4.8, reviews:198, badge:'new'},
  {id:49, emoji:'\uD83C\uDF3F', image:'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&q=80', name:'Vermicompost Organic Fertilizer',   farmer:'Organic India',  location:'Lucknow',   price:180,  unit:'5kg', category:'Fertilizers', rating:4.9, reviews:284, badge:'organic'},
  {id:50, emoji:'\uD83E\uDEA8', image:'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=400&q=80', name:'Potassium Humate (Bio Stimulant)',  farmer:'Biostadt',       location:'Mumbai',    price:320,  unit:'kg',  category:'Fertilizers', rating:4.6, reviews:112, badge:'organic'},
  // ── PESTICIDES ──
  {id:51, emoji:'\uD83C\uDF3F', image:'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=400&q=80', name:'Neem Oil Pesticide (1L)',           farmer:'Organic India',  location:'Lucknow', price:220, unit:'L',    category:'Pesticides', rating:4.8, reviews:342, badge:'organic'},
  {id:52, emoji:'\uD83D\uDC9A', image:'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&q=80', name:'Imidacloprid 17.8% SL',            farmer:'Bayer',          location:'Mumbai',  price:380, unit:'250ml', category:'Pesticides', rating:4.7, reviews:188, badge:''},
  {id:53, emoji:'\uD83D\uDC9A', image:'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=80', name:'Mancozeb 75% WP Fungicide',        farmer:'UPL',            location:'Mumbai',  price:160, unit:'250g', category:'Pesticides', rating:4.6, reviews:224, badge:'hot'},
  {id:54, emoji:'\uD83D\uDC9A', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', name:'Chlorpyrifos 20% EC',              farmer:'Dhanuka',        location:'Delhi',   price:280, unit:'500ml', category:'Pesticides', rating:4.5, reviews:156, badge:''},
  {id:55, emoji:'\uD83C\uDF3F', image:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80', name:'Bio Pesticide Trichoderma',         farmer:'Biostadt',       location:'Mumbai',  price:180, unit:'kg',   category:'Pesticides', rating:4.8, reviews:98,  badge:'organic'},
  // ── EQUIPMENT ──
  {id:56, emoji:'\uD83D\uDCA7', image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80', name:'Knapsack Sprayer 16L',              farmer:'Neptune',        location:'Pune',    price:850,  unit:'piece', category:'Equipment', rating:4.7, reviews:412, badge:'hot'},
  {id:57, emoji:'\uD83D\uDCA7', image:'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&q=80', name:'Drip Irrigation Kit (1 Acre)',      farmer:'Jain Irrigation',location:'Jalgaon', price:4500, unit:'set',   category:'Equipment', rating:4.9, reviews:228, badge:''},
  {id:58, emoji:'\uD83E\uDEA3', image:'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80', name:'Soil Testing Kit',                  farmer:'Krishi Vigyan',  location:'Pune',    price:650,  unit:'kit',   category:'Equipment', rating:4.6, reviews:88,  badge:'new'},
  {id:59, emoji:'\u2692\uFE0F',  image:'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&q=80', name:'Hand Weeder Tool Set',              farmer:'Agro Tools',     location:'Nagpur',  price:320,  unit:'set',   category:'Equipment', rating:4.5, reviews:144, badge:''},
  {id:60, emoji:'\uD83D\uDD0B', image:'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=400&q=80', name:'Battery Operated Sprayer 12L',     farmer:'Neptune',        location:'Pune',    price:2200, unit:'piece', category:'Equipment', rating:4.8, reviews:186, badge:'hot'}
];

// ===== MERGE FARMER-PUBLISHED PRODUCTS =====
(function() {
  try {
    var published = JSON.parse(localStorage.getItem('ekisan_published_products') || '[]');
    var nextId = allProducts.length + 1;
    published.forEach(function(p) {
      // parse price string like "₹60/L" → price:60, unit:"L"
      var priceStr = (p.price || '').replace('₹','').replace('\u20b9','');
      var parts = priceStr.split('/');
      var priceNum = parseFloat(parts[0]) || 0;
      var unit = parts[1] || 'unit';
      // avoid duplicates by name+farmer
      var exists = allProducts.some(function(x){ return x.name === p.name && x.farmer === p.farmerName; });
      if (!exists) {
        allProducts.push({
          id: nextId++,
          emoji: p.emoji || '\ud83d\udce6',
          image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&q=80',
          name: p.name,
          farmer: p.farmerName,
          location: p.location || 'India',
          price: priceNum,
          unit: unit,
          category: p.category || 'Grains',
          rating: 4.5,
          reviews: 0,
          badge: 'new'
        });
      }
    });
  } catch(e) {}
})();


var cart = [];
try { cart = JSON.parse(localStorage.getItem('ekisan_cart') || '[]'); } catch(e){ cart = []; }
var wishlist = [];
try { wishlist = JSON.parse(localStorage.getItem('ekisan_wishlist') || '[]'); } catch(e){ wishlist = []; }
var activeCat = 'All';
var buyNowItem = null;

// ===== CART HELPERS =====
function saveCart() {
  localStorage.setItem('ekisan_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  var count = cart.reduce(function(s, i){ return s + i.qty; }, 0);
  var nc = document.getElementById('navCartCount');
  var fc = document.getElementById('cartFloatCount');
  var fb = document.getElementById('cartFloat');
  if (nc) nc.textContent = count;
  if (fc) fc.textContent = count;
  if (fb) fb.style.display = count > 0 ? 'flex' : 'none';
}

function addToCart(id) {
  var p = allProducts.find(function(x){ return x.id === id; });
  if (!p) return;
  var ex = cart.find(function(x){ return x.id === id; });
  if (ex) { ex.qty++; } else {
    cart.push({id:p.id, emoji:p.emoji, name:p.name, farmer:p.farmer, price:p.price, unit:p.unit, qty:1});
  }
  saveCart();
  showToast(p.name + ' added to cart!', 'success');
}

function removeFromCart(id) {
  cart = cart.filter(function(x){ return x.id !== id; });
  saveCart();
  renderCartModal();
}

function changeQty(id, delta) {
  var item = cart.find(function(x){ return x.id === id; });
  if (item) item.qty += delta;
  cart = cart.filter(function(x){ return x.qty > 0; });
  saveCart();
  renderCartModal();
}

// ===== WISHLIST =====
function toggleWishlist(id, btn) {
  var idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    if (btn) btn.classList.add('active');
    showToast('Added to wishlist! \u2764\uFE0F', 'info');
  } else {
    wishlist.splice(idx, 1);
    if (btn) btn.classList.remove('active');
    showToast('Removed from wishlist', 'info');
  }
  localStorage.setItem('ekisan_wishlist', JSON.stringify(wishlist));
}

// ===== CART MODAL =====
function openCartModal() {
  renderCartModal();
  var m = document.getElementById('cartModal');
  if (m) m.classList.add('open');
}
function closeCartModal() {
  var m = document.getElementById('cartModal');
  if (m) m.classList.remove('open');
}

function renderCartModal() {
  var container = document.getElementById('cartModalItems');
  var summary = document.getElementById('cartSummary');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text3)"><div style="font-size:48px">\uD83D\uDED2</div><p style="margin-top:12px">Your cart is empty</p></div>';
    if (summary) summary.innerHTML = '';
    return;
  }
  var html = '';
  cart.forEach(function(item) {
    html += '<div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border2)">';
    html += '<div style="font-size:32px;width:52px;height:52px;background:var(--surface2);border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0">' + item.emoji + '</div>';
    html += '<div style="flex:1"><div style="font-size:14px;font-weight:700">' + item.name + '</div>';
    html += '<div style="font-size:12px;color:var(--text3)">' + item.farmer + '</div>';
    html += '<div style="font-size:15px;font-weight:800;color:var(--primary)">\u20B9' + item.price + '/' + item.unit + '</div></div>';
    html += '<div style="display:flex;align-items:center;gap:8px">';
    html += '<button class="qty-btn-sm" onclick="changeQty(' + item.id + ',-1)">-</button>';
    html += '<span style="font-weight:700;min-width:20px;text-align:center">' + item.qty + '</span>';
    html += '<button class="qty-btn-sm" onclick="changeQty(' + item.id + ',1)">+</button>';
    html += '<button onclick="removeFromCart(' + item.id + ')" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:16px;margin-left:4px"><i class="fas fa-trash"></i></button>';
    html += '</div></div>';
  });
  container.innerHTML = html;
  var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
  if (summary) {
    summary.innerHTML =
      '<div class="summary-row"><span>Subtotal</span><span>\u20B9' + sub + '</span></div>' +
      '<div class="summary-row"><span>Delivery</span><span style="color:var(--primary)">FREE</span></div>' +
      '<div class="summary-row"><span>Total</span><span>\u20B9' + sub + '</span></div>';
  }
}

// ===== PAYMENT MODAL =====
function openPaymentModal() {
  if (cart.length === 0) { showToast('Cart is empty!', 'error'); return; }
  closeCartModal();
  var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
  var totalItems = cart.reduce(function(s, i){ return s + i.qty; }, 0);
  var el = document.getElementById('payOrderSummary');
  if (el) {
    el.innerHTML =
      '<div class="summary-row"><span>Items (' + totalItems + ')</span><span>\u20B9' + sub + '</span></div>' +
      '<div class="summary-row"><span>Delivery</span><span style="color:var(--primary)">FREE</span></div>' +
      '<div class="summary-row"><span>Total</span><span>\u20B9' + sub + '</span></div>';
  }
  var pb = document.getElementById('payBtnAmount');
  if (pb) pb.textContent = sub;
  var m = document.getElementById('paymentModal');
  if (m) m.classList.add('open');
}

function closePaymentModal() {
  var m = document.getElementById('paymentModal');
  if (m) m.classList.remove('open');
}

function selectPayMethod(el) {
  var methods = el.closest('.payment-methods').querySelectorAll('.payment-method');
  methods.forEach(function(m){ m.classList.remove('selected'); });
  el.classList.add('selected');
  var method = el.querySelector('span').textContent.trim();
  var cf = document.getElementById('cardFields');
  if (cf) cf.style.display = method === 'Card' ? 'block' : 'none';
}

function formatCard(input) {
  var v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function processPayment() {
  var addr = document.getElementById('deliveryAddr');
  if (addr && !addr.value.trim()) { showToast('Please enter delivery address', 'error'); return; }
  var selectedMethod = document.querySelector('#paymentModal .payment-method.selected span');
  var method = selectedMethod ? selectedMethod.textContent.trim() : 'Card';
  if (method === 'UPI') {
    var sub = cart.reduce(function(s, i){ return s + i.price * i.qty; }, 0);
    var tempId = 'TEMP-' + Date.now().toString().slice(-6);
    localStorage.setItem('ekisan_pending_upi_order', JSON.stringify({
      tempId: tempId, total: sub,
      items: cart.map(function(i){ return { name: i.name, farmer: i.farmer, price: i.price, unit: i.unit, qty: i.qty, emoji: i.emoji }; })
    }));
    document.getElementById('paymentModal').classList.remove('open');
    window.open('upi-payment.html', '_blank');
    cart = []; saveCart();
    return;
  }
  simulatePayment('paymentModal');
}

function processBuyNow() {
  var addr = document.getElementById('buyNowAddr');
  if (addr && !addr.value.trim()) { showToast('Please enter delivery address', 'error'); return; }
  var selectedMethod = document.querySelector('#buyNowModal .payment-method.selected span');
  var method = selectedMethod ? selectedMethod.textContent.trim() : 'Card';
  if (method === 'UPI') {
    var qty = parseInt(document.getElementById('buyNowQty').value) || 1;
    var total = buyNowItem.price * qty;
    var tempId = 'TEMP-' + Date.now().toString().slice(-6);
    localStorage.setItem('ekisan_pending_upi_order', JSON.stringify({
      tempId: tempId, total: total,
      items: [{ name: buyNowItem.name, farmer: buyNowItem.farmer, price: buyNowItem.price, unit: buyNowItem.unit, qty: qty, emoji: buyNowItem.emoji }]
    }));
    document.getElementById('buyNowModal').classList.remove('open');
    window.open('upi-payment.html', '_blank');
    return;
  }
  simulatePayment('buyNowModal');
}
function openBuyNow(id) {
  buyNowItem = allProducts.find(function(x){ return x.id === id; });
  if (!buyNowItem) return;
  var c = document.getElementById('buyNowProduct');
  if (c) {
    c.innerHTML =
      '<div style="font-size:48px;width:72px;height:72px;background:var(--surface2);border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0">' + buyNowItem.emoji + '</div>' +
      '<div><div style="font-size:16px;font-weight:700">' + buyNowItem.name + '</div>' +
      '<div style="font-size:13px;color:var(--text3)">' + buyNowItem.farmer + ' \u2022 ' + buyNowItem.location + '</div>' +
      '<div style="font-size:20px;font-weight:800;color:var(--primary)">\u20B9' + buyNowItem.price + '/' + buyNowItem.unit + '</div></div>';
  }
  var q = document.getElementById('buyNowQty');
  if (q) q.value = 1;
  updateBuyNowTotal();
  var m = document.getElementById('buyNowModal');
  if (m) m.classList.add('open');
}

function updateBuyNowTotal() {
  if (!buyNowItem) return;
  var qEl = document.getElementById('buyNowQty');
  var qty = qEl ? (parseInt(qEl.value) || 1) : 1;
  var t = document.getElementById('buyNowTotal');
  if (t) t.textContent = '\u20B9' + (buyNowItem.price * qty);
}

// ===== SIMULATE PAYMENT =====
function simulatePayment(modalId) {
  var modal = document.getElementById(modalId);
  var btn = modal ? modal.querySelector('button.btn-primary') : null;
  var origText = btn ? btn.innerHTML : '';
  if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...'; btn.disabled = true; }
  setTimeout(function() {
    if (modal) modal.classList.remove('open');
    if (modalId === 'paymentModal') { cart = []; saveCart(); }
    var orderId = '#ORD-' + Math.floor(Math.random() * 90000 + 10000);
    var el = document.getElementById('successOrderId');
    if (el) el.textContent = 'Order ID: ' + orderId;
    var sm = document.getElementById('successModal');
    if (sm) sm.classList.add('open');
    if (btn) { btn.innerHTML = origText; btn.disabled = false; }
  }, 2000);
}

// ===== RENDER HELPERS =====
function stars(rating) {
  var full = Math.floor(rating);
  var s = '';
  for (var i = 0; i < full; i++) s += '\u2605';
  for (var j = full; j < 5; j++) s += '\u2606';
  return s;
}

function badgeLabel(b) {
  if (b === 'hot')     return '<span class="mp-badge hot">\uD83D\uDD25 Hot</span>';
  if (b === 'organic') return '<span class="mp-badge organic">\uD83C\uDF3F Organic</span>';
  if (b === 'new')     return '<span class="mp-badge new">\u2728 New</span>';
  return '';
}

function renderProducts(products) {
  var grid = document.getElementById('mpGrid');
  if (!grid) return;
  var countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = 'Showing ' + products.length + ' products';
  if (products.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text3)"><div style="font-size:48px">\uD83D\uDD0D</div><p>No products found. Try different filters.</p></div>';
    return;
  }
  var html = '';
  products.forEach(function(p) {
    var wished = wishlist.indexOf(p.id) !== -1;
    html += '<div class="mp-card">';
    html += '<div class="mp-img">' + badgeLabel(p.badge) + '<img src="' + p.image + '" alt="' + p.name + '" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display=\'none\';this.parentNode.innerHTML+=\'' + (p.emoji||'🌿') + '\'" /></div>';
    html += '<div class="mp-body">';
    html += '<div class="mp-cat">' + p.category + '</div>';
    html += '<div class="mp-name">' + p.name + '</div>';
    html += '<div class="mp-farmer"><i class="fas fa-user-circle"></i> ' + p.farmer + ' \u2022 ' + p.location + '</div>';
    html += '<div class="mp-rating">' + stars(p.rating) + ' <span>' + p.rating + ' (' + p.reviews + ')</span></div>';
    html += '<div class="mp-footer">';
    html += '<div><span class="mp-price">\u20B9' + p.price + '</span><span class="mp-unit">/' + p.unit + '</span></div>';
    html += '<button class="wishlist-btn' + (wished ? ' active' : '') + '" onclick="toggleWishlist(' + p.id + ',this)"><i class="fas fa-heart"></i></button>';
    html += '</div>';
    html += '<div class="mp-actions">';
    html += '<button class="btn-cart" onclick="addToCart(' + p.id + ')"><i class="fas fa-cart-plus"></i> Add to Cart</button>';
    html += '<button class="btn-buy" onclick="openBuyNow(' + p.id + ')"><i class="fas fa-bolt"></i> Buy Now</button>';
    html += '</div></div></div>';
  });
  grid.innerHTML = html;
}

// ===== FILTERS =====
function filterCat(cat, btn) {
  activeCat = cat;
  document.querySelectorAll('.cat-tab').forEach(function(t){ t.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  applyFilters();
}

function applyFilters() {
  var filtered = allProducts.slice();
  if (activeCat !== 'All') {
    filtered = filtered.filter(function(p){ return p.category === activeCat; });
  }
  var checkboxes = document.querySelectorAll('.filter-option input[type="checkbox"]:checked');
  if (checkboxes.length > 0) {
    var checked = Array.from(checkboxes).map(function(c){ return c.value; });
    filtered = filtered.filter(function(p){ return checked.indexOf(p.category) !== -1; });
  }
  var minEl = document.getElementById('minPrice');
  var maxEl = document.getElementById('maxPrice');
  var min = minEl ? (parseFloat(minEl.value) || 0) : 0;
  var max = maxEl ? (parseFloat(maxEl.value) || 99999) : 99999;
  filtered = filtered.filter(function(p){ return p.price >= min && p.price <= max; });
  var ratingEl = document.querySelector('input[name="rating"]:checked');
  var minRating = ratingEl ? parseFloat(ratingEl.value) : 0;
  if (minRating > 0) filtered = filtered.filter(function(p){ return p.rating >= minRating; });
  var searchEl = document.getElementById('searchInput');
  var q = searchEl ? searchEl.value.toLowerCase().trim() : '';
  if (q) {
    filtered = filtered.filter(function(p){
      return p.name.toLowerCase().indexOf(q) !== -1 ||
             p.farmer.toLowerCase().indexOf(q) !== -1 ||
             p.category.toLowerCase().indexOf(q) !== -1;
    });
  }
  var sortEl = document.getElementById('sortSelect');
  var sort = sortEl ? sortEl.value : 'default';
  if (sort === 'price-asc')  filtered.sort(function(a,b){ return a.price - b.price; });
  else if (sort === 'price-desc') filtered.sort(function(a,b){ return b.price - a.price; });
  else if (sort === 'rating') filtered.sort(function(a,b){ return b.rating - a.rating; });
  else if (sort === 'name')   filtered.sort(function(a,b){ return a.name.localeCompare(b.name); });
  renderProducts(filtered);
}

function resetFilters() {
  document.querySelectorAll('.filter-option input[type="checkbox"]').forEach(function(cb){ cb.checked = true; });
  var r0 = document.querySelector('input[name="rating"][value="0"]');
  if (r0) r0.checked = true;
  var minEl = document.getElementById('minPrice');
  var maxEl = document.getElementById('maxPrice');
  var searchEl = document.getElementById('searchInput');
  var sortEl = document.getElementById('sortSelect');
  if (minEl) minEl.value = 0;
  if (maxEl) maxEl.value = 5000;
  if (searchEl) searchEl.value = '';
  if (sortEl) sortEl.value = 'default';
  activeCat = 'All';
  document.querySelectorAll('.cat-tab').forEach(function(t){ t.classList.remove('active'); });
  var first = document.querySelector('.cat-tab');
  if (first) first.classList.add('active');
  applyFilters();
}

// ===== TOAST =====
function showToast(msg, type) {
  type = type || 'info';
  var container = document.getElementById('toastContainer');
  if (!container) return;
  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  var icons = {success:'fa-check-circle', error:'fa-times-circle', info:'fa-info-circle'};
  var colors = {success:'var(--primary)', error:'var(--red)', info:'var(--accent)'};
  toast.innerHTML = '<i class="fas ' + (icons[type]||'fa-info-circle') + '" style="color:' + (colors[type]||'var(--accent)') + '"></i>' + msg;
  container.appendChild(toast);
  setTimeout(function(){ if (toast.parentNode) toast.remove(); }, 3500);
}

// ===== PINCODE CHECKER =====
function checkPincode() {
  var input = document.getElementById('pincodeInput');
  var result = document.getElementById('pincodeResult');
  if (!input || !result) return;
  var pin = input.value.trim();
  if (pin.length !== 6 || isNaN(pin)) {
    result.innerHTML = '<span style="color:var(--red)"><i class="fas fa-times-circle"></i> Enter valid 6-digit pincode</span>';
    return;
  }
  result.innerHTML = '<span style="color:var(--text3)"><i class="fas fa-spinner fa-spin"></i> Checking...</span>';
  setTimeout(function() {
    var serviceable = parseInt(pin[0]) <= 6;
    if (serviceable) {
      result.innerHTML = '<span style="color:var(--primary)"><i class="fas fa-check-circle"></i> Delivery available! 1-2 days</span>';
    } else {
      result.innerHTML = '<span style="color:var(--orange)"><i class="fas fa-exclamation-circle"></i> 3-5 days delivery to this area</span>';
    }
  }, 800);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  applyFilters();
  updateCartUI();
});
